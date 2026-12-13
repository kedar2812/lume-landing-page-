"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getConsent, setConsent, type Consent as Choice } from "./consent";
import s from "./consent.module.css";

/** Opened again from the footer's "Cookie choices". */
export const CONSENT_OPEN = "lume-consent-open";
const OUT_MS = 460;

/**
 * The analytics choice (spec 2026-12-12; India's DPDP Act), asked once and kept for 12 months. The page waits,
 * blurred, behind a glass card until the visitor chooses (owner, 2026-12-13); both answers weigh the same, and the
 * card says what happens either way.
 */
export function CookieCard() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const scrim = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const t = getConsent() ? undefined : window.setTimeout(() => setOpen(true), 900);
    const again = () => {
      setLeaving(false);
      setOpen(true);
    };
    window.addEventListener(CONSENT_OPEN, again);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(CONSENT_OPEN, again);
    };
  }, []);
  // While it's open the page underneath can't be scrolled, tapped or tabbed into.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const behind = [...document.body.children].filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement && el !== scrim.current && !el.contains(scrim.current),
    );
    behind.forEach((el) => el.setAttribute("inert", ""));
    root.setAttribute("data-held", "");
    const f = requestAnimationFrame(() => first.current?.focus({ preventScroll: true }));
    return () => {
      cancelAnimationFrame(f);
      behind.forEach((el) => el.removeAttribute("inert"));
      root.removeAttribute("data-held");
    };
  }, [open]);
  if (!open) return null;
  const choose = (c: Choice) => {
    setConsent(c);
    setLeaving(true);
    window.setTimeout(() => setOpen(false), OUT_MS);
  };
  return (
    <div ref={scrim} className={s.scrim} data-leaving={leaving ? "" : undefined} data-lenis-prevent>
      <section className={s.card} role="dialog" aria-modal="true" aria-labelledby="cookie-h">
        <div className={s.head}>
          <Image src="/lume-mark.png" alt="" width={26} height={28} />
          <h2 id="cookie-h" className={s.title}>
            Cookie choices
          </h2>
        </div>
        <p className={s.text}>
          LUME counts visits anonymously to make this site better: pages read, clicks, how fast it loads.
          Allow, and LUME also remembers this browser between visits. No ads, nothing shared.{" "}
          <Link href="/privacy#website-analytics">How it works</Link>
        </p>
        <div className={s.actions}>
          <button
            ref={first}
            type="button"
            className={s.quiet}
            onClick={() => choose("denied")}
            data-track="Cookies: essential only"
          >
            Essential only
          </button>
          <button
            type="button"
            className={s.allow}
            onClick={() => choose("granted")}
            data-track="Cookies: allow"
          >
            Allow
          </button>
        </div>
      </section>
    </div>
  );
}

/** The footer's way back to the choice. */
export function CookieChoices({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN))}>
      Cookie choices
    </button>
  );
}
