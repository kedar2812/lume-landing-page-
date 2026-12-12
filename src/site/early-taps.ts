/**
 * Runs in the page's head, before anything else: remembers taps on buttons until EarlyTaps can see to them. Each is
 * kept with what its button was showing at that moment (ticked, open, or nothing to show), and whether React had
 * started listening: between that and being ready it answers some taps and drops others.
 */
export const earlyTapsScript = `(function(){var t=[];function on(e){var b=e.target&&e.target.closest&&e.target.closest("button[type=button]");if(!b||b.disabled)return;t.push({el:b,at:performance.now(),was:b.getAttribute("aria-checked")||b.getAttribute("aria-expanded"),heard:Object.keys(document).some(function(k){return k.indexOf("_reactListening")===0})})}document.addEventListener("click",on,true);window.__lumeEarly={taps:t,stop:function(){document.removeEventListener("click",on,true)}}})()`;

export type Tap = { el: HTMLElement; at: number; was: string | null; heard: boolean };
export type Early = { taps: Tap[]; stop: () => void };

/** An old tap on a menu shouldn't open it out of nowhere; an answer on the form is an answer whenever it was given. */
export const FRESH_MS = 6_000;

/** The last tap on each button, in order: someone who saw nothing happen and tapped again meant the same thing. */
export const lastTaps = (taps: Tap[]): Tap[] =>
  taps.filter((t, i) => !taps.some((u, j) => j > i && u.el === t.el));

/**
 * Whether a tap still has to be pressed. A button that shows its state should now show the opposite of what it
 * showed when tapped; if it does, the tap was answered. One with nothing to show is pressed only if React can't
 * have heard it.
 */
export function owed(t: Tap, now: number): boolean {
  if (!t.el.isConnected) return false;
  const answer = /^(checkbox|radio)$/.test(t.el.getAttribute("role") ?? "");
  if (!answer && now - t.at >= FRESH_MS) return false;
  if (t.was === null) return !t.heard;
  return (t.el.getAttribute("aria-checked") ?? t.el.getAttribute("aria-expanded")) === t.was;
}
