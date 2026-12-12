import { attach } from "./client";
import { CONSENT_EVENT, getConsent } from "./consent";
import { createTracker, type Context, type Tracker } from "./track";

/**
 * Website analytics in the browser (spec 2026-12-12): what a visitor reads, how far, what they click, how fast the
 * page felt. Never a typed value: the form reports which field was filled, not what was typed.
 */

const UTM = ["source", "medium", "campaign", "term", "content"] as const;
const CLICK_IDS: [string, Context["clickId"]][] = [
  ["gclid", "google"],
  ["gbraid", "google"],
  ["wbraid", "google"],
  ["fbclid", "meta"],
  ["msclkid", "microsoft"],
  ["li_fat_id", "linkedin"],
  ["ttclid", "other"],
];

function context(): Context {
  const u = new URL(location.href);
  const utm: Context["utm"] = {};
  for (const k of UTM) {
    const v = u.searchParams.get(`utm_${k}`);
    if (v) utm[k] = v.slice(0, 100);
  }
  // The landing page with its campaign tags only: nothing else from the address bar is kept.
  const keep = new URLSearchParams();
  for (const k of UTM) if (utm[k]) keep.set(`utm_${k}`, utm[k]!);
  return {
    landing: `${u.pathname}${keep.size ? `?${keep}` : ""}`,
    referrer: document.referrer ? document.referrer.slice(0, 300) : null,
    utm,
    clickId: CLICK_IDS.find(([k]) => u.searchParams.has(k))?.[1] ?? null,
    screen: `${screen.width}x${screen.height}`,
    viewport: `${innerWidth}x${innerHeight}`,
    language: navigator.language || "",
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
    webdriver: !!navigator.webdriver,
  };
}

const store = (s: () => Storage) => ({
  get: (k: string) => {
    try {
      return s().getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      s().setItem(k, v);
    } catch {
      /* blocked */
    }
  },
});

function send(body: string, beacon: boolean): boolean {
  if (beacon && navigator.sendBeacon?.("/api/v", new Blob([body], { type: "application/json" }))) return true;
  try {
    void fetch("/api/v", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => undefined);
    return true;
  } catch {
    return false;
  }
}

const uuid = () =>
  crypto.randomUUID?.() ??
  "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
    (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0]! & (15 >> (+c / 4)))).toString(16),
  );

/** A control's name as a person would say it: its own tag, its label, or its words. */
function nameOf(el: Element): string {
  const tag = el.closest("[data-track]")?.getAttribute("data-track");
  if (tag) return tag;
  const label = el.getAttribute("aria-label");
  if (label) return label.trim();
  return (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60) || el.tagName.toLowerCase();
}

let started = false;
export function startAnalytics(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  const t = createTracker({
    send,
    now: () => Date.now(),
    consent: () => getConsent(),
    session: store(() => sessionStorage),
    local: store(() => localStorage),
    uuid,
    nonce: () => Math.random().toString(36).slice(2, 8),
    context,
  });
  attach(t);
  collect(t);
}

