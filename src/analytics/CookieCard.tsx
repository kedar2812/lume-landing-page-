"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getConsent, setConsent, type Consent as Choice } from "./consent";
import s from "./consent.module.css";

/** Opened again from the footer's "Cookie choices". */
export const CONSENT_OPEN = "lume-consent-open";

/**
 * The analytics choice (spec 2026-12-12; India's DPDP Act): a small card that never covers the page, asked once
 * and kept for 12 months. It says what happens either way, plainly.
 */
export function CookieCard() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const t = getConsent() ? undefined : window.setTimeout(() => setOpen(true), 1400);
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
  if (!open) return null;
  const choose = (c: Choice) => {
    setConsent(c);
    setLeaving(true);
    window.setTimeout(() => setOpen(false), 260);
  };
  return (
    <section
      className={s.card}
      data-leaving={leaving ? "" : undefined}
      aria-label="Cookie choices"
      role="region"
    >
      <p className={s.title}>Cookie choices</p>
      <p className={s.text}>
        LUME counts visits anonymously to make this site better: pages read, clicks, how fast it loads. Allow,
        and LUME also remembers this browser between visits. No ads, nothing shared.{" "}
        <Link href="/privacy#website-analytics">How it works</Link>
      </p>
      <div className={s.actions}>
        <button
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
