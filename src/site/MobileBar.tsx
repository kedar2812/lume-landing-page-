"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useFormInView } from "./useInView";
import { waLink } from "./whatsapp-link";
import s from "./mobilebar.module.css";

/**
 * WhatsApp in the corner of every page; on phones, the two ways to get in touch, within reach of a thumb: there once the first screen has gone by, away
 * again while the form itself is on screen.
 */
export function MobileBar({ message }: { message: string }) {
  const [past, setPast] = useState(false);
  const form = useFormInView();
  useEffect(() => {
    const look = () => setPast(window.scrollY > window.innerHeight * 0.7);
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, []);
  const on = past && !form;
  return (
    <>
      {/* WhatsApp, in the corner of every page. On a phone it steps aside while the bar (which has it) is up. */}
      <a
        href={waLink(message)}
        className={s.fab}
        data-bar={on ? "" : undefined}
        aria-label="Chat with LUME on WhatsApp"
        data-track="Corner: WhatsApp"
      >
        <span className={s.glyph}>
          <Image src="/brand/whatsapp-glyph-green.svg" alt="" width={28} height={28} />
        </span>
        <span className={s.say} aria-hidden="true">
          Chat with LUME
        </span>
      </a>
      <div className={s.bar} data-on={on ? "" : undefined} inert={!on}>
        <a href={waLink(message)} className={s.wa} data-track="Phone bar: WhatsApp">
          <Image src="/brand/whatsapp-glyph-green.svg" alt="" width={20} height={20} />
          WhatsApp
        </a>
        <a href="#demo" className={s.demo} data-track="Phone bar: Book a demo">
          Book a demo
        </a>
      </div>
    </>
  );
}
