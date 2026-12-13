"use client";
import { WithAi } from "@/site/AiName";
import Image from "next/image";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/motion/useReducedMotion";
import type { Story as Told } from "@/pages-content/types";
import { AiMark } from "@/site/Stage";
import u from "@/site/ui.module.css";
import s from "./story.module.css";

const TONE = { New: u.pillBlue, Talking: u.pillBlue, "Ready for you": u.pillOk, "Needs you": u.pillWarn };

/**
 * One enquiry, told by the scroll: each message arrives as it's reached, and the lead's card in LUME changes with
 * it. Every message is in the page from the start, so a reader without script, with reduced motion, or a search
 * engine gets the whole conversation.
 */
export function Story({ story, title }: { story: Told; title: string }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const all = story.beats.length;
  // The server's page holds the finished conversation; the scroll takes over once it's running.
  const [at, setAt] = useState(all + 0.99);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.35", "end end"] });
  const place = (p: number) => setAt(Math.min(all + 0.99, 0.6 + p * (all + 0.9)));
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!still) place(p);
  });
  useEffect(() => {
    if (still) return;
    const f = requestAnimationFrame(() => place(scrollYProgress.get()));
    return () => cancelAnimationFrame(f);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the scroll takes over
  }, [still]);

  const shown = still ? all : Math.min(all, Math.floor(at));
  const next = story.beats[shown];
  const typing = !still && next && (next.from === "ai" || next.from === "team") && at - shown > 0.45;
  const last = Math.max(0, shown - 1);
  const state = [...story.states].reverse().find((x) => x.from <= last) ?? story.states[0]!;

  return (
    <section ref={ref} data-story className={`${s.story} ${still ? s.still : ""}`} aria-labelledby="story-h">
      <div className={s.pin}>
        <div className={`wrap ${s.in}`}>
          <div className={s.side}>
            <h2 id="story-h" className={s.h2}>
              {title}
            </h2>
            <div className={`${u.window} ${s.card}`} aria-live="off">
              <div className={s.who}>
                <span className={`${u.avatar} ${u.a3}`}>{story.initials}</span>
                <span className={u.grow}>
                  <b>{story.lead}</b>
                  <small>{story.from}</small>
                </span>
              </div>
              <div className={s.state} key={`${state.pill}-${state.from}`}>
                <span className={`${u.pill} ${TONE[state.pill]}`}>{state.pill}</span>
                <span>{state.line}</span>
              </div>
              <ol className={s.dots} aria-hidden="true">
                {story.states.map((x) => (
                  <li key={x.from} data-on={x.from <= last} />
                ))}
              </ol>
            </div>
            <p className={s.example}>
              An example, with a made-up name. <WithAi text="LUME AI" /> talks to the leads a person hands it.
            </p>
          </div>

          <div className={`${u.window} ${s.phone}`}>
            <div className={u.bar}>
              <span className={`${u.avatar} ${u.a3}`}>{story.initials}</span>
              <span className={u.grow}>
                {story.lead} <small>WhatsApp</small>
              </span>
              <Image src="/brand/whatsapp-glyph-green.svg" alt="" width={20} height={20} />
            </div>
            <ol className={s.thread}>
              {story.beats.map((b, i) => (
                <li key={i} data-from={b.from} data-on={i < shown} className={s.beat}>
                  {b.from === "note" ? (
                    <span className={s.note}>{b.text}</span>
                  ) : (
                    <span className={`${u.msg} ${b.from === "lead" ? u.in : u.out}`}>
                      <span className="sr-only">
                        {b.from === "lead"
                          ? `${story.lead}: `
                          : b.from === "ai"
                            ? "LUME AI: "
                            : "Your team: "}
                      </span>
                      {b.text}
                      <span className={u.meta}>
                        {b.from === "ai" && (
                          <span className={u.by}>
                            <AiMark small /> LUME AI
                          </span>
                        )}
                        {b.from === "team" && <span className={u.by}>Your team</span>}
                        {b.at}
                      </span>
                    </span>
                  )}
                </li>
              ))}
              {typing && (
                <li className={s.beat} data-on="true" data-from="ai" aria-hidden="true">
                  <span className={u.typing}>
                    <i />
                    <i />
                    <i />
                  </span>
                </li>
              )}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
