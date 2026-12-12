/**
 * Website analytics (spec 2026-12-12): the queue that carries one visit's events to /api/v, and from there to the
 * licence dashboard. Pure apart from what it's handed, so the rules (batching, numbering, consent) are tested.
 */

export type EventType =
  | "pageview"
  | "section"
  | "scroll"
  | "click"
  | "outbound"
  | "rage"
  | "form_step"
  | "form_field"
  | "form_submit"
  | "vital"
  | "engaged"
  | "error"
  | "consent"
  | "theme"
  | "faq"
  | "tour"
  | "popup";
type Data = Record<string, string | number | boolean | null>;
export type Fields = { path?: string; name?: string; value?: number; data?: Data };
export type Event = {
  seq: string;
  t: number;
  type: EventType;
  path?: string;
  name?: string;
  value?: number;
  data?: Data;
};
export type Context = {
  landing: string;
  referrer: string | null;
  utm: { source?: string; medium?: string; campaign?: string; term?: string; content?: string };
  clickId: "google" | "meta" | "microsoft" | "linkedin" | "other" | null;
  screen: string;
  viewport: string;
  language: string;
  tz: string;
  webdriver: boolean;
};
export type Batch = {
  session: Context & { id: string; visitor: string | null; consented: boolean };
  sentAt: number;
  events: Event[];
};
type Store = { get(k: string): string | null; set(k: string, v: string): void; remove(k: string): void };
export type TrackerDeps = {
  /** Sends a batch (true when handed over); beacon when the page is going away. */
  send: (body: string, beacon: boolean) => boolean;
  now: () => number;
  consent: () => "granted" | "denied" | null;
  session: Store;
  local: Store;
  uuid: () => string;
  /** This tab's own prefix for event numbers. */
  nonce: () => string;
  context: () => Context;
};

const MAX_EVENTS = 25;
const MAX_BYTES = 32 * 1024 - 512;
const IDLE_MS = 30 * 60_000;
const VISIT = "lume-visit";
const VISITOR = "lume-visitor";
const cut = (s: string | undefined, n: number) => (s === undefined ? undefined : [...s].slice(0, n).join(""));

export type Tracker = ReturnType<typeof createTracker>;
export function createTracker(d: TrackerDeps) {
  const ctx = d.context();
  const nonce = d.nonce();
  let n = 0;
  let queue: Event[] = [];
  let id = d.uuid();
  let visitor: string | null = null;
  const granted = () => d.consent() === "granted";

  /** With consent, the visit carries on across reloads for 30 minutes, and the browser is known again. */
  const adopt = () => {
    if (!granted()) return;
    try {
      visitor = d.local.get(VISITOR);
      if (!visitor) {
        visitor = d.uuid();
        d.local.set(VISITOR, visitor);
      }
      const kept = JSON.parse(d.session.get(VISIT) ?? "null") as { id?: string; last?: number } | null;
      if (kept?.id && typeof kept.last === "number" && d.now() - kept.last < IDLE_MS) id = kept.id;
    } catch {
      /* storage blocked: an anonymous visit */
    }
  };
  const touch = () => {
    if (!granted()) return;
    try {
      d.session.set(VISIT, JSON.stringify({ id, last: d.now() }));
    } catch {
      /* storage blocked */
    }
  };
  adopt();
  touch();

  const session = (): Batch["session"] => ({
    ...ctx,
    id,
    visitor: granted() ? visitor : null,
    consented: granted(),
  });

  function send(events: Event[], beacon: boolean): boolean {
    return d.send(JSON.stringify({ session: session(), sentAt: d.now(), events } satisfies Batch), beacon);
  }

  function flush(beacon: boolean): void {
    if (!queue.length) return;
    const all = queue;
    queue = [];
    // Batches that fit the server's 32 KB, in order; whatever didn't go is kept for the next try.
    let part: Event[] = [];
    let size = 600;
    const parts: Event[][] = [];
    for (const e of all) {
      const s = JSON.stringify(e).length + 1;
      if (part.length && (size + s > MAX_BYTES || part.length >= 60)) {
        parts.push(part);
        part = [];
        size = 600;
      }
      part.push(e);
      size += s;
    }
    if (part.length) parts.push(part);
    for (let i = 0; i < parts.length; i++) {
      if (!send(parts[i]!, beacon)) {
        queue = [...parts.slice(i).flat(), ...queue];
        return;
      }
    }
  }

  function emit(type: EventType, f: Fields = {}): void {
    n += 1;
    queue.push({
      seq: `${nonce}-${n}`,
      t: d.now(),
      type,
      ...(f.path !== undefined ? { path: cut(f.path, 300) } : {}),
      ...(f.name !== undefined ? { name: cut(f.name, 120) } : {}),
      ...(f.value !== undefined && Number.isFinite(f.value) ? { value: f.value } : {}),
      ...(f.data ? { data: f.data } : {}),
    });
    touch();
    if (queue.length >= MAX_EVENTS) flush(false);
  }

  return {
    get id() {
      return id;
    },
    get visitor() {
      return granted() ? visitor : null;
    },
    emit,
    flush,
    /** Consent given (or taken back) mid-visit: the same visit, now known (or not) to this browser. */
    consentChanged() {
      if (granted()) {
        const before = id;
        adopt();
        id = before;
        touch();
        return;
      }
      // Taken back: this browser is forgotten, and the visit carries on anonymously.
      visitor = null;
      d.local.remove(VISITOR);
      d.session.remove(VISIT);
    },
  };
}
