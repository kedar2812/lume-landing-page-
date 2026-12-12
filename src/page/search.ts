import type { Metadata } from "next";
import { HUBS, type Page } from "@/pages-content";
import { plain } from "./Rich";

export const SITE = "https://lumecrm.in";
const ORG = { "@id": `${SITE}/#organization` };

type Listed = { path: string; title: string; description: string; h1: string };

/** A page's search result and link preview. */
export function pageMeta(p: Listed, article = false): Metadata {
  const image = { url: `/og${p.path}`, width: 1200, height: 630, alt: p.h1 };
  return {
    title: p.title,
    description: p.description,
    alternates: {
      canonical: p.path,
      ...(p.path.startsWith("/guides") ? { types: { "application/rss+xml": "/guides/feed.xml" } } : {}),
    },
    openGraph: {
      type: article ? "article" : "website",
      siteName: "LUME",
      locale: "en_IN",
      url: `${SITE}${p.path}`,
      title: p.title,
      description: p.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [image] },
  };
}

/** Home, the list it's in (if it's in one), the page. */
export function trail(p: { path: string; name: string }): { name: string; path: string }[] {
  const hub = HUBS.find((h) => p.path.startsWith(`${h.path}/`));
  return [{ name: "Home", path: "/" }, ...(hub ? [{ name: hub.name, path: hub.path }] : []), p];
}

const crumbs = (p: { path: string; name: string }) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail(p).map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: `${SITE}${t.path}`,
  })),
});

export function jsonLd(p: Page): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [
    crumbs(p),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: plain(a) },
      })),
    },
  ];
  if (p.kind === "guide" || p.kind === "versus")
    out.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: p.h1,
      description: p.description,
      image: `${SITE}/og${p.path}`,
      mainEntityOfPage: `${SITE}${p.path}`,
      datePublished: p.kind === "guide" ? p.published : p.updated,
      dateModified: p.updated,
      inLanguage: "en-IN",
      author: ORG,
      publisher: ORG,
    });
  return out;
}

/** A list page: what it lists, in order. */
export function hubLd(h: { path: string; name: string }, pages: Page[]): Record<string, unknown>[] {
  return [
    crumbs(h),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: pages.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: `${SITE}${p.path}`,
      })),
    },
  ];
}
