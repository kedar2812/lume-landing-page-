import { describe, expect, it } from "vitest";
import { readNumber } from "./phone";

describe("a WhatsApp number, read the way its country writes it", () => {
  it.each([
    ["98765 43210", "IN", "+919876543210"],
    ["098765-43210", "IN", "+919876543210"],
    ["080 4123 4567", "IN", "+918041234567"],
    // A real Indian number that happens to begin with 91.
    ["91987 65432", "IN", "+919198765432"],
    ["050 123 4567", "AE", "+971501234567"],
    ["(0)50 123 4567", "AE", "+971501234567"],
    ["0151 12345678", "DE", "+4915112345678"],
  ])("%s, with %s chosen, is %s", (typed, iso, full) => expect(readNumber(typed, iso)).toBe(full));

  it.each([
    ["919876543210", "IN", "+919876543210"],
    ["0091 98765 43210", "IN", "+919876543210"],
    ["974 5012 3456", "QA", "+97450123456"],
    ["65 9123 4567", "SG", "+6591234567"],
    ["968 9212 3456", "OM", "+96892123456"],
    ["965 500 12345", "KW", "+96550012345"],
    ["852 9123 4567", "HK", "+85291234567"],
    ["4915112345678", "DE", "+4915112345678"],
    ["+44 (0)7400 123456", "GB", "+447400123456"],
    ["+971 50 123 4567", "IN", "+971501234567"],
  ])("a code typed as well as chosen is never put in twice: %s in %s", (typed, iso, full) =>
    expect(readNumber(typed, iso)).toBe(full),
  );

  it.each([
    ["987654321", "IN"],
    ["98765432101", "IN"],
    ["50 123 456", "AE"],
    // A Qatar number with India still chosen: asked about, not sent to a stranger.
    ["97450123456", "IN"],
    ["98765 43210 / 98765 43211", "IN"],
    ["call me", "IN"],
    ["", "IN"],
    ["9876543210", "nowhere"],
  ])("%s in %s isn't a number anyone could be reached on", (typed, iso) =>
    expect(readNumber(typed, iso)).toBeNull(),
  );
});
