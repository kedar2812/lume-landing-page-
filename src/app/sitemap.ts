import type { MetadataRoute } from "next";
import { ALL, HUBS } from "@/pages-content";

const BASE = "https://lumecrm.in";
const UPDATED = ALL.map((p) => p.updated)
  .sort()
  .at(-1)!;

/** Every page worth finding, with the day its words last changed. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, lastModified: UPDATED, priority: 1 },
    ...HUBS.map((h) => ({ url: `${BASE}${h.path}`, lastModified: UPDATED, priority: 0.8 })),
    ...ALL.map((p) => ({
      url: `${BASE}${p.path}`,
      lastModified: p.updated,
      priority: p.kind === "guide" ? 0.7 : 0.9,
    })),
    { url: `${BASE}/privacy`, priority: 0.2 },
    { url: `${BASE}/terms`, priority: 0.2 },
  ];
}
