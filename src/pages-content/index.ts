import { guides } from "./guides";
import { industries } from "./industries";
import { products } from "./products";
import type { Article, Page } from "./types";
import { versus } from "./versus";

export { guides, industries, products, versus };
export type * from "./types";

/** Every string a page shows, in reading order. */
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object")
    for (const [k, x] of Object.entries(v)) {
      // Addresses and settings aren't words on the page.
      if (
        [
          "path",
          "related",
          "sources",
          "kind",
          "shot",
          "file",
          "id",
          "updated",
          "published",
          "checked",
          "from",
          "tone",
          "initials",
          "keyword",
        ].includes(k)
      )
        continue;
      strings(x, out);
    }
  return out;
}
export const wordsOf = (p: Page): string => strings(p).join(" ");

/** Every link a page carries: inside its text, and its "read next". */
export function linksIn(p: Page): string[] {
  const inText = strings(p).flatMap((s) => [...s.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]!));
  return [...inText, ...p.related];
}

/** The pages that list others. */
export const HUBS = [
  {
    path: "/for",
    name: "Use cases",
    title: "CRM by industry: clinics, coaching, property",
    h1: "Pick your kind of business.",
    description:
      "How clinics, coaching institutes, estate agents, studios and agencies use LUME to answer every WhatsApp and Instagram enquiry and follow it up on time.",
  },
  {
    path: "/compare",
    name: "Compare",
    title: "WhatsApp CRM and lead tools compared, fairly",
    h1: "LUME next to the others, honestly.",
    description:
      "LUME beside Privyr, TeleCRM, WATI, AiSensy, Interakt, Gallabox and DoubleTick: what each is for, when the other is the better choice, with sources.",
  },
  {
    path: "/guides",
    name: "Guides",
    title: "Guides to WhatsApp leads and follow-up",
    h1: "Answer more leads, whatever tool you use.",
    description:
      "Plain guides for small sales teams: managing WhatsApp leads, sharing one number, follow-up messages to copy, reply speed, and keeping lead data safe.",
  },
] as const;

const minutes = (a: Article): Article => ({
  ...a,
  minutes: Math.max(2, Math.round(wordsOf(a).split(/\s+/).length / 220)),
});

export const ALL: Page[] = [...products.map(minutes), ...industries, ...versus, ...guides.map(minutes)];
const at = new Map(ALL.map((p) => [p.path, p]));
export const byPath = (path: string): Page | undefined => at.get(path);
export const hub = (path: (typeof HUBS)[number]["path"]) => HUBS.find((h) => h.path === path)!;
