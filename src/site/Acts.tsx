"use client";
import Image from "next/image";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { WithAi } from "./AiName";
import s from "./acts.module.css";
import u from "./ui.module.css";

/** Where enquiries come from, each under its own mark. */
const SOURCES: { name: string; logo?: string; x: number; y: number }[] = [
  { name: "WhatsApp", logo: "/brand/whatsapp-glyph-green.svg", x: 2, y: 12 },
  { name: "Instagram", logo: "/brand/instagram.png", x: 66, y: 4 },
  { name: "Website form", x: 74, y: 40 },
  { name: "Google Sheets", logo: "/brand/google-sheets.png", x: 0, y: 41 },
  { name: "Walk-in", x: 30, y: 0 },
];
const IN: [string, string, string, string][] = [
  ["RS", u.a4!, "Riya Sharma", "Instagram"],
  ["VS", u.a2!, "Vikram Shah", "Website form"],
  ["MN", u.a3!, "Meera Nair", "WhatsApp"],
];
const BOARD: [string, string[]][] = [
  ["New", ["Vikram Shah", "Tara Menon"]],
  ["Talking", ["Kabir Sethi"]],
  ["Booked", ["Dev Malhotra"]],
];

const ACTS: { word: string; line: string; art: string; scene: ReactNode }[] = [
  {
    word: "Capture",
    line: "Every enquiry lands in one list.",
    art: "/art/capture.webp",
    scene: (
      <>
        {SOURCES.map((c, i) => (
          <span
            key={c.name}
            className={s.chip}
            style={{ left: `${c.x}%`, top: `${c.y}%`, ["--i" as string]: i } as CSSProperties}
          >
            {c.logo ? <Image src={c.logo} alt="" width={18} height={18} /> : <i />}
            {c.name}
          </span>
        ))}
        <div className={`${u.window} ${s.list}`}>
          <div className={u.bar}>
            Leads <small>3 new</small>
          </div>
          {IN.map(([who, tone, name, from], i) => (
            <div key={name} className={s.row} style={{ ["--i" as string]: i } as CSSProperties}>
              <span className={`${u.avatar} ${tone}`}>{who}</span>
              <span className={u.grow}>
                <b>{name}</b>
                <small>{from}</small>
              </span>
              <span className={`${u.pill} ${u.pillBlue}`}>New</span>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    word: "Manage",
    line: "Everyone knows who to write to today.",
    art: "/art/manage.webp",
    scene: (
      <div className={`${u.window} ${s.board}`}>
        {BOARD.map(([stage, names]) => (
          <div key={stage} className={s.col}>
            <b>
              {stage} <small>{names.length + (stage === "New" ? 0 : 1)}</small>
            </b>
            {names.map((n) => (
              <span key={n} className={s.card}>
                {n}
                <i />
              </span>
            ))}
          </div>
        ))}
        <span className={`${s.card} ${s.mover}`}>
          Riya Sharma
          <small>Follow-up today, 5:00 pm</small>
        </span>
      </div>
    ),
  },
  {
    word: "Engage",
    line: "Reply, follow up, book. You, or LUME AI.",
    art: "/art/engage.webp",
    scene: (
      <>
        <div className={`${u.window} ${s.chat}`}>
          <div className={u.bar}>
            <span className={`${u.avatar} ${u.a4}`}>RS</span>
            <span className={u.grow}>Riya Sharma</span>
            <Image src="/brand/whatsapp-glyph-green.svg" alt="" width={18} height={18} />
          </div>
          <div className={u.thread}>
            <div className={`${u.msg} ${u.in} ${s.say}`} style={{ ["--i" as string]: 0 } as CSSProperties}>
              Do you have a slot this week?
            </div>
            <div className={`${u.msg} ${u.out} ${s.say}`} style={{ ["--i" as string]: 1 } as CSSProperties}>
              Yes. Thursday at 5, or Saturday at 11?
            </div>
            <div className={`${u.msg} ${u.in} ${s.say}`} style={{ ["--i" as string]: 2 } as CSSProperties}>
              Saturday!
            </div>
          </div>
        </div>
        <div className={`${u.window} ${s.booked}`}>
          <Image src="/brand/google-calendar.png" alt="" width={26} height={26} />
          <span>
            <b>Call booked</b>
            <small>Saturday, 11:00 am</small>
          </span>
        </div>
      </>
    ),
  },
];

/**
 * LUME in three words, held in the dark while the scroll turns from one to the next. The stylesheet alone decides
 * how tall it is and whether it's held: with reduced motion, or no script, the three acts simply follow each other.
 */
export function Acts() {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setN(Math.min(2, Math.floor(v * 3))));
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + ((i + 0.5) / 3) * (el.offsetHeight - window.innerHeight),
      behavior: "smooth",
    });
  };
  return (
    <section id="how" ref={ref} className={`night ${s.section}`} aria-labelledby="acts-h" data-acts>
      <div className={s.pin}>
        <h2 id="acts-h" className="sr-only">
          How LUME works: capture, manage, engage
        </h2>
        <div className={`wrap ${s.in}`}>
          {ACTS.map((a, i) => (
            <article key={a.word} className={s.act} data-on={i === n} data-before={i < n}>
              <h3 className={s.word} style={{ ["--row" as string]: i + 2 } as CSSProperties}>
                <button type="button" onClick={() => go(i)} aria-pressed={i === n}>
                  {a.word}
                </button>
              </h3>
              <p className={s.line}>
                <WithAi text={a.line} />
              </p>
              <div className={s.stage} aria-hidden="true">
                <Image
                  className={s.art}
                  src={a.art}
                  alt=""
                  width={1000}
                  height={1000}
                  sizes="(max-width: 900px) 92vw, 620px"
                />
                {a.scene}
              </div>
            </article>
          ))}
        </div>
        <div className={s.bar} aria-hidden="true">
          {ACTS.map((a, i) => (
            <i key={a.word} data-on={i <= n} />
          ))}
        </div>
      </div>
    </section>
  );
}
