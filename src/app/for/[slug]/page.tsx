import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/pages-content";
import { pageMeta } from "@/page/search";
import { PageView } from "@/page/views";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => industries.map((p) => ({ slug: p.path.split("/")[2]! }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return industries.find((p) => p.path === `/for/${slug}`);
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
