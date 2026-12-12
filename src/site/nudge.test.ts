import { describe, expect, it } from "vitest";
import { QUIET_MS, shouldAsk, type NudgeState } from "./nudge";

/** The one pop-up: once, late, small, and never in the way of someone who's already answering. */
const calm: NudgeState = {
  now: 1_000_000_000,
  openedAt: 1_000_000_000 - 60_000,
  depth: 0.6,
  leaving: false,
  closedAt: null,
  formTouched: false,
  formInView: false,
  cookieCardOpen: false,
  small: false,
};

describe("shouldAsk", () => {
  it("asks someone who has read past a third of the page for 45 seconds", () => {
    expect(shouldAsk(calm)).toBe(true);
    expect(shouldAsk({ ...calm, depth: 0.36 })).toBe(true);
    expect(shouldAsk({ ...calm, depth: 0.3 })).toBe(false);
    expect(shouldAsk({ ...calm, openedAt: calm.now - 30_000 })).toBe(false);
  });
  it("asks someone on their way out, after 15 seconds", () => {
    expect(shouldAsk({ ...calm, depth: 0.1, leaving: true, openedAt: calm.now - 16_000 })).toBe(true);
    expect(shouldAsk({ ...calm, depth: 0.1, leaving: true, openedAt: calm.now - 8_000 })).toBe(false);
  });
  it("leaves alone anyone who closed it in the last two weeks", () => {
    expect(shouldAsk({ ...calm, closedAt: calm.now - QUIET_MS + 1 })).toBe(false);
    expect(shouldAsk({ ...calm, closedAt: calm.now - QUIET_MS - 1 })).toBe(true);
  });
  it("never shows on a phone, where it would cover the page and the bar already does its job", () => {
    expect(shouldAsk({ ...calm, small: true })).toBe(false);
  });
  it("never interrupts the form, or sits on the cookie card", () => {
    expect(shouldAsk({ ...calm, formTouched: true })).toBe(false);
    expect(shouldAsk({ ...calm, formInView: true })).toBe(false);
    expect(shouldAsk({ ...calm, cookieCardOpen: true })).toBe(false);
  });
});
