"use client";
import { useEffect } from "react";
import { lastTaps, owed, type Early } from "./early-taps";

const GIVE_UP_MS = 15_000;
/** React marks each element it has taken over; a tap played before that would be lost again. */
const listening = (el: HTMLElement) => Object.keys(el).some((k) => k.startsWith("__reactProps$"));

/**
 * A tap made before the page's code has arrived (a slow phone, a weak signal) would be lost: the demo form's first
 * answer, most of all. A few lines in the page's head remember those taps (early-taps.ts), and whatever is still
 * owed is pressed here once the code is ready. Links, the form's own Send and other controls the browser handles
 * itself are left alone.
 */
export function EarlyTaps() {
  useEffect(() => {
    const early = (window as { __lumeEarly?: Early }).__lumeEarly;
    if (!early) return;
    early.stop();
    const taps = lastTaps(early.taps.splice(0));
    const from = performance.now();
    let timer = 0;
    // One at a time: each answer builds on the one before it, so the page has to take it in first.
    const play = () => {
      const tap = taps[0];
      if (!tap) return;
      if (tap.el.isConnected && !listening(tap.el)) {
        if (performance.now() - from < GIVE_UP_MS) timer = window.setTimeout(play, 60);
        return;
      }
      taps.shift();
      if (owed(tap, from)) tap.el.click();
      timer = window.setTimeout(play, 0);
    };
    // After the page's own effects have run.
    timer = window.setTimeout(play, 0);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
