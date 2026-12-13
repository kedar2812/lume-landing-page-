import { OG, ogImage } from "@/lib/og";

/** The picture shown when lumecrm.in is shared (SEO foundation 2026-12-12). */
export const alt = "LUME: lead management with WhatsApp built in";
export const size = OG;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    art: "capture",
    title: "Every lead answered while it's still warm.",
    line: "Lead management with WhatsApp built in. LUME AI talks to the leads you choose and books the call.",
  });
}
