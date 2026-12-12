import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { versus } from "@/pages-content";
import { pageMeta } from "@/page/search";
import { PageView } from "@/page/views";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => versus.map((p) => ({ slug: p.path.split("/")[2]! }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return versus.find((p) => p.path === `/compare/${slug}`);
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
