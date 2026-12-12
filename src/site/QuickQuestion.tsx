"use client";
import { useEffect, useRef, useState } from "react";
import { track } from "@/analytics/client";
import { getConsent } from "@/analytics/consent";
import { NEEDS } from "@/lib/enquiry-fields";
import { DEMO_START, FORM_TOUCHED, NUDGE_KEY, shouldAsk } from "./nudge";
import { useFormInView } from "./useInView";
import s from "./nudge.module.css";

const closedAt = (): number | null => {
  try {
    const n = Number(localStorage.getItem(NUDGE_KEY));
    return n > 0 ? n : null;
  } catch {
    return null;
  }
};
const remember = () => {
  try {
    localStorage.setItem(NUDGE_KEY, String(Date.now()));
  } catch {
    /* storage blocked: it may ask again on another visit */
  }
};

/**
 * The site's one pop-up: a small card in the corner that asks the demo form's first question. Tapping an answer is
 * the form's first step done, and takes you to its second. It never covers the page, never shows on a phone, and
 * once asked it stays away for two weeks (nudge.ts has the rules).
 */
export function QuickQuestion() {
  const [open, setOpen] = useState(false);
  const form = useFormInView();
  const inView = useRef(false);
  const done = useRef(false);
  useEffect(() => {
    inView.current = form;
    // Reaching the form by themselves: the card has nothing left to ask.
    if (!form) return;
    const f = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(f);
  }, [form]);

  useEffect(() => {
    const openedAt = Date.now();
    let touched = false;
    let depth = 0;
    const ask = (leaving: boolean) => {
      if (done.current) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      depth = Math.max(depth, h > 0 ? window.scrollY / h : 0);
      const ok = shouldAsk({
        now: Date.now(),
        openedAt,
        depth,
        leaving,
        closedAt: closedAt(),
        formTouched: touched,
        formInView: inView.current,
        small: window.matchMedia("(max-width: 820px), (max-height: 560px)").matches,
        cookieCardOpen:
          getConsent() === null && !!document.querySelector('[aria-label="Cookie choices"][role="region"]'),
      });
      if (!ok) return;
      done.current = true;
      // Asked is asked: ignoring it counts as an answer, so it never follows anyone from page to page.
      remember();
      setOpen(true);
      track("popup", { path: location.pathname, name: leaving ? "shown on leaving" : "shown" });
    };
    const out = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0 && window.matchMedia("(pointer: fine)").matches) ask(true);
    };
    // Someone who has begun the form has said more than the pop-up could ask.
    const start = () => {
      touched = true;
      remember();
    };
    const timer = window.setInterval(() => ask(false), 2000);
    document.addEventListener("mouseout", out);
    window.addEventListener(FORM_TOUCHED, start);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("mouseout", out);
      window.removeEventListener(FORM_TOUCHED, start);
    };
  }, []);

  const close = () => {
    remember();
    setOpen(false);
    track("popup", { path: location.pathname, name: "closed" });
  };
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  const answer = (need: string) => {
    remember();
    setOpen(false);
    track("popup", { path: location.pathname, name: "answered" });
    window.dispatchEvent(new CustomEvent(DEMO_START, { detail: need }));
  };
  if (!open) return null;
  return (
    <aside className={s.card} aria-label="A quick question">
      <button type="button" className={s.x} aria-label="Close" onClick={close}>
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <p className={s.ask}>What’s going wrong with your leads?</p>
      <p className={s.why}>Tap one and LUME will show you how it handles exactly that.</p>
      <div className={s.picks}>
        {NEEDS.slice(0, 4).map((n) => (
          <button key={n} type="button" onClick={() => answer(n)} data-track={`Pop-up: ${n}`}>
            {n}
          </button>
        ))}
      </div>
    </aside>
  );
}
