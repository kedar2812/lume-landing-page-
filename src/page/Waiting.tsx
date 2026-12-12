"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import s from "./page.module.css";

/** The first message on a use-case page, with the time it's been waiting counting up while you read. */
export function Waiting({ text }: { text: string }) {
  const [mins, setMins] = useState(47);
  useEffect(() => {
    const t = window.setInterval(() => setMins((m) => m + 1), 4000);
    return () => window.clearInterval(t);
  }, []);
  const said = mins < 60 ? `${mins} min` : `${Math.floor(mins / 60)} h ${mins % 60} min`;
  return (
    <div className={s.waiting} aria-hidden="true">
      <div className={s.bubble}>
        {text}
        <small>
          <Image src="/brand/whatsapp-glyph-green.svg" alt="" width={14} height={14} /> WhatsApp
        </small>
      </div>
      <span className={s.clock}>
        <i />
        No reply for {said}
      </span>
    </div>
  );
}
