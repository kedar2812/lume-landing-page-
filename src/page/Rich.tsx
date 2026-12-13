import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { withAi } from "@/site/AiName";

const PART = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g;

/** Text with **bold** and [links](/path); a [bracket] with no address after it stays as it's written. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of text.matchAll(PART)) {
    if (m.index > at) out.push(withAi(text.slice(at, m.index)));
    if (m[1]) out.push(<strong>{withAi(m[1])}</strong>);
    else if (m[3]!.startsWith("/")) out.push(<Link href={m[3]!}>{withAi(m[2]!)}</Link>);
    else
      out.push(
        <a href={m[3]} target="_blank" rel="noopener">
          {m[2]}
        </a>,
      );
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push(withAi(text.slice(at)));
  return (
    <>
      {out.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </>
  );
}
/** The same text with its marks taken out: for search results and structured data. */
export const plain = (text: string) => text.replace(PART, (_, b: string, l: string) => b ?? l);
