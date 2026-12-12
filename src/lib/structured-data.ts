import { QA } from "@/site/faq";

const SITE = "https://lumecrm.in";
const ORG = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "LUME",
  url: SITE,
  logo: `${SITE}/lume-mark.png`,
  email: "hello@lumecrm.in",
  description:
    "LUME is lead management software with WhatsApp built in: every lead in one list, LUME AI replying on WhatsApp inside the rules a business sets, calls booked on its calendar, on the business's own server.",
  founder: { "@type": "Person", name: "Kedar Uttam Gurav" },
  areaServed: ["IN", "AE"],
};

/**
 * What search engines and AI assistants read about LUME (schema.org): the organisation, the site, the software and
 * the questions asked before every demo. Never a price, and never a rating LUME doesn't show.
 */
export function structuredData(): Record<string, unknown>[] {
  return [
    { "@context": "https://schema.org", ...ORG },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "LUME",
      url: SITE,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "LUME",
      url: SITE,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Lead management software",
      operatingSystem: "Web",
      description:
        "Lead management for sales teams: leads from every source in one list, the next follow-up on the right person's Today, WhatsApp Business inside LUME, LUME AI replies within your rules, calls booked on your calendar, analytics in plain words, on the business's own server.",
      image: `${SITE}/opengraph-image`,
      publisher: { "@id": `${SITE}/#organization`, "@type": "Organization", name: "LUME" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: QA.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
}
