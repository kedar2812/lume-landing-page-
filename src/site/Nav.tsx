"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/theme/ThemeProvider";
import { WithAi } from "./AiName";
import s from "./nav.module.css";

const LINKS = [
  ["/lume-ai", "LUME AI"],
  ["/whatsapp-lead-management", "WhatsApp"],
  ["/for", "Use cases"],
  ["/compare", "Compare"],
  ["/guides", "Guides"],
] as const;

/**
 * The bar that stays with you on every page: where things are, the theme, and the one thing to do next. On a phone
 * the links fold into a menu that opens under the bar.
 */
export function Nav() {
  const { resolved, set } = useTheme();
  const path = usePathname();
  const next = resolved === "dark" ? "light" : "dark";
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const away = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", away);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", away);
    };
  }, [open]);

  const here = (href: string) => (path === href || path?.startsWith(`${href}/`) ? "page" : undefined);
  return (
    <header className={s.nav} ref={bar} data-open={open ? "" : undefined}>
      <Link href="/" className={s.brand} aria-label="LUME, home">
        <Image src="/lume-mark.png" alt="" width={24} height={26} priority />
        LUME
      </Link>
      <nav aria-label="LUME" className={s.links} id="site-menu">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} aria-current={here(href)} onClick={() => setOpen(false)}>
            <WithAi text={label} />
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className={s.theme}
        aria-label={`Switch to the ${next} theme`}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          set(next, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
        }}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 3.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor" />
        </svg>
      </button>
      <a href="#demo" className={s.cta} data-track="Nav: Book a demo" onClick={() => setOpen(false)}>
        Book a demo
      </a>
      <button
        type="button"
        ref={button}
        className={s.menu}
        aria-label={open ? "Close the menu" : "Open the menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
        </svg>
      </button>
    </header>
  );
}
