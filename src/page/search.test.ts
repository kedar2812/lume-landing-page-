// @vitest-environment node
import { describe, expect, it } from "vitest";
import { ALL, byPath } from "@/pages-content";
import { jsonLd, pageMeta } from "./search";

/** What each written page tells search engines and AI assistants. */
describe("pageMeta", () => {
  it("gives a page its own title, address and sharing picture", () => {
    const m = pageMeta(byPath("/for/clinics")!);
    expect(m.title).toBe("CRM for clinics: patient enquiries on WhatsApp");
    expect(m.alternates?.canonical).toBe("/for/clinics");
    expect(JSON.stringify(m.openGraph)).toContain("/og/for/clinics");
    expect(m.openGraph).toMatchObject({ url: "https://lumecrm.in/for/clinics" });
  });
});

describe("jsonLd", () => {
  it("gives every page its trail and its questions", () => {
    for (const p of ALL) {
      const d = jsonLd(p);
      const types = d.map((x) => x["@type"]);
      expect(types, p.path).toContain("BreadcrumbList");
      expect(types, p.path).toContain("FAQPage");
      // Markup never carries the page's own link marks, a LUME price, or a rating nobody gave.
      const json = JSON.stringify(d);
      expect(json, p.path).not.toMatch(/\]\(|\*\*|aggregateRating|"offers"/);
    }
  });
  it("dates a guide, with LUME as its publisher", () => {
    const a = jsonLd(byPath("/guides/how-to-manage-whatsapp-leads")!).find((x) => x["@type"] === "Article")!;
    expect(a).toMatchObject({ datePublished: "2026-12-13", headline: expect.any(String) });
    expect(JSON.stringify(a.publisher)).toContain("#organization");
  });
  it("leads a trail from home through its list to the page", () => {
    const t = jsonLd(byPath("/compare/wati-alternative")!).find((x) => x["@type"] === "BreadcrumbList")!;
    expect((t.itemListElement as { item: string }[]).map((i) => i.item)).toEqual([
      "https://lumecrm.in/",
      "https://lumecrm.in/compare",
      "https://lumecrm.in/compare/wati-alternative",
    ]);
  });
});
