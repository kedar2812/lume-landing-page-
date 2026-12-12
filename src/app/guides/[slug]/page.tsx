import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL } from "@/pages-content";
import { pageMeta } from "@/page/search";
import { PageView } from "@/page/views";

type Props = { params: Promise<{ slug: string }> };
const guides = ALL.filter((p) => p.kind === "guide");
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((p) => ({ slug: p.path.split("/")[2]! }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return guides.find((p) => p.path === `/guides/${slug}`);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  return p ? pageMeta(p, true) : {};
}
export default async function Page(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  return <PageView page={p} />;
}
