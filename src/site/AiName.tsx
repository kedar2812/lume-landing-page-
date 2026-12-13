import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import s from "./ainame.module.css";

/**
 * "LUME AI", always with its own mark, The Loop (the app's master file, unmodified): the feature has one name and
 * one picture everywhere it's mentioned (owner, 2026-12-13). `chip` sets the mark on white, for a coloured ground.
 */
export function AiName({ chip = false }: { chip?: boolean }) {
  return (
    <span className={s.name}>
      <span className={chip ? s.chip : s.mark}>
        <Image src="/brand/lume-ai-mark.svg" alt="" width={20} height={20} />
      </span>
      LUME AI
    </span>
  );
}

/** Text with every "LUME AI" in it carrying the mark. */
export function withAi(text: string, chip = false): ReactNode {
  if (!text.includes("LUME AI")) return text;
  return text.split("LUME AI").map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <AiName chip={chip} />}
      {part}
    </Fragment>
  ));
}
export const WithAi = ({ text, chip }: { text: string; chip?: boolean }) => <>{withAi(text, chip)}</>;
