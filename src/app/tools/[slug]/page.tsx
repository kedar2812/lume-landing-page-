import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL } from "@/pages-content";
import { pageMeta } from "@/page/search";
import { PageView } from "@/page/views";

type Props = { params: Promise<{ slug: string }> };
const tools = ALL.filter((p) => p.path.startsWith("/tools/"));
export const dynamicParams = false;
export const generateStaticParams = () => tools.map((p) => ({ slug: p.path.split("/")[2]! }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return tools.find((p) => p.path === `/tools/${slug}`);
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
