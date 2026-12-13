import { artName } from "@/lib/art";
import { ogImage } from "@/lib/og";
import { ALL, HUBS } from "@/pages-content";

/** The picture each page shows when its link is shared, drawn once when the site is built. */
export const dynamic = "force-static";
export const dynamicParams = false;
const pages = [...HUBS, ...ALL];
export const generateStaticParams = () => pages.map((p) => ({ path: p.path.slice(1).split("/") }));

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const page = pages.find((p) => p.path === `/${path.join("/")}`);
  if (!page) return new Response(null, { status: 404 });
  const kind = "kind" in page ? page.kind : "hub";
  return ogImage({
    title: page.h1,
    art: artName(page.path) ?? { "/compare": "balance", "/guides": "clipboard" }[page.path],
    line:
      kind === "guide"
        ? "A guide from LUME"
        : kind === "versus"
          ? "An even-handed comparison, with sources"
          : "Lead management with WhatsApp built in",
  });
}
