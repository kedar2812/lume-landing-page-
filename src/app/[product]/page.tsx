import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL } from "@/pages-content";
import { pageMeta } from "@/page/search";
import { PageView } from "@/page/views";

/** The pages that sit at the top of the site: what LUME is, one subject each. */
type Props = { params: Promise<{ product: string }> };
const top = ALL.filter((p) => p.path.split("/").length === 2);
export const dynamicParams = false;
export const generateStaticParams = () => top.map((p) => ({ product: p.path.slice(1) }));
const find = async ({ params }: Props) => {
  const { product } = await params;
  return top.find((p) => p.path === `/${product}`);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  return p ? pageMeta(p) : {};
}
export default async function Page(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  return <PageView page={p} />;
}
