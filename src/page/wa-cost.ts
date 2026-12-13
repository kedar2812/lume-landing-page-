/**
 * Meta's charge for a month of WhatsApp Business Platform messages, from its rupee and dirham rate cards effective
 * 1 October 2026 (read 13 December 2026; the cards published for 1 January 2027 keep these rates). Before tax, and
 * without anything a tool adds. Meta changes rates only on the first day of a quarter: check these then.
 */
export const RATES = {
  IN: { name: "India", money: "₹", locale: "en-IN", marketing: 0.8631, utility: 0.115, service: 0.115 },
  AE: { name: "the UAE", money: "AED", locale: "en-AE", marketing: 0.2115, utility: 0.0576, service: 0.0576 },
} as const;
export type Place = keyof typeof RATES;
/** Service messages each business number sends free every month. */
export const FREE = 1000;

const count = (n: number) => (Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0);

export function waCost(place: Place, m: { offers: number; updates: number; replies: number }) {
  const r = RATES[place];
  const replied = count(m.replies);
  const offers = count(m.offers) * r.marketing;
  const updates = count(m.updates) * r.utility;
  const replies = Math.max(0, replied - FREE) * r.service;
  return { offers, updates, replies, free: Math.min(replied, FREE), total: offers + updates + replies };
}
