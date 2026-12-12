import type { EventType, Fields, Tracker } from "./track";

/**
 * The page's handle on website analytics (spec 2026-12-12). Tiny and loaded with the page; the tracker itself
 * arrives a moment later (start.ts, when the browser is idle), and anything said before then is kept for it.
 */
let tracker: Tracker | null = null;
const pending: [EventType, Fields][] = [];

export function track(type: EventType, fields: Fields = {}): void {
  if (tracker) tracker.emit(type, fields);
  else if (pending.length < 50) pending.push([type, fields]);
}

/** This visit's id, sent with an enquiry so the dashboard can say how the person found LUME. */
export const visitId = (): string | null => tracker?.id ?? null;

export function attach(t: Tracker): void {
  tracker = t;
  for (const [type, f] of pending.splice(0)) t.emit(type, f);
}
