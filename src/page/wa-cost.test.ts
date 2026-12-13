import { describe, expect, it } from "vitest";
import { RATES, waCost } from "./wa-cost";

/** Meta's charge for a month, checked against the sums on the pricing guide. */
describe("what Meta charges for a month of WhatsApp messages", () => {
  it("counts the guide's three examples the same way", () => {
    expect(waCost("IN", { offers: 0, updates: 300, replies: 900 }).total).toBeCloseTo(34.5, 2);
    expect(waCost("IN", { offers: 1000, updates: 0, replies: 3000 }).total).toBeCloseTo(1093.1, 2);
    expect(waCost("IN", { offers: 10000, updates: 0, replies: 0 }).total).toBeCloseTo(8631, 2);
  });
  it("gives the first 1,000 replies free, and charges from the next one", () => {
    expect(waCost("IN", { offers: 0, updates: 0, replies: 1000 })).toMatchObject({ total: 0, free: 1000 });
    expect(waCost("IN", { offers: 0, updates: 0, replies: 1001 }).replies).toBeCloseTo(0.115, 4);
    expect(waCost("IN", { offers: 0, updates: 0, replies: 400 }).free).toBe(400);
  });
  it("uses the customer's country and its own money", () => {
    const r = waCost("AE", { offers: 1000, updates: 100, replies: 1100 });
    expect(r.offers).toBeCloseTo(211.5, 2);
    expect(r.updates).toBeCloseTo(5.76, 2);
    expect(r.replies).toBeCloseTo(5.76, 2);
    expect(RATES.AE.money).toBe("AED");
  });
  it("never goes below nothing, whatever it's given", () => {
    expect(waCost("IN", { offers: -5, updates: Number.NaN, replies: -1 }).total).toBe(0);
  });
});
