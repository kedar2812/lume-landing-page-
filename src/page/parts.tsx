/* eslint-disable @next/next/no-img-element -- both themes' captures are plain <img> pairs, swapped by CSS */
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Rise } from "@/motion/scroll";
import { byPath, type Block, type Page, type QA, type Source } from "@/pages-content";
import { artOf } from "@/lib/art";
import { SCREENS, srcOf, type ScreenName } from "@/lib/screens";
import { WithAi } from "@/site/AiName";
import { Copy } from "./Copy";
import { Rich } from "./Rich";
import { trail } from "./search";
import s from "./page.module.css";

export const dated = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
/** A heading's address on the page. */
export const slug = (h: string) =>
  h
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Where this page sits: home, its list, itself. */
export function Crumbs({ page }: { page: { path: string; name: string } }) {
  const steps = trail(page);
  return (
    <nav aria-label="Where you are" className={s.crumbs}>
      <ol>
        {steps.map((t, i) => (
          <li key={t.path}>
            {i < steps.length - 1 ? (
              <Link href={t.path}>{t.name}</Link>
            ) : (
              <span aria-current="page">{t.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** A LUME screen, in the reader's theme. */
export function Shot({ name, caption }: { name: ScreenName; caption: string }) {
  const { width, height } = SCREENS[name];
  return (
    <figure className={s.shot}>
      <div role="img" aria-label={caption}>
        {(["light", "dark"] as const).map((t) => (
          <img
            key={t}
            src={srcOf(name, t)}
            width={width / 2}
            height={height / 2}
            alt=""
            data-shot={t}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function Table({ head, rows, note }: { head: string[]; rows: string[][]; note?: string }) {
  return (
    <figure className={s.tableBox}>
      <div className={s.scroll} tabIndex={0} role="group" aria-label="Table">
        <table>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i} scope="col">
                  {h || <span className="sr-only">What</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) =>
                  i === 0 ? (
                    <th key={i} scope="row">
                      <Rich text={c} />
                    </th>
                  ) : (
                    <td key={i} data-head={head[i]}>
                      <Rich text={c} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && (
        <figcaption>
          <Rich text={note} />
        </figcaption>
      )}
    </figure>
  );
}

function One({ b }: { b: Block }): ReactNode {
  if ("h2" in b)
    return (
      <h2 id={slug(b.h2)}>
        <WithAi text={b.h2} />
      </h2>
    );
  if ("h3" in b)
    return (
      <h3>
        <WithAi text={b.h3} />
      </h3>
    );
  if ("p" in b)
    return (
      <p>
        <Rich text={b.p} />
      </p>
    );
  if ("answer" in b)
    return (
      <p className={s.answer}>
        <Rich text={b.answer} />
      </p>
    );
  if ("ul" in b)
    return (
      <ul>
        {b.ul.map((t) => (
          <li key={t}>
            <Rich text={t} />
          </li>
        ))}
      </ul>
    );
  if ("ol" in b)
    return (
      <ol>
        {b.ol.map((t) => (
          <li key={t}>
            <Rich text={t} />
          </li>
        ))}
      </ol>
    );
  if ("table" in b) return <Table {...b.table} />;
  if ("note" in b)
    return (
      <aside className={s.note}>
        <Rich text={b.note} />
      </aside>
    );
  if ("files" in b)
    return (
      <ul className={s.files}>
        {b.files.map((f) => (
          <li key={f.file}>
            <a href={f.file} download data-track={`Download: ${f.name}`}>
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
              </svg>
              <span>
                <b>{f.name}</b>
                <small>{f.about}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    );
  if ("shot" in b) return <Shot name={b.shot as ScreenName} caption={b.caption} />;
  return (
    <ul className={s.messages}>
      {b.messages.map((m) => (
        <li key={m.when}>
          <div>
            <b>{m.when}</b>
            <p data-formula={m.text.startsWith("=") ? "" : undefined}>{m.text}</p>
          </div>
          <Copy text={m.text} label={m.when} />
        </li>
      ))}
    </ul>
  );
}
export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => <One key={i} b={b} />);
}

/** A page's questions, open to everyone: native disclosure, no script needed. */
export function Questions({ faq }: { faq: QA[] }) {
  return (
    <section className={s.questions} aria-labelledby="page-faq">
      <div className={`wrap ${s.two}`}>
        <h2 id="page-faq" className={s.h2}>
          Questions people ask
        </h2>
        <div>
          {faq.map(([q, a]) => (
            <details key={q} className={s.q}>
              <summary>
                <span>
                  <WithAi text={q} />
                </span>
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p>
                <Rich text={a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const KIND: Record<Page["kind"], string> = {
  industry: "Use case",
  versus: "Comparison",
  guide: "Guide",
  product: "LUME",
  template: "Template",
};
/** A page as a card in a list. */
export function Tile({ page, delay = 0 }: { page: Page; delay?: number }) {
  const art = artOf(page.path);
  return (
    <Rise as="li" delay={delay} className={s.tile}>
      <Link href={page.path} className={art ? `night ${s.withArt}` : undefined}>
        {art && <Image src={art} alt="" width={800} height={1067} sizes="(max-width: 700px) 92vw, 420px" />}
        <span className={s.kind}>{KIND[page.kind]}</span>
        <b>
          <WithAi text={page.name} />
        </b>
        {/* A lit card says its name; a use case adds the message that starts it. */}
        {(page.kind === "industry" || !art) && (
          <span className={s.tileLine}>
            {page.kind === "industry" ? `“${page.first}”` : page.description}
          </span>
        )}
        <span className={s.go} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </Link>
    </Rise>
  );
}

export function Related({ page }: { page: Page }) {
  const next = page.related.map(byPath).filter((p): p is Page => !!p);
  return (
    <section className={s.related} aria-labelledby="next-h">
      <div className="wrap">
        <h2 id="next-h" className={s.h2s}>
          Read next
        </h2>
        <ul className={s.tiles}>
          {next.map((p, i) => (
            <Tile key={p.path} page={p} delay={i * 0.06} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Sources({ sources, checked }: { sources: Source[]; checked: string }) {
  return (
    <section className={s.sources} aria-labelledby="src-h">
      <h2 id="src-h">Sources</h2>
      <p>Read on {dated(checked)}. Prices and features change, so check the page itself before you decide.</p>
      <ul>
        {sources.map((x) => (
          <li key={x.url}>
            <a href={x.url} target="_blank" rel="noopener">
              {x.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
