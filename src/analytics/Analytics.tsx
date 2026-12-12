"use client";
import { useEffect } from "react";
import { CookieCard } from "./CookieCard";

/**
 * Website analytics (spec 2026-12-12): the tracker loads once the browser is idle, off the page's critical path,
 * and the cookie choice shows a moment after the page settles.
 */
export function Analytics() {
  useEffect(() => {
    const go = () => void import("./start").then((m) => m.startAnalytics());
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 3000 });
    else window.setTimeout(go, 1200);
  }, []);
  return <CookieCard />;
}
