import { ALL, hub } from "@/pages-content";
import { pageMeta } from "@/page/search";
import { HubView } from "@/page/views";

const h = hub("/guides");
export const metadata = pageMeta(h);

export default function Page() {
  return (
    <HubView
      hub={h}
      pages={ALL.filter((p) => p.kind === "guide" || p.path.startsWith("/tools/"))}
      lede="Useful with a notebook, a spreadsheet or any tool you already have. Copy what you need."
      demo="Rather have LUME do the remembering?"
    />
  );
}
