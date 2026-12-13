import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { Acts as ThreeActs } from "@/site/Acts";
import { Ai } from "@/site/Ai";
import { Calendar } from "@/site/Calendar";
import { Own } from "@/site/Closing";
import { Cost } from "@/site/Cost";
import { Inside } from "@/site/Inside";
import { Whatsapp } from "@/site/Whatsapp";
import Image from "next/image";
import { artOf } from "@/lib/art";
import { Rise, Scrub, Tilt } from "@/motion/scroll";
import type { Article, Industry, Page, Versus } from "@/pages-content";
import u from "@/site/ui.module.css";
import { waLink, hello } from "@/site/whatsapp-link";
import { Blocks, Crumbs, dated, Questions, Related, slug, Sources, Table, Tile } from "./parts";
import { PageShell } from "./PageShell";
import { Rich } from "./Rich";
import { WithAi } from "@/site/AiName";
import { hubLd, jsonLd } from "./search";
import { Story } from "./Story";
import { Waiting } from "./Waiting";
import s from "./page.module.css";

/** Each tool's own code loads on its own page only. */
const WaLink = dynamic(() => import("./WaLink").then((m) => m.WaLink));
const WaCost = dynamic(() => import("./WaCost").then((m) => m.WaCost));
/** What a product page shows before it says anything: the product, moving. */
const SCENES: Record<string, () => ReactNode> = {
  "/lume-ai": () => <Ai />,
  "/whatsapp-lead-management": () => <Whatsapp />,
  "/whatsapp-crm": () => <Inside />,
  "/lead-management-software": () => <ThreeActs />,
  "/crm-for-small-business": () => <Inside />,
  "/own-server": () => <Own />,
  "/uae": () => <Calendar />,
};
const TOOLS: Record<string, () => ReactNode> = {
  "/tools/missed-lead-calculator": () => <Cost bare />,
  "/tools/whatsapp-link-generator": () => <WaLink />,
  "/tools/whatsapp-cost-calculator": () => <WaCost />,
};

function Hero({
  page,
  read = false,
  side,
  children,
}: {
  page: { path: string; name: string; topic?: string; h1: string; lede?: string };
  read?: boolean;
  side?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className={s.hero}>
      <div className="wrap">
        <Crumbs page={page} />
        <div className={`${s.heroIn} ${side ? "" : s.one}`}>
          <div>
            <h1 className={`${s.h1} ${read ? s.h1Read : ""}`}>
              {page.topic && (
                <span className={s.topic}>
                  <WithAi text={page.topic} />
                </span>
              )}{" "}
              <WithAi text={page.h1} />
            </h1>
            {page.lede && (
              <p className={s.lede}>
                <Rich text={page.lede} />
              </p>
            )}
            {children}
          </div>
          {side}
        </div>
      </div>
    </header>
  );
}
/** The page's object, lit in the dark, beside its heading. */
const Lit = ({ path }: { path: string }) => (
  <div className={`night ${s.lit} ${s.litSmall}`} aria-hidden="true">
    <Image
      src={artOf(path)!}
      alt=""
      width={800}
      height={1067}
      sizes="(max-width: 820px) 92vw, 380px"
      priority
    />
  </div>
);
const Acts = ({ about }: { about: string }) => (
  <div className={s.acts}>
    <a href="#demo" className={s.main} data-track="Hero: Book a demo">
      Book a demo
    </a>
    <a href={waLink(hello(about))} className={s.quiet} data-track="Hero: WhatsApp">
      Ask on WhatsApp
    </a>
  </div>
);

