/** When the site's one pop-up may ask its question (SEO and leads, 2026-12-13). */
export const QUIET_MS = 14 * 86_400_000;
export const NUDGE_KEY = "lume-nudge";
/** Said by the form when someone starts it, and to the form when someone answers the pop-up. */
export const FORM_TOUCHED = "lume-form-touched";
export const DEMO_START = "lume-demo-start";

export type NudgeState = {
  now: number;
  openedAt: number;
  /** How far down the page they've been, 0 to 1. */
  depth: number;
  /** The pointer just left by the top of the window (computers only). */
  leaving: boolean;
  closedAt: number | null;
  formTouched: boolean;
  formInView: boolean;
  cookieCardOpen: boolean;
  /** A phone-sized window. */
  small: boolean;
};

export function shouldAsk(s: NudgeState): boolean {
  if (s.small || s.formTouched || s.formInView || s.cookieCardOpen) return false;
  if (s.closedAt !== null && s.now - s.closedAt < QUIET_MS) return false;
  const here = s.now - s.openedAt;
  return (s.leaving && here >= 15_000) || (here >= 45_000 && s.depth >= 0.35);
}
