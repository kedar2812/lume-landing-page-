// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { forward } from "./forward";

/** The website's own analytics route (spec 2026-12-12): what reaches the licence server. */
const ENV = { LICENCE_URL: "https://licence.test", ENQUIRY_TOKEN: "tok_test" };
const req = (h: Record<string, string> = {}) =>
  new Request("https://lumecrm.in/api/v", {
    method: "POST",
    headers: {
      "user-agent": "Mozilla/5.0 (iPhone)",
      "x-forwarded-for": "203.0.113.9, 10.0.0.1",
      "x-vercel-ip-country": "IN",
      "x-vercel-ip-country-region": "MH",
      "x-vercel-ip-city": "Navi%20Mumbai",
      ...h,
    },
    body: '{"session":{},"events":[]}',
  });

afterEach(() => vi.unstubAllGlobals());

describe("forward", () => {
  it("adds the place and the address, and sends the website's token", async () => {
    const f = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    const r = req();
    await forward(await r.text(), r.headers, ENV, f);
    const [url, init] = f.mock.calls[0]!;
    expect(url).toBe("https://licence.test/v1/web");
    const h = init.headers as Record<string, string>;
    expect(h.authorization).toBe("Bearer tok_test");
    expect(h["x-visitor-ip"]).toBe("203.0.113.9");
    expect(h["x-geo-country"]).toBe("IN");
    expect(h["x-geo-region"]).toBe("MH");
    expect(h["x-geo-city"]).toBe("Navi%20Mumbai");
    expect(h["user-agent"]).toBe("Mozilla/5.0 (iPhone)");
    expect(init.body).toBe('{"session":{},"events":[]}');
  });
  it("prefers WEB_TOKEN when the website has one", async () => {
    const f = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    await forward("{}", req().headers, { ...ENV, WEB_TOKEN: "web_tok" }, f);
    expect((f.mock.calls[0]![1].headers as Record<string, string>).authorization).toBe("Bearer web_tok");
  });
  it("sends nothing without a token or an address", async () => {
    const f = vi.fn();
    await forward("{}", req().headers, { LICENCE_URL: "https://licence.test" }, f);
    await forward("{}", req().headers, { ENQUIRY_TOKEN: "x" }, f);
    expect(f).not.toHaveBeenCalled();
  });
  it("never throws when the licence server is down", async () => {
    const f = vi.fn().mockRejectedValue(new Error("ECONNREFUSED"));
    await expect(forward("{}", req().headers, ENV, f)).resolves.toBeUndefined();
  });
  it("gives up on a slow licence server after 3 seconds", async () => {
    const f = vi.fn(
      (_u: string, init: RequestInit) =>
        new Promise((_, reject) =>
          init.signal!.addEventListener("abort", () => reject(new Error("aborted"))),
        ),
    );
    const t0 = Date.now();
    await forward("{}", req().headers, ENV, f as never);
    expect(Date.now() - t0).toBeLessThan(3_500);
  });
});

describe("POST /api/v", () => {
  it("answers 204 at once, whatever the licence server does", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    const { POST } = await import("./route");
    const r = await POST(req());
    expect(r.status).toBe(204);
  });
  it("refuses a body over 32 KB", async () => {
    const { POST } = await import("./route");
    const r = await POST(
      new Request("https://lumecrm.in/api/v", { method: "POST", body: "x".repeat(33 * 1024) }),
    );
    expect(r.status).toBe(413);
  });
});