/** A use case: the message waiting, what goes wrong, one conversation told by the scroll, the day, and who it's for. */
export function IndustryView({ page: p }: { page: Industry }) {
  const about = `LUME for ${p.name.toLowerCase()}`;
  return (
    <PageShell demo={p.demo} about={about} ld={jsonLd(p)}>
      <Hero
        page={p}
        side={
          <div className={`night ${s.lit}`}>
            <Image
              src={artOf(p.path)!}
              alt=""
              width={800}
              height={1067}
              sizes="(max-width: 820px) 92vw, 420px"
              priority
            />
            <Waiting text={p.first} />
          </div>
        }
      >
        <Acts about={about} />
      </Hero>

      <section className={s.band} aria-labelledby="pains-h">
        <div className="wrap">
          <Scrub id="pains-h" className={s.h2} text="Where enquiries slip away." />
          <ul className={s.grid3}>
            {p.pains.map(([t, d], i) => (
              <Rise as="li" key={t} delay={i * 0.08}>
                <h3>{t}</h3>
                <p>{d}</p>
              </Rise>
            ))}
          </ul>
        </div>
      </section>

      <Story story={p.story} title="The same message, with LUME." />

      <section className={s.band} aria-labelledby="today-h">
        <div className={`wrap ${s.today}`}>
          <div>
            <Scrub id="today-h" className={s.h2} text="And every morning starts with a list." />
            <p className={s.lede}>
              Each person on your team opens LUME to their own Today: what’s late, what’s due, who they’re
              meeting and who has just written in.
            </p>
          </div>
          <Tilt>
            <div className={u.window}>
              <div className={u.bar}>
                Today <small>An example day</small>
              </div>
              <ul className={s.rows}>
                {p.today.map((t) => (
                  <li key={t.who} data-tone={t.tone}>
                    <i aria-hidden="true" />
                    <span>
                      <b>{t.who}</b>
                      <small>{t.what}</small>
                    </span>
                    <time>{t.when}</time>
                  </li>
                ))}
              </ul>
            </div>
          </Tilt>
        </div>
      </section>

      <section className={s.band} aria-labelledby="how-h">
        <div className="wrap">
          <Scrub id="how-h" className={s.h2} text={`How LUME works for ${p.name.toLowerCase()}.`} />
          <ul className={s.grid2}>
            {p.how.map(([t, d], i) => (
              <Rise as="li" key={t} delay={(i % 2) * 0.08}>
                <h3>{t}</h3>
                <p>{d}</p>
              </Rise>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.band} aria-labelledby="fit-h">
        <div className="wrap">
          <h2 id="fit-h" className={s.h2}>
            Is LUME right for you?
          </h2>
          <div className={s.fits}>
            <div>
              <h3>It fits if</h3>
              <ul className={s.ticks}>
                {p.fit.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Look elsewhere if</h3>
              <ul className={s.ticks} data-no>
                {p.notFit.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Questions faq={p.faq} />
      <Related page={p} />
    </PageShell>
  );
}

/** A comparison: the short answer first, then the table, then where each one is the better choice. */
export function VersusView({ page: p }: { page: Versus }) {
  const about = `LUME and ${p.them}`;
  return (
    <PageShell demo={p.demo} about={about} ld={jsonLd(p)}>
      <Hero page={p} side={<Lit path={p.path} />}>
        <p className={s.byline}>
          By LUME, so read it with that in mind. Facts about {p.them} come from its own pages, read on{" "}
          {dated(p.checked)}.
        </p>
      </Hero>
      <section className="wrap" aria-labelledby="short-h">
        <div className={s.verdict}>
          <b id="short-h">The short answer</b>
          <p>
            <Rich text={p.short} />
          </p>
        </div>
        <div className={s.versusTable}>
          <Table head={["", p.them, "LUME"]} rows={p.rows.map((r) => [r.what, r.them, r.lume])} />
        </div>
      </section>

      <section className={s.band} aria-labelledby="they-h">
        <div className="wrap">
          <Scrub id="they-h" className={s.h2} text={`Where ${p.them} is the better choice.`} />
          <ul className={s.grid3}>
            {p.theyWin.map(([t, d], i) => (
              <Rise as="li" key={t} delay={i * 0.08}>
                <h3>{t}</h3>
                <p>
                  <Rich text={d} />
                </p>
              </Rise>
            ))}
          </ul>
        </div>
      </section>
      <section className={s.band} aria-labelledby="lume-h">
        <div className="wrap">
          <Scrub id="lume-h" className={s.h2} text="Where LUME is the better choice." />
          <ul className={s.grid3}>
            {p.lumeWins.map(([t, d], i) => (
              <Rise as="li" key={t} delay={i * 0.08}>
                <h3>{t}</h3>
                <p>
                  <Rich text={d} />
                </p>
              </Rise>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.band} aria-labelledby="pick-h">
        <div className="wrap">
          <h2 id="pick-h" className={s.h2}>
            Which one is yours?
          </h2>
          <div className={s.fits}>
            <div>
              <h3>Choose {p.them} if</h3>
              <ul className={s.ticks}>
                {p.choose.them.map((t) => (
                  <li key={t}>
                    <Rich text={t} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Choose LUME if</h3>
              <ul className={s.ticks}>
                {p.choose.lume.map((t) => (
                  <li key={t}>
                    <Rich text={t} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={s.band} aria-labelledby="move-h">
        <div className={`wrap ${s.two}`}>
          <h2 id="move-h" className={s.h2}>
            Moving from {p.them}
          </h2>
          <div className={s.prose}>
            <ol>
              {p.move.map((t) => (
                <li key={t}>
                  <Rich text={t} />
                </li>
              ))}
            </ol>
            <Sources sources={p.sources} checked={p.checked} />
          </div>
        </div>
      </section>
      <Questions faq={p.faq} />
      <Related page={p} />
    </PageShell>
  );
}

/** A guide or a product page: made for reading, with its contents beside it. */
export function ArticleView({ page: p }: { page: Article }) {
  const heads = p.blocks.flatMap((b) => ("h2" in b ? [b.h2] : []));
  const about = p.kind === "guide" ? undefined : p.name;
  const tool = TOOLS[p.path]?.();
  return (
    <PageShell demo={p.demo} about={about} ld={jsonLd(p)}>
      <Hero page={p} read={p.kind === "guide"} side={p.kind === "guide" ? <Lit path={p.path} /> : undefined}>
        {p.kind === "guide" ? (
          <p className={s.byline}>
            By LUME. Updated <time dateTime={p.updated}>{dated(p.updated)}</time>. {p.minutes} min read.
          </p>
        ) : (
          !tool && <Acts about={p.name} />
        )}
      </Hero>
      {tool && <div className={s.tool}>{tool}</div>}
      {SCENES[p.path]?.()}
      <div className={`wrap ${s.read}`}>
        <nav className={s.toc} aria-label="On this page">
          <b>On this page</b>
          <ol>
            {heads.map((h) => (
              <li key={h}>
                <a href={`#${slug(h)}`}>{h}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article className={s.prose}>
          <Blocks blocks={p.blocks} />
          {p.sources && <Sources sources={p.sources} checked={p.updated} />}
        </article>
      </div>
      <Questions faq={p.faq} />
      <Related page={p} />
    </PageShell>
  );
}

export function HubView({
  hub,
  pages,
  demo,
  lede,
}: {
  hub: { path: string; name: string; h1: string };
  pages: Page[];
  demo: string;
  lede: string;
}) {
  return (
    <PageShell demo={demo} ld={hubLd(hub, pages)}>
      <Hero page={{ ...hub, lede }} />
      <section className="wrap" aria-label={hub.name}>
        <ul className={s.tiles}>
          {pages.map((p, i) => (
            <Tile key={p.path} page={p} delay={(i % 3) * 0.06} />
          ))}
        </ul>
      </section>
      <div className={s.band} />
    </PageShell>
  );
}

export function PageView({ page }: { page: Page }) {
  if (page.kind === "industry") return <IndustryView page={page} />;
  if (page.kind === "versus") return <VersusView page={page} />;
  return <ArticleView page={page} />;
}