function collect(t: Tracker): void {
  let path = location.pathname;
  const marks = new Set<number>();
  let errors = 0;

  /* ---- sections of the homepage: reached when 40% shows (or half the screen), for at least a second ---- */
  const since = new Map<Element, number>();
  const index = new Map<Element, number>();
  let io: IntersectionObserver | null = null;
  const end = (el: Element, now = Date.now()) => {
    const s = since.get(el);
    if (s === undefined) return;
    since.delete(el);
    const dwell = now - s;
    if (dwell >= 1000)
      t.emit("section", { name: el.id, value: dwell, path, data: { i: index.get(el) ?? 0 } });
  };
  const watchSections = () => {
    io?.disconnect();
    for (const el of [...since.keys()]) end(el);
    if (location.pathname !== "/" || !("IntersectionObserver" in window)) return;
    const els = [...document.querySelectorAll("main section[id]")];
    els.forEach((el, i) => index.set(el, i));
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const on = e.intersectionRatio >= 0.4 || e.intersectionRect.height >= innerHeight * 0.5;
          if (on && !since.has(e.target) && document.visibilityState === "visible")
            since.set(e.target, Date.now());
          else if (!on) end(e.target);
        }
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
    );
    for (const el of els) io.observe(el);
  };

  /* ---- scroll depth: each of 25, 50, 75, 90 and 100% once a page ---- */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const h = document.documentElement.scrollHeight;
      const depth = h > 0 ? ((scrollY + innerHeight) / h) * 100 : 100;
      for (const m of [25, 50, 75, 90, 100])
        if (depth >= m - 0.5 && !marks.has(m)) {
          marks.add(m);
          t.emit("scroll", { path, value: m });
        }
      active();
    });
  };

  /* ---- the page and its changes (the app moves between pages without reloading) ---- */
  const pageview = () => {
    path = location.pathname;
    marks.clear();
    t.emit("pageview", { path, name: document.title.slice(0, 120) });
    setTimeout(watchSections, 400);
    setTimeout(onScroll, 800);
  };
  const wrap = (k: "pushState" | "replaceState") => {
    const orig = history[k].bind(history);
    history[k] = (...a: Parameters<History["pushState"]>) => {
      const before = location.pathname;
      orig(...a);
      if (location.pathname !== before) pageview();
    };
  };
  wrap("pushState");
  wrap("replaceState");
  addEventListener("popstate", () => {
    if (location.pathname !== path) pageview();
  });

  /* ---- attention: 15 s heartbeats while the page is seen and used ---- */
  let lastInput = Date.now();
  let lastBeat = Date.now();
  const active = () => (lastInput = Date.now());
  for (const ev of ["pointerdown", "keydown", "touchstart", "mousemove", "wheel"])
    addEventListener(ev, active, { passive: true, capture: true });
  const beat = () => {
    const now = Date.now();
    if (document.visibilityState === "visible" && now - lastInput < 30_000)
      t.emit("engaged", { path, value: Math.min(60_000, now - lastBeat) });
    lastBeat = now;
  };
  setInterval(beat, 15_000);

  /* ---- clicks, links out, WhatsApp, the questions, and the same thing clicked again and again ---- */
  const recent: { x: number; y: number; at: number }[] = [];
  let rageAt = 0;
  document.addEventListener(
    "click",
    (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const now = Date.now();
      recent.push({ x: e.clientX, y: e.clientY, at: now });
      while (recent.length && now - recent[0]!.at > 700) recent.shift();
      const near = recent.filter((c) => Math.hypot(c.x - e.clientX, c.y - e.clientY) < 30);
      if (near.length >= 3 && now - rageAt > 2000) {
        rageAt = now;
        t.emit("rage", { path, name: nameOf(target) });
      }
      const el = target.closest("a, button, summary, [role='button'], [role='radio'], [data-track]");
      if (!el) return;
      if (el.tagName === "SUMMARY") {
        const d = el.parentElement;
        if (d instanceof HTMLDetailsElement && !d.open) t.emit("faq", { path, name: nameOf(el) });
        return;
      }
      t.emit("click", { path, name: nameOf(el) });
      if (el instanceof HTMLAnchorElement && el.href) {
        try {
          const u = new URL(el.href, location.href);
          if (/^(wa\.me|api\.whatsapp\.com)$/.test(u.hostname))
            t.emit("outbound", { path, name: "WhatsApp" });
          else if (u.protocol === "mailto:") t.emit("outbound", { path, name: "Email" });
          else if (u.origin !== location.origin && /^https?:$/.test(u.protocol))
            t.emit("outbound", { path, name: u.hostname.replace(/^www\./, "") });
        } catch {
          /* not a link to follow */
        }
      }
    },
    { capture: true },
  );

  /* ---- the theme, the tour, script errors ---- */
  addEventListener("lume-site-theme", () =>
    t.emit("theme", { path, name: document.documentElement.dataset.theme ?? "" }),
  );
  document.addEventListener(
    "play",
    (e) => {
      if (e.target instanceof HTMLVideoElement) t.emit("tour", { path, name: "played" });
    },
    { capture: true },
  );
  const fail = (msg: string) => {
    if (errors++ < 10) t.emit("error", { path, name: msg.slice(0, 200) });
  };
  addEventListener("error", (e) => {
    if (e instanceof ErrorEvent) fail(e.message || "Script error");
  });
  addEventListener("unhandledrejection", (e) =>
    fail(String((e.reason as { message?: string })?.message ?? e.reason ?? "Unhandled rejection")),
  );

  /* ---- consent given or changed on this page ---- */
  addEventListener(CONSENT_EVENT, (e) => {
    t.consentChanged();
    t.emit("consent", { path, name: String((e as CustomEvent).detail) });
    t.flush(false);
  });

  /* ---- leaving: close the open stints, and send by beacon ---- */
  const leave = () => {
    const now = Date.now();
    for (const el of [...since.keys()]) end(el, now);
    if (now - lastInput < 30_000 && now - lastBeat > 1000)
      t.emit("engaged", { path, value: Math.min(60_000, now - lastBeat) });
    lastBeat = now;
    t.flush(true);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") leave();
    else {
      lastBeat = Date.now();
      watchSections();
    }
  });
  addEventListener("pagehide", leave);
  addEventListener("scroll", onScroll, { passive: true });
  setInterval(() => t.flush(false), 5_000);

  /* ---- how fast the page felt (Google's Core Web Vitals), loaded when there's time ---- */
  void import("web-vitals").then(({ onCLS, onFCP, onINP, onLCP, onTTFB }) => {
    const report = (m: { name: string; value: number }) => {
      t.emit("vital", {
        path,
        name: m.name,
        value: Math.round(m.name === "CLS" ? m.value * 1000 : m.value) / (m.name === "CLS" ? 1000 : 1),
      });
      if (document.visibilityState === "hidden") t.flush(true);
    };
    onCLS(report);
    onFCP(report);
    onINP(report);
    onLCP(report);
    onTTFB(report);
  });

  pageview();
}
