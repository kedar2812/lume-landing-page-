"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useFormInView } from "./useInView";
import { waLink } from "./whatsapp-link";
import s from "./mobilebar.module.css";

/**
 * On phones, the two ways to get in touch, within reach of a thumb: there once the first screen has gone by, away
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
    <div className={s.bar} data-on={on ? "" : undefined} inert={!on}>
      <a href={waLink(message)} className={s.wa} data-track="Phone bar: WhatsApp">
        <Image src="/brand/whatsapp-glyph-green.svg" alt="" width={20} height={20} />
        WhatsApp
      </a>
      <a href="#demo" className={s.demo} data-track="Phone bar: Book a demo">
        Book a demo
      </a>
    </div>
  );
}
