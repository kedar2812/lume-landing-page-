import { ALL, hub } from "@/pages-content";
import { pageMeta } from "@/page/search";
import { HubView } from "@/page/views";

const h = hub("/for");
export const metadata = pageMeta(h);

export default function Page() {
  return (
    <HubView
      hub={h}
      pages={ALL.filter((p) => p.kind === "industry")}
      lede="Every business hears the same first question in its own words. Find yours, see one enquiry from the first message to a booking, and read who LUME isn’t for."
      demo="Yours isn’t on the list? Show LUME how you sell."
    />
  );
}
