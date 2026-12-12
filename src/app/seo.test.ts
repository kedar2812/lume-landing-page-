// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/font/google", () => ({
  Host_Grotesk: () => ({ variable: "font-display" }),
  Inter: () => ({ variable: "font-inter" }),
}));
import { NextRequest } from "next/server";
import { homeData, structuredData } from "@/lib/structured-data";
import { ALL } from "@/pages-content";
import { proxy } from "@/proxy";
import { metadata } from "./layout";
import { GET as llms } from "./llms.txt/route";
import robots from "./robots";
import sitemap from "./sitemap";

afterEach(() => vi.unstubAllEnvs());
const ev = { waitUntil: () => undefined } as never;

describe("search and sharing (website spec §8; SEO foundation 2026-12-12)", () => {
  it("says what LUME is, for whom, in the title and description", () => {
    expect(metadata.title).toMatchObject({
      default: "LUME — lead management for teams that sell on WhatsApp",
    });
    expect(String(metadata.description)).toMatch(/WhatsApp/);
    expect(metadata.openGraph?.siteName).toBe("LUME");
  });
  it("names one address for the homepage (canonical)", () => {
    expect(metadata.alternates?.canonical).toBe("/");
    expect(String(metadata.metadataBase)).toBe("https://lumecrm.in/");
  });
  it("lists the pages, and lets search engines and AI crawlers in, never into the API", () => {
    expect(sitemap().map((x) => x.url)).toEqual(
      expect.arrayContaining([
        "https://lumecrm.in/",
        "https://lumecrm.in/privacy",
        "https://lumecrm.in/terms",
      ]),
    );
    const r = robots();
    expect(r.sitemap).toBe("https://lumecrm.in/sitemap.xml");
    expect(r.rules).toEqual(
      expect.arrayContaining([expect.objectContaining({ userAgent: "*", allow: "/", disallow: ["/api/"] })]),
    );
  });
  it("lists every written page in the map and for AI assistants, and keeps questions on the page they belong to", async () => {
    const map = sitemap().map((x) => x.url);
    const text = await llms().text();
    for (const p of ALL) {
      expect(map).toContain(`https://lumecrm.in${p.path}`);
      expect(text).toContain(`https://lumecrm.in${p.path}`);
    }
    expect(structuredData().map((x) => x["@type"])).not.toContain("FAQPage");
  });
  it("keeps preview deployments out of search", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
  });
  it("sends www to the one address, keeping the page and its query (308)", () => {
    const r = proxy(new NextRequest("https://www.lumecrm.in/privacy?utm_source=x"), ev);
    expect(r.status).toBe(308);
    expect(r.headers.get("location")).toBe("https://lumecrm.in/privacy?utm_source=x");
    expect(proxy(new NextRequest("https://lumecrm.in/privacy"), ev).headers.get("location")).toBeNull();
  });
  it("describes LUME as an organisation and software, with its questions, and never a price", () => {
    const data = [...structuredData(), ...homeData()];
    const json = JSON.stringify(data);
    const types = data.map((x) => x["@type"]);
    expect(types).toEqual(
      expect.arrayContaining(["Organization", "WebSite", "SoftwareApplication", "FAQPage"]),
    );
    const app = data.find((x) => x["@type"] === "SoftwareApplication")!;
    expect(app.applicationCategory).toBe("BusinessApplication");
    expect(JSON.stringify(app.publisher)).toMatch(/Organization/);
    expect(json).not.toMatch(/"offers"|"price"|"priceCurrency"|₹/);
    const faq = data.find((x) => x["@type"] === "FAQPage")!;
    expect((faq.mainEntity as unknown[]).length).toBeGreaterThan(2);
  });
  it("has a sharing picture at the address the markup names (1200×630)", async () => {
    const og = await import("./opengraph-image");
    expect(og.size).toEqual({ width: 1200, height: 630 });
    expect(og.alt).toMatch(/LUME/);
    expect(og.contentType).toBe("image/png");
  });
  it("tells AI assistants what LUME is in plain text (llms.txt)", async () => {
    const r = llms();
    expect(r.headers.get("content-type")).toMatch(/text\/plain/);
    const text = await r.text();
    expect(text).toMatch(/^# LUME/);
    expect(text).toContain("https://lumecrm.in/");
    expect(text).not.toMatch(/₹|\$\d/);
  });
});
