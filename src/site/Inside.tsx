"use client";
import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Rise, Scrub } from "@/motion/scroll";
import { INSTAGRAM_NOTE } from "./instagram";
import { WithAi } from "./AiName";
import { AiMark } from "./Stage";
import s from "./inside.module.css";
import x from "./section.module.css";
import u from "./ui.module.css";

const at = (i: number) => ({ ["--i" as string]: i }) as CSSProperties;

/** One feature, shown: it plays only while it's on screen, and rests as a finished picture without motion. */
function Tile({
  name,
  line,
  note,
  className = "",
  children,
}: {
  name: string;
  line: string;
  note?: string | null;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(([e]) => el.toggleAttribute("data-live", e!.isIntersecting), {
      threshold: 0.3,
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  const lit = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} className={`${s.tile} ${className}`} onPointerMove={lit}>
      <div className={s.words}>
        <h3>
          <WithAi text={name} chip={name === "LUME AI"} />
        </h3>
        <p>{line}</p>
        {note && <small className={s.note}>{note}</small>}
      </div>
      <div className={s.demo} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

/** The flow builder: a comment becomes a conversation, a lead and a call, one lit step after another. */
function Flow() {
  return (
    <div className={s.canvas}>
      <svg className={s.wires} viewBox="0 0 1000 520" preserveAspectRatio="none">
        {[
          "M 210 262 C 260 262, 250 214, 300 214",
          "M 540 236 C 590 236, 570 112, 620 112",
          "M 540 290 C 600 290, 560 402, 620 402",
          "M 830 112 C 880 112, 850 258, 880 258",
        ].map((d, i) => (
          <g key={d}>
            <path d={d} />
            <path d={d} className={s.pulse} style={at(i)} pathLength={100} />
          </g>
        ))}
      </svg>
      <div className={`${s.node} ${s.n1}`} style={at(0)}>
        <small>
          <Image src="/brand/instagram.png" alt="" width={14} height={14} /> Starts when
        </small>
        <b>Someone comments “GUIDE”</b>
      </div>
      <div className={`${s.node} ${s.n2}`} style={at(1)}>
        <small>Send a message</small>
        <b>Hi! Here’s the guide you asked for.</b>
        <em>Yes, send it</em>
        <em>Talk to a person</em>
      </div>
      <div className={`${s.node} ${s.n3}`} style={at(2)}>
        <small>Ask</small>
        <b>When shall we call you?</b>
      </div>
      <div className={`${s.node} ${s.n4}`} style={at(3)}>
        <small>Hand over</small>
        <b>To Noor, with the whole chat</b>
      </div>
      <div className={`${s.node} ${s.n5}`} style={at(4)}>
        <span className={`${u.avatar} ${u.a4}`}>RS</span>
        <b>New lead</b>
      </div>
    </div>
  );
}

const DAY: [left: number, tone: string][] = [
  [8, "done"],
  [19, "done"],
  [31, "late"],
  [46, "now"],
  [60, "call"],
  [72, "due"],
  [87, "due"],
];

/** What's inside LUME, moving. Everything here is an example, drawn the way LUME draws it. */
export function Inside() {
  return (
    <section id="inside" className={x.section} aria-labelledby="inside-h">
      <div className="wrap">
        <Scrub id="inside-h" className={`${x.h2} ${s.h2}`} text="Take a look inside." />
        <Rise className={s.grid}>
          <Tile
            name="Flow builder"
            line="A comment becomes a conversation. Then a lead."
            note={INSTAGRAM_NOTE}
            className={`night ${s.flow}`}
          >
            <Flow />
          </Tile>

          <Tile name="LUME AI" line="Never off your price list." className={s.ai}>
            <div className={s.aiChat}>
              <span className={s.in} style={at(0)}>
                Is the 2 BHK still available?
              </span>
              <span className={s.out} style={at(1)}>
                Yes, from ₹94 lakh. Saturday at 11?
              </span>
              <span className={s.in} style={at(2)}>
                Can you do 90?
              </span>
              <span className={s.held} style={at(3)}>
                <AiMark />
                <span>
                  Not on your price list.
                  <b>Passed to Vinay</b>
                </span>
              </span>
            </div>
          </Tile>

          <Tile name="Your day" line="Late, now, next." className={s.day}>
            <div className={s.lane}>
              {DAY.map(([left, tone], i) => (
                <i key={left} data-tone={tone} style={{ left: `${left}%`, ...at(i) }} />
              ))}
              <span className={s.now} />
              <span className={`${u.window} ${s.next}`}>
                <b>Call with Dev</b>
                <small>in 12 minutes</small>
              </span>
            </div>
          </Tile>

          <Tile name="Focus run" line="One lead. Then the next." className={s.focus}>
            <div className={s.deck}>
              {["Tara Menon", "Arjun Pillai", "Sara Fernandes"].map((n, i) => (
                <span key={n} className={`${u.window} ${s.lead}`} style={at(i)}>
                  <b>{n}</b>
                  <small>Message ready</small>
                  <em>Send</em>
                </span>
              ))}
            </div>
          </Tile>

          <Tile name="Team Chat" line="Talk about the lead, beside the lead." className={s.team}>
            <div className={s.talk}>
              <span style={at(0)}>
                <span className={`${u.avatar} ${u.a3}`}>N</span>
                <q>Two want to visit on Saturday</q>
              </span>
              <span style={at(1)} data-me>
                <q>Send them the new price list</q>
              </span>
              <span style={at(2)}>
                <span className={`${u.avatar} ${u.a3}`}>N</span>
                <q>
                  Done. One has paid! <sup>❤️ 2</sup>
                </q>
              </span>
            </div>
          </Tile>

          <Tile name="Media" line="The right file, from the chat." className={`night ${s.media}`}>
            <div className={s.fan}>
              <span style={at(0)} className={s.pdf}>
                <b>PDF</b>
                <i />
                <i />
                <i />
              </span>
              <span style={at(1)}>
                <Image src="/art/interior-designers.webp" alt="" width={200} height={267} sizes="150px" />
              </span>
              <span style={at(2)} className={s.video}>
                <Image src="/art/real-estate.webp" alt="" width={200} height={267} sizes="150px" />
                <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>
            </div>
          </Tile>

          <Tile name="Analytics" line="Says it in a sentence." className={s.numbers}>
            <div className={s.bars}>
              <p>Webinars bring leads, but few buy.</p>
              {[86, 64, 41, 18].map((w, i) => (
                <i key={w} style={{ width: `${w}%`, ...at(i) }} />
              ))}
            </div>
          </Tile>

          <Tile name="Calendar" line="Booked in the chat. On your calendar." className={s.cal}>
            <div className={s.week}>
              {Array.from({ length: 15 }, (_, i) => (
                <i key={i} />
              ))}
              <span className={s.slot}>
                Riya
                <small>Sat, 11:00</small>
              </span>
              <span className={s.marks}>
                <Image src="/brand/google-calendar.png" alt="" width={24} height={24} />
                <Image src="/brand/calendly.svg" alt="" width={24} height={24} />
                <Image src="/brand/google-meet.png" alt="" width={24} height={24} />
              </span>
            </div>
          </Tile>
        </Rise>
      </div>
    </section>
  );
}
