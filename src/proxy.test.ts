// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { looksLikeCrawler, logCrawl } from "./crawl";

/** Crawlers on the site (spec 2026-12-12): told to the licence server, people never. */
describe("looksLikeCrawler", () => {
  it("knows search and AI crawlers", () => {
    for (const ua of [
      "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)",
      "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
      "Mozilla/5.0 (compatible; PerplexityBot/1.0)",
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0",
      "Mozilla/5.0 (compatible; bingbot/2.0)",
    ])
      expect(looksLikeCrawler(ua), ua).toBe(true);
  });
  it("leaves people alone", () => {
    expect(looksLikeCrawler("Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) Safari/604.1")).toBe(
      false,
    );
    expect(looksLikeCrawler("")).toBe(false);
  });
});

describe("logCrawl", () => {
  it("posts the crawler and the page", async () => {
    const f = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    await logCrawl("GPTBot/1.2", "/faq", { LICENCE_URL: "https://licence.test", ENQUIRY_TOKEN: "t" }, f);
    expect(f).toHaveBeenCalledTimes(1);
    expect(f.mock.calls[0]![0]).toBe("https://licence.test/v1/web/crawl");
    expect(JSON.parse(f.mock.calls[0]![1].body)).toEqual({ ua: "GPTBot/1.2", path: "/faq" });
  });
  it("never throws", async () => {
    const f = vi.fn().mockRejectedValue(new Error("down"));
    await expect(
      logCrawl("GPTBot", "/", { LICENCE_URL: "https://l", ENQUIRY_TOKEN: "t" }, f),
    ).resolves.toBeUndefined();
  });
});
