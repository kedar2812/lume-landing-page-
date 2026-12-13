"use client";
import { animate, useMotionValue, useMotionValueEvent } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { Rise, Scrub } from "@/motion/scroll";
import { useReducedMotion } from "@/motion/useReducedMotion";
import { leak } from "./leak";
import s from "./cost.module.css";
import x from "./section.module.css";

const inr = new Intl.NumberFormat("en-IN");
const fmt = inr;

/** A number that rolls to its new value instead of jumping there. */
export function Rolling({
  value,
  prefix = "",
  format = inr,
}: {
  value: number;
  prefix?: string;
  format?: Intl.NumberFormat;
}) {
  const still = useReducedMotion();
  const mv = useMotionValue(value);
  const [shown, setShown] = useState(value);
  useMotionValueEvent(mv, "change", (v) => setShown(Math.round(v)));
  useEffect(() => {
    if (still) return mv.set(value);
    const c = animate(mv, value, { duration: 0.6, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [value, mv, still]);
  return (
    <>
      {prefix}
      {format.format(still ? value : shown)}
    </>
  );
}

export function Dial({
  label,
  value,
  set,
  min,
  max,
  step,
  show,
}: {
  label: string;
  value: number;
  set: (n: number) => void;
  min: number;
  max: number;
  step: number;
  show: string;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  // On a slow phone a dial gets moved before this code arrives. Where it was left counts.
  useEffect(() => {
    const f = requestAnimationFrame(() => {
      const left = Number(input.current?.value);
      if (Number.isFinite(left) && left !== value) set(left);
    });
    return () => cancelAnimationFrame(f);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, as the page comes alive
  }, []);
  return (
    <div className={s.dial}>
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{show}</output>
      <input
        ref={input}
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        style={{ ["--fill" as string]: `${((value - min) / (max - min)) * 100}%` }}
      />
    </div>
  );
}

/**
 * The visitor's own sum: their leads, their reply rate, their customer's worth. Nothing here is LUME's claim about
 * anyone's business; the page only does the arithmetic, in the browser, and keeps none of it.
 */
export function Cost({ bare = false }: { bare?: boolean }) {
  const [leads, setLeads] = useState(300);
  const [sameDay, setSameDay] = useState(60);
  const [oneIn, setOneIn] = useState(10);
  const [worth, setWorth] = useState(25000);
  const r = leak({ leads, sameDay, oneIn, worth });
  return (
    <section
      id="cost"
      className={bare ? undefined : `${x.section} ${s.section}`}
      aria-labelledby={bare ? undefined : "cost-h"}
      aria-label={bare ? "The calculator" : undefined}
    >
      <div className="wrap">
        {/* On the calculator's own page the page itself is the heading. */}
        {!bare && (
          <div className={x.head}>
            <Scrub id="cost-h" className={x.h2} text="Now do the sum on your own leads." />
            <p className={x.lede}>
              Move the four dials to your own numbers. The arithmetic happens in your browser, and LUME keeps
              none of it.
            </p>
          </div>
        )}
        <Rise className={s.board}>
          <div className={s.dials}>
            <Dial
              label="New leads a month"
              value={leads}
              set={setLeads}
              min={20}
              max={3000}
              step={10}
              show={fmt.format(leads)}
            />
            <Dial
              label="Get a reply the same day"
              value={sameDay}
              set={setSameDay}
              min={0}
              max={100}
              step={5}
              show={`${sameDay} in 100`}
            />
            <Dial
              label="Of the ones left waiting, would have bought"
              value={oneIn}
              set={setOneIn}
              min={2}
              max={30}
              step={1}
              show={`1 in ${oneIn}`}
            />
            <Dial
              label="One customer is worth"
              value={worth}
              set={setWorth}
              min={1000}
              max={500000}
              step={1000}
              show={`₹${fmt.format(worth)}`}
            />
          </div>
          <div className={s.sum} aria-live="polite">
            <p className={s.small}>Every month</p>
            <p className={s.big}>
              <Rolling value={r.waiting} />
            </p>
            <p className={s.what}>leads wait past the day they wrote.</p>
            <dl className={s.rows}>
              <div>
                <dt>Customers that would have been yours</dt>
                <dd>
                  <Rolling value={r.customers} />
                </dd>
              </div>
              <div>
                <dt>Left on the table each month</dt>
                <dd>
                  <Rolling value={r.month} prefix="₹" />
                </dd>
              </div>
              <div>
                <dt>Over a year</dt>
                <dd>
                  <Rolling value={r.year} prefix="₹" />
                </dd>
              </div>
            </dl>
            <a href="#demo" className={s.cta}>
              Stop the leak
            </a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
