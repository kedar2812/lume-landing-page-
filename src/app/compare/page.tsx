import { ALL, hub } from "@/pages-content";
import { pageMeta } from "@/page/search";
import { HubView } from "@/page/views";

const h = hub("/compare");
export const metadata = pageMeta(h);

export default function Page() {
  return (
    <HubView
      hub={h}
      pages={ALL.filter((p) => p.kind === "versus")}
      lede="LUME wrote these, so each one says where the other product is the better choice, with a link to the page every fact came from and the day it was read."
      demo="Still deciding? See LUME on your own leads."
    />
  );
}
