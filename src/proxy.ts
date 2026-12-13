import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { logCrawl, looksLikeCrawler } from "./crawl";

/**
 * www.lumecrm.in → lumecrm.in, and which search engines and AI crawlers read which pages (website analytics, spec 2026-12-12). Crawlers don't run
 * the page's script, so they're seen here, on the request. People pass straight through.
 */
export function proxy(req: NextRequest, event: NextFetchEvent) {
  // One address for every page (SEO foundation 2026-12-12): www goes to lumecrm.in, path and query kept.
  // So does the host's own address, which served a second copy of the whole site. A preview stays where it is.
  const { hostname } = req.nextUrl;
  if (
    hostname === "www.lumecrm.in" ||
    (hostname.endsWith(".vercel.app") && process.env.VERCEL_ENV === "production")
  ) {
    const to = new URL(req.nextUrl.pathname + req.nextUrl.search, "https://lumecrm.in");
    return NextResponse.redirect(to, 308);
  }
  const ua = req.headers.get("user-agent") ?? "";
  if (looksLikeCrawler(ua)) event.waitUntil(logCrawl(ua, req.nextUrl.pathname, process.env));
  return NextResponse.next();
}

export const config = {
  // Pages, robots.txt, the sitemap and llms.txt; never the app's own files, images or API.
  matcher: ["/((?!_next/|api/|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico|woff2?|mp4|webm|css|js|map)$).*)"],
};
