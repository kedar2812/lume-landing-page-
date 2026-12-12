import { ALL, type Page } from "@/pages-content";
import { QA } from "@/site/faq";

export const dynamic = "force-static";

const list = (kinds: Page["kind"][]) =>
  ALL.filter((p) => kinds.includes(p.kind)).map(
    (p) => `- [${p.h1}](https://lumecrm.in${p.path}): ${p.description}`,
  );

/** LUME in plain text for AI assistants (llmstxt.org): what it is, for whom, and where to read more. */
export function GET(): Response {
  const body = [
    "# LUME",
    "",
    "> LUME is lead management software with WhatsApp built in, for businesses whose leads arrive on WhatsApp, Instagram, website forms, ads and Google Sheets. Every lead lands in one list, the next follow-up sits on the right person's Today, LUME AI talks on WhatsApp to the leads the business hands it, within the rules it sets and books calls on its calendar, and each business runs its own private LUME on its own server.",
    "",
    "LUME is made in India and serves businesses in India and the UAE: clinics, real estate, coaches and nutritionists, agencies, interior designers, coaching institutes and other teams that sell on WhatsApp.",
    "",
    "## Pages",
    "",
    "- [Home](https://lumecrm.in/): what LUME does, LUME AI, WhatsApp Business inside LUME, calls booked on the calendar, the product, and booking a demo",
    "- [Privacy policy](https://lumecrm.in/privacy): what LUME reads from Google and Meta, how data is kept, and the website's own analytics",
    "- [Terms](https://lumecrm.in/terms)",
    "",
    "## What LUME is",
    "",
    ...list(["product", "template"]),
    "",
    "## Use cases by industry",
    "",
    ...list(["industry"]),
    "",
    "## LUME compared with other tools",
    "",
    ...list(["versus"]),
    "",
    "## Guides",
    "",
    ...list(["guide"]),
    "",
    "## Questions asked before every demo",
    "",
    ...QA.flatMap(([q, a]) => [`### ${q}`, "", a, ""]),
    "## Contact",
    "",
    "- Email: hello@lumecrm.in",
    "- Book a demo: https://lumecrm.in/#demo",
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
