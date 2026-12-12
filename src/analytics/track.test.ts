import { describe, expect, it, vi } from "vitest";
import { createTracker, type Batch, type TrackerDeps } from "./track";

/** Website analytics (spec 2026-12-12): the queue that carries a visit's events to /api/v. */
function deps(o: Partial<TrackerDeps> = {}) {
  const sent: { batch: Batch; beacon: boolean }[] = [];
  const store = new Map<string, string>();
  const local = new Map<string, string>();
  const d: TrackerDeps = {
    send: (body, beacon) => {
      sent.push({ batch: JSON.parse(body) as Batch, beacon });
      return true;
    },
    now: () => 1_000_000,
    consent: () => null,
    session: {
      get: (k) => store.get(k) ?? null,
      set: (k, v) => void store.set(k, v),
      remove: (k) => void store.delete(k),
    },
    local: {
      get: (k) => local.get(k) ?? null,
      set: (k, v) => void local.set(k, v),
      remove: (k) => void local.delete(k),
    },
    uuid: (() => {
      let n = 0;
      return () => `00000000-0000-4000-8000-${String(++n).padStart(12, "0")}`;
    })(),
    nonce: () => "tabA",
    context: () => ({
      landing: "/?utm_source=ig",
      referrer: "https://l.instagram.com/",
      utm: { source: "ig" },
      clickId: null,
      screen: "390x844",
      viewport: "390x700",
      language: "en-IN",
      tz: "Asia/Kolkata",
      webdriver: false,
    }),
    ...o,
  };
  return { d, sent, store, local };
}

describe("the tracker's queue", () => {
  it("flushes by itself at 25 events", () => {
    const { d, sent } = deps();
    const t = createTracker(d);
    for (let i = 0; i < 24; i++) t.emit("click", { name: `b${i}` });
    expect(sent).toHaveLength(0);
    t.emit("click", { name: "b24" });
    expect(sent).toHaveLength(1);
    expect(sent[0]!.batch.events).toHaveLength(25);
    expect(sent[0]!.batch.session).toMatchObject({
      landing: "/?utm_source=ig",
      consented: false,
      visitor: null,
    });
  });

  it("sends nothing when there's nothing to send", () => {
    const { d, sent } = deps();
    createTracker(d).flush(false);
    expect(sent).toHaveLength(0);
  });

  it("leaves by beacon", () => {
    const { d, sent } = deps();
    const t = createTracker(d);
    t.emit("pageview", { path: "/" });
    t.flush(true);
    expect(sent[0]!.beacon).toBe(true);
  });

  it("numbers events with the tab's own nonce, so two tabs never collide", () => {
    const a = deps({ nonce: () => "tabA" });
    const b = deps({ nonce: () => "tabB" });
    const ta = createTracker(a.d);
    const tb = createTracker(b.d);
    ta.emit("pageview", { path: "/" });
    tb.emit("pageview", { path: "/" });
    ta.flush(false);
    tb.flush(false);
    expect(a.sent[0]!.batch.events[0]!.seq).toBe("tabA-1");
    expect(b.sent[0]!.batch.events[0]!.seq).toBe("tabB-1");
  });

  it("splits a batch that would pass 32 KB", () => {
    const { d, sent } = deps();
    const t = createTracker(d);
    for (let i = 0; i < 24; i++)
      t.emit("error", { name: "x".repeat(200), data: { stack: "y".repeat(290) } as never });
    t.flush(false);
    expect(sent.length).toBeGreaterThanOrEqual(1);
    for (const s of sent) expect(JSON.stringify(s.batch).length).toBeLessThanOrEqual(32 * 1024);
    expect(sent.reduce((n, s) => n + s.batch.events.length, 0)).toBe(24);
  });

  it("puts a send that fails back in the queue", () => {
    let ok = false;
    const { d, sent } = deps({
      send: (body, beacon) => {
        if (!ok) return false;
        sent.push({ batch: JSON.parse(body) as Batch, beacon });
        return true;
      },
    });
    const t = createTracker(d);
    t.emit("pageview", { path: "/" });
    t.flush(false);
    ok = true;
    t.flush(false);
    expect(sent).toHaveLength(1);
    expect(sent[0]!.batch.events).toHaveLength(1);
  });
});

describe("consent", () => {
  it("without it: no visitor id, nothing kept in storage", () => {
    const { d, sent, store, local } = deps();
    const t = createTracker(d);
    t.emit("pageview", { path: "/" });
    t.flush(false);
    expect(sent[0]!.batch.session.visitor).toBeNull();
    expect(store.size).toBe(0);
    expect(local.size).toBe(0);
  });

  it("with it: a visitor id kept in this browser, and the visit kept across a reload", () => {
    const { d, store, local } = deps({ consent: () => "granted" });
    const first = createTracker(d);
    first.emit("pageview", { path: "/" });
    first.flush(false);
    expect(local.get("lume-visitor")).toBe(first.visitor);
    const again = createTracker({
      ...d,
      session: { ...d.session, get: (k) => store.get(k) ?? null },
    });
    expect(again.id).toBe(first.id);
    expect(again.visitor).toBe(first.visitor);
  });

  it("starts a new visit after 30 minutes away", () => {
    let now = 1_000_000;
    const { d } = deps({ consent: () => "granted", now: () => now });
    const first = createTracker(d);
    first.emit("pageview", { path: "/" });
    now += 31 * 60_000;
    expect(createTracker(d).id).not.toBe(first.id);
  });

  it("turns granted mid-visit: the next batch carries the visitor", () => {
    let c: "granted" | null = null;
    const { d, sent } = deps({ consent: () => c });
    const t = createTracker(d);
    t.emit("pageview", { path: "/" });
    t.flush(false);
    c = "granted";
    t.consentChanged();
    t.emit("consent", { name: "granted" });
    t.flush(false);
    expect(sent[1]!.batch.session).toMatchObject({ consented: true });
    expect(sent[1]!.batch.session.visitor).toMatch(/^[0-9a-f-]{36}$/);
    expect(sent[1]!.batch.session.id).toBe(sent[0]!.batch.session.id);
  });

  it("caps text it's given", () => {
    const { d, sent } = deps();
    const t = createTracker(d);
    t.emit("click", { name: "z".repeat(500), path: `/${"p".repeat(500)}` });
    t.flush(false);
    const e = sent[0]!.batch.events[0]!;
    expect(e.name!.length).toBeLessThanOrEqual(120);
    expect(e.path!.length).toBeLessThanOrEqual(300);
  });

  it("stamps each event with the page's clock", () => {
    const now = vi.fn(() => 5_000);
    const { d, sent } = deps({ now });
    const t = createTracker(d);
    t.emit("pageview", { path: "/" });
    now.mockReturnValue(7_000);
    t.flush(false);
    expect(sent[0]!.batch.events[0]!.t).toBe(5_000);
    expect(sent[0]!.batch.sentAt).toBe(7_000);
  });
});

describe("taking consent back", () => {
  it("forgets this browser: the kept id and the kept visit go", () => {
    let c: "granted" | "denied" = "granted";
    const { d, store, local } = deps({ consent: () => c });
    const t = createTracker(d);
    t.emit("pageview", { path: "/" });
    expect(local.get("lume-visitor")).toBeTruthy();
    c = "denied";
    t.consentChanged();
    expect(local.has("lume-visitor")).toBe(false);
    expect(store.has("lume-visit")).toBe(false);
    expect(t.visitor).toBeNull();
  });
});
