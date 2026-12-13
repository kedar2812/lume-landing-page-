"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { Scrub } from "@/motion/scroll";
import { artOf } from "@/lib/art";
import { useReducedMotion } from "@/motion/useReducedMotion";
import s from "./industries.module.css";

type Card = { path: string; name: string; first: string };

/**
 * The same first message, in every trade: a rail that travels sideways as the page scrolls down (computers), or by
 * a swipe (phones, reduced motion, no script). Each card leads to that trade's own page.
 */
export function Industries({ cards }: { cards: Card[] }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const [room, setRoom] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -room]);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const measure = () => {
      const wide = window.matchMedia("(min-width: 901px) and (min-height: 521px)").matches;
      setRoom(wide && !still ? Math.max(0, el.scrollWidth - el.parentElement!.clientWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [still]);

  const held = room > 0;
  // The keyboard moves along the cards without scrolling: bring the rail to the one it's on.
  const follow = (e: FocusEvent<HTMLLIElement>) => {
    const section = ref.current;
    if (!held || !section || !e.target.matches(":focus-visible")) return;
    const card = e.currentTarget;
    const want = card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2;
    const along = Math.min(1, Math.max(0, want / room));
    window.scrollTo({
      top: section.offsetTop + (0.04 + along * 0.92) * (section.offsetHeight - window.innerHeight),
    });
  };
  return (
    <section
      ref={ref}
      id="use-cases"
      className={s.section}
      data-rail
      // How tall the section is comes from this and the stylesheet, so it's right before any script has run.
      style={{ ["--cards" as string]: cards.length } as CSSProperties}
      aria-labelledby="uses-h"
    >
      <div className={s.pin}>
        <div className={`wrap ${s.head}`}>
          <Scrub id="uses-h" className={s.h2} text="Every business hears it in its own words." />
          <Link href="/for" className={s.all}>
            All use cases
          </Link>
        </div>
        <div className={s.window}>
          <motion.ul ref={rail} className={s.rail} style={held ? { x } : undefined}>
            {cards.map((c) => (
              <li key={c.path} onFocus={follow}>
                <Link href={c.path} className={`night ${s.card}`}>
                  <Image
                    className={s.art}
                    src={artOf(c.path)!}
                    alt=""
                    width={800}
                    height={1067}
                    sizes="340px"
                  />
                  <span className={s.name}>{c.name}</span>
                  <span className={s.bubble}>
                    {c.first}
                    <small>
                      <Image src="/brand/whatsapp-glyph-green.svg" alt="" width={13} height={13} /> WhatsApp
                    </small>
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
