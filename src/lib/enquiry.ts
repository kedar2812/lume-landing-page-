import { z } from "zod";
import { DIAL } from "./countries";
import { TEAM_SIZES, volumeWords } from "./enquiry-fields";
import { readNumber } from "./phone";

export * from "./enquiry-fields";

/** What the form asks, with what's wrong said in words, per field. */
export const enquirySchema = z
  .object({
    name: z.string().trim().min(1, "Type your name.").max(120, "That name is too long."),
    business: z.string().trim().min(1, "Type your business's name.").max(160, "That name is too long."),
    country: z
      .string()
      .optional()
      .transform((v) => v || "IN")
      .refine((v) => v in DIAL, "Choose your country."),
    whatsapp: z.string().trim().min(1, "Type your WhatsApp number.").max(40, "Type your WhatsApp number."),
    email: z
      .union([z.literal(""), z.email("That email doesn't look right.").max(254)])
      .optional()
      .transform((v) => v || undefined),
    teamSize: z.enum(["1", "2-5", "6-20", "21+"], { error: "Choose your team's size." }),
    how: z
      .string()
      .trim()
      .max(500, "Keep it under 500 characters.")
      .optional()
      .transform((v) => v || undefined),
    need: z
      .string()
      .trim()
      .max(300, "Keep it under 300 characters.")
      .optional()
      .transform((v) => v || undefined),
    volume: z
      .union([z.literal(""), z.enum(["<50", "50-200", "200-1000", "1000+"], { error: "Choose how many." })])
      .optional()
      .transform((v) => v || undefined),
    // The website visit it came from (website analytics, spec 2026-12-12); anything else is dropped, never refused.
    visit: z
      .string()
      .optional()
      .transform((v) =>
        v && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v) ? v : undefined,
      ),
  })
  // The country is folded into the number: the licence dashboard keeps one full international number.
  .transform(({ country, ...d }, ctx) => {
    const whatsapp = readNumber(d.whatsapp, country);
    if (!whatsapp) {
      ctx.addIssue({
        code: "custom",
        path: ["whatsapp"],
        message: `Check the number: it doesn't look complete for +${DIAL[country]}.`,
      });
      return z.NEVER;
    }
    return { ...d, whatsapp };
  });
export type Enquiry = z.output<typeof enquirySchema>;

/** WhatsApp to LUME with the visitor's details already written (the way in when all else fails). */
export function whatsappLink(
  d: Pick<Enquiry, "name" | "business" | "whatsapp" | "teamSize"> & Partial<Enquiry>,
  to: string,
): string {
  const team = TEAM_SIZES.find((x) => x.id === d.teamSize)?.label ?? d.teamSize;
  const text = [
    `Hi, I'd like a demo of LUME.`,
    `${d.name}, ${d.business}`,
    `Team: ${team}`,
    d.volume ? `${volumeWords(d.volume)} leads a month` : "",
    d.need ? `What's going wrong: ${d.need}` : "",
    d.how ? `Leads reach us through: ${d.how}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return `https://wa.me/${to}?text=${encodeURIComponent(text)}`;
}
