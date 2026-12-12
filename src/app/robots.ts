import type { MetadataRoute } from "next";

/**
 * Search engines and AI crawlers are welcome everywhere but the API (SEO foundation 2026-12-12: LUME wants to be
 * read by ChatGPT, Claude, Perplexity and Gemini). Preview deployments are kept out of search entirely.
 */
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production")
    return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: "https://lumecrm.in/sitemap.xml",
    host: "https://lumecrm.in",
  };
}
