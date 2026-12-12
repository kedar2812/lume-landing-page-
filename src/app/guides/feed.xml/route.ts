import { guides } from "@/pages-content";

export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The guides as a feed, for readers and the services that watch for new pages. */
export function GET(): Response {
  const items = guides
    .map(
      (g) =>
        `<item><title>${esc(g.h1)}</title><link>https://lumecrm.in${g.path}</link><guid>https://lumecrm.in${g.path}</guid>` +
        `<pubDate>${new Date(`${g.published}T06:00:00Z`).toUTCString()}</pubDate><description>${esc(g.description)}</description></item>`,
    )
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>LUME guides</title><link>https://lumecrm.in/guides</link>` +
      `<description>Plain guides to WhatsApp leads and follow-up.</description><language>en-IN</language>${items}</channel></rss>`,
    { headers: { "content-type": "application/rss+xml; charset=utf-8" } },
  );
}
