import { describe, expect, it } from "vitest";
import { encode } from "uqr";
import { dense, qrSvg, waLinkFor, WORDS_MAX } from "./wa-link";

describe("a WhatsApp link from what someone types", () => {
  it("is WhatsApp's own format: the full number, digits only", () => {
    for (const typed of [
      "98765 43210",
      "098765-43210",
      "+91 98765 43210",
      "91 9876543210",
      "0091 98765 43210",
    ])
      expect(waLinkFor(typed, "91", ""), typed).toBe("https://wa.me/919876543210");
    expect(waLinkFor("050 123 4567", "971", "")).toBe("https://wa.me/971501234567");
  });
  it("carries the message, whatever is in it", () => {
    expect(waLinkFor("9876543210", "91", "Hi! Is the 50% offer on? #sale & more")).toBe(
      "https://wa.me/919876543210?text=Hi!%20Is%20the%2050%25%20offer%20on%3F%20%23sale%20%26%20more",
    );
    const hindi = waLinkFor("9876543210", "91", "नमस्ते\nफ़ीस कितनी है? 🙂")!;
    expect(new URL(hindi).searchParams.get("text")).toBe("नमस्ते\nफ़ीस कितनी है? 🙂");
  });
  it("leaves a blank message out of the link", () => {
    expect(waLinkFor("9876543210", "91", "   \n")).toBe("https://wa.me/919876543210");
  });
  it("is nothing until the number could be a real one", () => {
    for (const typed of ["", "98765", "call me", "98765432101234567"])
      expect(waLinkFor(typed, "91", "Hi"), typed).toBeNull();
  });
  it("says no to an Indian number with a digit missing or one too many, the commonest slip", () => {
    for (const typed of ["987654321", "98765432101", "+91 987654321"])
      expect(waLinkFor(typed, "91", ""), typed).toBeNull();
  });
  it("survives half an emoji, which a cut-off message can end in", () => {
    expect(() => waLinkFor("9876543210", "91", "Hi \ud83d")).not.toThrow();
  });
});

describe("the QR code", () => {
  it("is dark squares on white with the quiet edge scanners need, in any theme", () => {
    const { size } = encode("https://wa.me/919876543210", { ecc: "M", border: 4 });
    const svg = qrSvg("https://wa.me/919876543210")!;
    expect(svg).toContain(`viewBox="0 0 ${size} ${size}"`);
    expect(svg).toContain('fill="#fff"');
    expect(svg).toContain('fill="#000"');
    // The first dark square sits four in from the edge, never closer.
    expect(svg).toMatch(/d="M4 4h/);
  });
  it("holds the longest message the box takes, even in Hindi", () => {
    const link = waLinkFor("9876543210", "91", "क".repeat(WORDS_MAX))!;
    expect(qrSvg(link)).not.toBeNull();
  });
  it("is called dense when a phone would struggle with it across a counter", () => {
    expect(dense("https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20know%20your%20prices.")).toBe(
      false,
    );
    expect(dense("https://wa.me/919876543210?text=" + "a".repeat(400))).toBe(true);
  });
  it("is nothing, not a crash, for more than a QR code can hold", () => {
    expect(qrSvg("https://wa.me/919876543210?text=" + "a".repeat(5000))).toBeNull();
  });
});
