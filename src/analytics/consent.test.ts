import { beforeEach, describe, expect, it, vi } from "vitest";
import { CONSENT_EVENT, getConsent, setConsent } from "./consent";

/** The visitor's analytics choice (spec 2026-12-12): kept 12 months in this browser. */
beforeEach(() => localStorage.clear());

describe("consent", () => {
  it("is nothing until chosen", () => {
    expect(getConsent()).toBeNull();
  });
  it("keeps a choice, and says so on the page", () => {
    const heard = vi.fn();
    window.addEventListener(CONSENT_EVENT, heard);
    setConsent("granted", 1_000);
    expect(getConsent(2_000)).toBe("granted");
    expect(heard).toHaveBeenCalledTimes(1);
    setConsent("denied", 3_000);
    expect(getConsent(4_000)).toBe("denied");
    window.removeEventListener(CONSENT_EVENT, heard);
  });
  it("asks again after 12 months", () => {
    setConsent("granted", 0);
    expect(getConsent(364 * 86_400_000)).toBe("granted");
    expect(getConsent(366 * 86_400_000)).toBeNull();
  });
  it("ignores a stored value it doesn't recognise", () => {
    localStorage.setItem("lume-consent", "yes please");
    expect(getConsent()).toBeNull();
  });
});
