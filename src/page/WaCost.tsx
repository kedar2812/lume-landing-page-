"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Rise } from "@/motion/scroll";
import { Dial, Rolling } from "@/site/Cost";
import c from "@/site/cost.module.css";
import { FREE, RATES, waCost, type Place } from "./wa-cost";
import s from "./wa-cost.module.css";

/**
 * Meta's charge for a month of messages, from its published rates, worked out in the visitor's browser. LUME keeps
 * none of it and adds nothing to it.
 */
export function WaCost() {
  const id = useId();
  const [place, setPlace] = useState<Place>("IN");
  const [offers, setOffers] = useState(500);
  const [updates, setUpdates] = useState(300);
  const [replies, setReplies] = useState(1500);
  const picked = useRef<HTMLDivElement>(null);
  // A choice made before this code arrived counts.
  useEffect(() => {
    const f = requestAnimationFrame(() => {
      const on = picked.current?.querySelector<HTMLInputElement>("input:checked")?.value;
      if (on === "AE") setPlace("AE");
    });
    return () => cancelAnimationFrame(f);
  }, []);
  const r = RATES[place];
  const count = new Intl.NumberFormat(r.locale);
  const money = new Intl.NumberFormat(r.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sum = waCost(place, { offers, updates, replies });
  const unit = place === "IN" ? "₹" : "AED ";
  return (
    <section aria-label="The calculator">
      <div className="wrap">
        <Rise className={c.board}>
          <div className={c.dials}>
            <div ref={picked} className={s.place} role="radiogroup" aria-label="Where your customers are">
              {(Object.keys(RATES) as Place[]).map((p) => (
                <label key={p}>
                  <input
                    type="radio"
                    name={`${id}-p`}
                    value={p}
                    checked={place === p}
                    onChange={() => setPlace(p)}
                  />
                  <span>Customers in {RATES[p].name}</span>
                </label>
              ))}
            </div>
            <Dial
              label="Offers, and chats you start"
              value={offers}
              set={setOffers}
              min={0}
              max={20000}
              step={100}
              show={count.format(offers)}
            />
            <Dial
              label="Reminders and confirmations"
              value={updates}
              set={setUpdates}
              min={0}
              max={10000}
              step={100}
              show={count.format(updates)}
            />
            <Dial
              label="Replies your team sends"
              value={replies}
              set={setReplies}
              min={0}
              max={20000}
              step={100}
              show={count.format(replies)}
            />
          </div>
          <div className={c.sum} aria-live="polite">
            <p className={c.small}>Meta charges, every month</p>
            <p className={`${c.big} ${s.big}`}>
              <Rolling value={Math.round(sum.total)} prefix={unit} format={count} />
            </p>
            <p className={c.what}>before tax, for one business number.</p>
            <dl className={c.rows}>
              <div>
                <dt>
                  Offers, at {unit}
                  {r.marketing}
                </dt>
                <dd>
                  {unit}
                  {money.format(sum.offers)}
                </dd>
              </div>
              <div>
                <dt>
                  Reminders, at {unit}
                  {r.utility}
                </dt>
                <dd>
                  {unit}
                  {money.format(sum.updates)}
                </dd>
              </div>
              <div>
                <dt>
                  Replies past {count.format(FREE)} free, at {unit}
                  {r.service}
                </dt>
                <dd>
                  {unit}
                  {money.format(sum.replies)}
                </dd>
              </div>
              <div>
                <dt>What LUME adds to a message</dt>
                <dd>{unit}0</dd>
              </div>
            </dl>
          </div>
        </Rise>
      </div>
    </section>
  );
}
