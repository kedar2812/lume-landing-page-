// @vitest-environment node
import { describe, expect, it } from "vitest";
import { ALL, byPath, HUBS, industries, linksIn, versus, wordsOf } from "./index";

/** The written pages: each one findable, honest, and joined to the rest. */
const paths = new Set(["/", "/privacy", "/terms", ...HUBS.map((h) => h.path), ...ALL.map((p) => p.path)]);

describe("every written page", () => {
  it("has its own address, title, description and heading", () => {
    for (const key of ["path", "title", "description", "h1"] as const) {
      const all = [...HUBS, ...ALL].map((p) => p[key].toLowerCase());
      expect(new Set(all).size, key).toBe(all.length);
    }
  });

  it.each([...HUBS, ...ALL].map((p) => [p.path, p] as const))("%s fits a search result", (_, p) => {
    expect(p.path).toMatch(/^\/[a-z0-9-]+(\/[a-z0-9-]+)?$/);
    expect(`${p.title} · LUME`.length).toBeLessThanOrEqual(65);
    expect(p.title.length).toBeGreaterThanOrEqual(20);
    expect(p.description.length).toBeGreaterThanOrEqual(110);
    expect(p.description.length).toBeLessThanOrEqual(165);
  });

  it.each(ALL.map((p) => [p.path, p] as const))("%s links only to pages that exist, and to some", (_, p) => {
    const links = linksIn(p).filter((l) => l.startsWith("/"));
    for (const l of links) expect(paths.has(l.split("#")[0]! || "/"), `${p.path} → ${l}`).toBe(true);
    expect(p.related.length).toBeGreaterThanOrEqual(2);
    expect(p.related).not.toContain(p.path);
  });

  it("is linked to by at least one other page (none are orphans)", () => {
    const linked = new Set(ALL.flatMap((p) => linksIn(p).map((l) => l.split("#")[0])));
    for (const p of ALL) expect(linked.has(p.path), p.path).toBe(true);
  });

  it.each(ALL.map((p) => [p.path, p] as const))("%s keeps LUME's copy rules", (_, p) => {
    const words = wordsOf(p);
    // No em dashes as punctuation, no faceless "we", no hype, no promise about a named person calling.
    expect(words).not.toMatch(/—/);
    expect(words).not.toMatch(/\b(we|we're|we'll|our team will|founder)\b/i);
    expect(words).not.toMatch(
      /\b(revolutionary|seamless|game-?changer|cutting-edge|supercharge|unlock|leverage|effortless)/i,
    );
    // Never claimed: speed LUME can't promise, broadcasts, reading Instagram DMs, results nobody measured.
    expect(words).not.toMatch(/\bLUME (reads|answers|replies to) (your )?Instagram DMs/i);
    expect(words).not.toMatch(/\b(guaranteed|10x|100% )/i);
    // LUME AI works on leads it's been handed; it doesn't pick up strangers' first messages by itself.
    expect(words).not.toMatch(
      /takes? the first (repl|message|question)|answers at 10 pm|reply that doesn't wait/i,
    );
    expect(words).not.toMatch(/every open lead has a next|is never answered by LUME AI/i);
  });

  it.each(ALL.map((p) => [p.path, p] as const))(
    "%s says what people search for, without stuffing",
    (_, p) => {
      const flat = (s: string) =>
        s
          .toLowerCase()
          .replace(/\*\*|\]\([^)]*\)|\[/g, "")
          .replace(/[^a-z0-9]+/g, " ")
          .trim();
      const key = flat(p.keyword);
      const times = (s: string) => ` ${flat(s)} `.split(` ${key} `).length - 1;
      // In the result's title and in the page's own heading: a slogan alone tells a searcher nothing.
      for (const w of key.split(" ")) expect(flat(p.title).split(" "), `title: ${w}`).toContain(w);
      expect(times(`${p.topic ?? ""} ${p.h1}`), "heading").toBe(1);
      // And in what the page says, as often as a person would: at least once, never for the count.
      const body = flat(wordsOf(p));
      const said = ` ${body} `.split(` ${key} `).length - 1;
      expect(said, "said").toBeGreaterThanOrEqual(3);
      expect((said * key.split(" ").length) / body.split(" ").length, "share of the words").toBeLessThan(
        0.035,
      );
    },
  );

  it("goes after a different search on every page", () => {
    const all = ALL.map((p) => p.keyword.toLowerCase());
    expect(new Set(all).size).toBe(all.length);
  });

  it.each(ALL.map((p) => [p.path, p] as const))("%s has questions answered in full", (_, p) => {
    expect(p.faq.length).toBeGreaterThanOrEqual(3);
    for (const [q, a] of p.faq) {
      expect(q.endsWith("?"), q).toBe(true);
      expect(a.length, q).toBeGreaterThan(60);
    }
  });

  it("carries enough to be worth a visit", () => {
    for (const p of ALL) expect(wordsOf(p).split(/\s+/).length, p.path).toBeGreaterThan(450);
  });
});

describe("use cases", () => {
  it("tell one example conversation each, from the first message to a person or a booking", () => {
    for (const i of industries) {
      expect(i.story.beats[0]!.from, i.path).toBe("lead");
      expect(i.story.beats.length, i.path).toBeGreaterThanOrEqual(5);
      expect(i.story.states[0]!.from).toBe(0);
      expect(i.today).toHaveLength(4);
      expect(i.notFit.length, i.path).toBeGreaterThanOrEqual(2);
    }
  });
  it("never show LUME AI answering before a person has handed it the lead", () => {
    // The product's own rule: a person picks the leads and the goal; someone new waits until they're added.
    for (const i of industries) {
      const ai = i.story.beats.findIndex((b) => b.from === "ai");
      if (ai < 0) continue;
      const before = i.story.beats.slice(0, ai);
      expect(
        before.some((b) => b.from === "note" && /to LUME AI/.test(b.text)),
        i.path,
      ).toBe(true);
    }
  });
  it("only have LUME AI write freely to someone who wrote on WhatsApp", () => {
    // Someone who filled in a form gets an approved template first (WhatsApp's rule, and LUME's).
    for (const i of industries)
      if (i.story.beats.some((b) => b.from === "ai"))
        expect(i.story.from, i.path).not.toMatch(/form|portal|sheet/i);
  });
  it("never have LUME AI repeat a price or a date only a person could give", () => {
    for (const i of industries)
      for (const b of i.story.beats)
        if (b.from === "ai") expect(b.text, i.path).not.toMatch(/18 lakh|the 22nd/);
  });
  it("use a different example name everywhere", () => {
    const names = industries.flatMap((i) => [i.story.lead, ...i.today.map((t) => t.who)]);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("comparisons", () => {
  it("say where the other product is better, with a source and the day it was read", () => {
    for (const v of versus) {
      expect(v.theyWin.length, v.path).toBeGreaterThanOrEqual(2);
      expect(v.sources.length, v.path).toBeGreaterThanOrEqual(1);
      expect(v.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const s of v.sources) expect(s.url).toMatch(/^https:\/\//);
    }
  });
});

describe("the registry", () => {
  it("finds a page by its path", () => {
    expect(byPath("/for/clinics")?.kind).toBe("industry");
    expect(byPath("/nope")).toBeUndefined();
  });
});
