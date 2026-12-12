/**
 * What the form offers and how it reads a number and an email: plain code, so the visitor's browser never has to
 * load the validation library the server uses (it was most of the page's script).
 */

/**
 * A WhatsApp number as people type it, as +<country><number>, with `dial` the chosen country's calling code: a
 * number typed with + (or 00) keeps its own code; otherwise the national trunk 0 goes and the code goes in front
 * (98123 45678 in India → +919812345678; 07700 900123 in the UK → +447700900123). A number already starting with
 * the code (91 98123 45678) isn't given it twice. Null when it can't be a number.
 */
export function normaliseWhatsapp(raw: string, dial = "91"): string | null {
  const t = raw.trim();
  let digits = t.replace(/\D/g, "");
  if (!digits) return null;
  if (t.startsWith("+")) {
    /* already international */
  } else if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith(dial) && digits.length >= dial.length + 9) {
    /* the code typed without the + */
  } else digits = dial + digits.replace(/^0/, "");
  return /^[1-9][0-9]{7,14}$/.test(digits) ? `+${digits}` : null;
}

export const TEAM_SIZES = [
  { id: "1", label: "Just me" },
  { id: "2-5", label: "2–5" },
  { id: "6-20", label: "6–20" },
  { id: "21+", label: "21+" },
] as const;
export type TeamSize = (typeof TEAM_SIZES)[number]["id"];

/** What's going wrong with their leads today (the form's first question; any that fit). */
export const NEEDS = [
  "Replies go out late",
  "Follow-ups get forgotten",
  "Leads are scattered across apps",
  "I can’t see what my team is doing",
  "Just seeing what LUME does",
] as const;
/** New leads a month (the form's second question; one). */
export const VOLUMES = [
  { id: "<50", label: "Under 50" },
  { id: "50-200", label: "50 to 200" },
  { id: "200-1000", label: "200 to 1,000" },
  { id: "1000+", label: "Over 1,000" },
] as const;
export type Volume = (typeof VOLUMES)[number]["id"];
export const volumeWords = (v: string) => VOLUMES.find((x) => x.id === v)?.label ?? v;

/** The server's own rule for an email (zod's), as one pattern: a test holds the two together. */
const EMAIL =
  /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
export const emailOk = (s: string): boolean => s.length <= 254 && EMAIL.test(s);
