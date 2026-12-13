/* eslint-disable @next/next/no-img-element -- both themes' captures are plain <img> pairs, swapped by CSS */
"use client";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { SCREENS, srcOf, type ScreenName } from "@/lib/screens";
import { useReducedMotion } from "@/motion/useReducedMotion";
import { WithAi } from "./AiName";
import { INSTAGRAM_NOTE } from "./instagram";
import s from "./product.module.css";
import x from "./section.module.css";

/** Eight screens, and where the eye should go in each: how far the picture moves in, and towards what. */
const TABS: {
  id: ScreenName;
  label: string;
  line: string;
  note?: string | null;
  zoom: number;
  to: string;
}[] = [
  {
    id: "today",
    label: "Today",
    line: "Who to write to, who replied, what’s booked.",
    zoom: 1.28,
    to: "58% 30%",
  },
  { id: "leads", label: "Leads", line: "Every source in one list.", zoom: 1.2, to: "40% 30%" },
  {
    id: "pipeline",
    label: "Pipeline",
    line: "Your own stages. Move one, or a hundred.",
    zoom: 1.25,
    to: "50% 20%",
  },
  {
    id: "ai-ready",
    label: "LUME AI",
    line: "It does the follow-up. You take the yes.",
    zoom: 1.5,
    to: "72% 38%",
  },
  {
    id: "flow-builder",
    label: "Flow builder",
    line: "Draw the conversation. Or tell LUME AI, and it draws it.",
    note: INSTAGRAM_NOTE,
    zoom: 1.45,
    to: "66% 48%",
  },
  { id: "team-chat", label: "Team Chat", line: "The team, beside the leads.", zoom: 1.55, to: "90% 12%" },
  { id: "your-day", label: "Your day", line: "The whole day on one line.", zoom: 1.4, to: "44% 8%" },
  {
    id: "overview",
    label: "Analytics",
    line: "Every number opens the leads behind it.",
    zoom: 1.3,
    to: "56% 30%",
  },
];

/**
 * LUME in its own captures, on the dark stage, held in place while the scroll turns the pages: eight screens, one at a
 * time, the list beside them keeping count. Pressing a name goes to its screen. With reduced motion nothing is
 * pinned and the names are plain buttons.
 */
export function Product() {
  const still = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!still) setN(Math.min(TABS.length - 1, Math.floor(v * TABS.length)));
  });
  const go = (i: number) => {
    const el = ref.current;
    if (still || !el) return setN(i);
    const room = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / TABS.length) * room, behavior: "smooth" });
  };
  const tab = TABS[n]!;
  // On a phone the detail shows first; a tap shows the whole screen. A new screen starts on its detail again.
  const [wholeAt, setWholeAt] = useState<number | null>(null);
  const whole = wholeAt === n;
  const look = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    e.currentTarget.setAttribute("data-look", "");
  };
  // On a phone the names are a strip: keep the one in view in view.
  const names = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const strip = names.current;
    const on = strip?.children[n] as HTMLElement | undefined;
    if (strip && on && strip.scrollWidth > strip.clientWidth)
      strip.scrollTo({ left: on.offsetLeft - strip.offsetLeft - 20, behavior: "smooth" });
  }, [n]);
  return (
    <section
      id="product"
      ref={ref}
      className={`night ${s.section} ${still ? s.flat : ""}`}
      aria-labelledby="product-h"
    >
      <div className={s.pin}>
        <div className={`wrap ${s.in}`}>
          <div className={s.side}>
            <h2 id="product-h" className={x.h2}>
              The real thing.
            </h2>
            <div ref={names} className={s.tabs} role="group" aria-label="Choose a LUME screen">
              {TABS.map((t, i) => (
                <button key={t.id} type="button" aria-pressed={i === n} onClick={() => go(i)}>
                  <span>
                    <WithAi text={t.label} />
                  </span>
                </button>
              ))}
            </div>
            <p className={s.line} aria-live="polite" key={tab.id}>
              <WithAi text={tab.line} />
              {tab.note && <small>{tab.note}</small>}
            </p>
          </div>
          <div
            className={s.frame}
            role="img"
            aria-label={`LUME's ${tab.label} screen`}
            data-whole={whole ? "" : undefined}
            onPointerMove={look}
            onPointerLeave={(e) => e.currentTarget.removeAttribute("data-look")}
            onClick={() => setWholeAt((w) => (w === n ? null : n))}
          >
            <span className={s.hint} aria-hidden="true">
              <span data-computer="">Point anywhere to look closer</span>
              <span data-phone="">{whole ? "Tap to look closer" : "Tap for the whole screen"}</span>
            </span>
            {TABS.map((t, i) => {
              const shot = SCREENS[t.id];
              const size = { width: shot.width / 2, height: shot.height / 2 };
              return (
                <div
                  key={t.id}
                  className={s.shot}
                  data-on={i === n}
                  data-before={i < n}
                  style={{ ["--zoom" as string]: t.zoom, ["--to" as string]: t.to } as CSSProperties}
                >
                  <img
                    {...size}
                    src={srcOf(t.id, "light")}
                    alt=""
                    data-shot="light"
                    decoding="async"
                    loading="lazy"
                  />
                  <img
                    {...size}
                    src={srcOf(t.id, "dark")}
                    alt=""
                    data-shot="dark"
                    decoding="async"
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
