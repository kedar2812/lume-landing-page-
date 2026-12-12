import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { logCrawl, looksLikeCrawler } from "./crawl";

/**
 * Which search engines and AI crawlers read which pages (website analytics, spec 2026-12-12). Crawlers don't run
 * the page's script, so they're seen here, on the request. People pass straight through.
 */
export function proxy(req: NextRequest, event: NextFetchEvent) {
  const ua = req.headers.get("user-agent") ?? "";
  if (looksLikeCrawler(ua)) event.waitUntil(logCrawl(ua, req.nextUrl.pathname, process.env));
  return NextResponse.next();
}

export const config = {
  // Pages, robots.txt, the sitemap and llms.txt; never the app's own files, images or API.
  matcher: ["/((?!_next/|api/|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico|woff2?|mp4|webm|css|js|map)$).*)"],
};
