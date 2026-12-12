/**
 * The visitor's analytics choice (spec 2026-12-12), kept in this browser for 12 months. Before a choice, and with
 * "Essential only", LUME still counts the visit anonymously; "Allow" lets it know this browser again.
 */
export type Consent = "granted" | "denied";
const KEY = "lume-consent";
const YEAR_MS = 365 * 86_400_000;
export const CONSENT_EVENT = "lume-consent";

export function getConsent(now = Date.now()): Consent | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null") as { c?: unknown; at?: unknown } | null;
    if (!v || (v.c !== "granted" && v.c !== "denied") || typeof v.at !== "number") return null;
    return now - v.at > YEAR_MS ? null : v.c;
  } catch {
    return null;
  }
}

export function setConsent(c: Consent, now = Date.now()): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ c, at: now }));
  } catch {
    /* storage blocked: the choice holds for this page */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: c }));
}
