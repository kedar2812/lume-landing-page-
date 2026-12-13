/**
 * The picture each written page is lit with (public/art): one porcelain object, all from the same set. A use case
 * has its own; the rest share the object that says what the page is about.
 */
const OF: Record<string, string> = {
  "/whatsapp-lead-management": "manage",
  "/whatsapp-crm": "engage",
  "/lead-management-software": "funnel",
  "/own-server": "padlock",
  "/lume-ai": "engage",
  "/uae": "calendar",
  "/crm-for-small-business": "manage",
  "/tools/missed-lead-calculator": "hourglass",
  "/tools/whatsapp-link-generator": "phones",
  "/tools/whatsapp-cost-calculator": "coins",
  "/guides/how-to-manage-whatsapp-leads": "manage",
  "/guides/whatsapp-follow-up-messages": "calendar",
  "/guides/whatsapp-business-multiple-users": "phones",
  "/guides/whatsapp-coexistence": "phones",
  "/guides/whatsapp-business-app-vs-api": "balance",
  "/guides/how-fast-to-reply-to-a-lead": "hourglass",
  "/guides/google-sheets-lead-tracker": "clipboard",
  "/guides/dpdp-act-lead-data": "padlock",
  "/guides/admission-enquiry-follow-up": "coaching-institutes",
  "/guides/whatsapp-replies-for-clinics": "clinics",
  "/guides/whatsapp-business-app-setup": "phones",
  "/guides/facebook-lead-ads-to-whatsapp": "capture",
  "/guides/best-whatsapp-crm-india": "podium",
  "/guides/whatsapp-business-api-pricing-india": "coins",
  "/guides/whatsapp-broadcast-limit": "agencies",
  "/guides/whatsapp-auto-reply-messages": "engage",
  "/guides/how-to-convert-leads-into-sales": "funnel",
  "/guides/real-estate-lead-follow-up": "real-estate",
  "/guides/admission-enquiry-form": "clipboard",
  "/guides/wati-vs-aisensy-vs-interakt": "balance",
  "/guides/whatsapp-business-quick-replies": "phones",
  "/guides/whatsapp-business-labels": "manage",
  "/guides/calendly-whatsapp-reminders": "calendar",
};
/** The picture's name, or null for a page that has none. */
export function artName(path: string): string | null {
  if (path.startsWith("/for/")) return path.slice("/for/".length);
  if (path.startsWith("/compare/")) return "balance";
  return OF[path] ?? null;
}
export function artOf(path: string): string | null {
  const name = artName(path);
  return name && `/art/${name}.webp`;
}
