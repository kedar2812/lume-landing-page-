/** The site's written pages (use cases, comparisons, guides, product pages): words kept apart from how they're drawn. */

/** A run of text may carry **bold** and [links](/to/somewhere); nothing else. */
export type Text = string;
export type QA = [question: string, answer: string];

export type Block =
  | { h2: string; id?: string }
  | { h3: string }
  | { p: Text }
  /** The question's answer in 40 to 60 words, right under its heading: what assistants and snippets quote. */
  | { answer: Text }
  | { ul: Text[] }
  | { ol: Text[] }
  | { table: { head: string[]; rows: Text[][]; note?: Text } }
  /** Messages to copy: LUME's library, one press each. */
  | { messages: { when: string; text: string }[] }
  | { note: Text }
  /** Files to download, kept in public/templates. */
  | { files: { file: string; name: string; about: string }[] }
  | { shot: string; caption: string };

export type Source = { label: string; url: string };

type Base = {
  /** The page's path, from the root. */
  path: string;
  /** In lists and menus. */
  name: string;
  /** The search result's title (the layout adds "· LUME"). */
  title: string;
  description: string;
  /** The phrase people type to find this page: in its title, its heading and its text (a test holds it there). */
  keyword: string;
  /** The subject in plain words, above the heading's own line and part of it: what a slogan leaves out. */
  topic?: string;
  h1: string;
  /** What the page says in two or three sentences, under the heading. */
  lede: Text;
  updated: string;
  /** Paths to read next. */
  related: string[];
  faq: QA[];
  /** The heading over the demo form at the foot of this page. */
  demo: string;
};

export type Beat = {
  from: "lead" | "ai" | "team" | "note";
  text: string;
  at: string;
};
/** One lead's conversation on a use-case page, and what LUME's card says as it goes. An example, never a real person. */
export type Story = {
  lead: string;
  initials: string;
  from: string;
  beats: Beat[];
  /** The lead's state on the card as the beats pass: index of the beat it starts at. */
  states: { from: number; pill: "New" | "Talking" | "Ready for you" | "Needs you"; line: string }[];
};

export type Industry = Base & {
  kind: "industry";
  /** The short line on cards and on the homepage's rail: what a first message sounds like. */
  first: string;
  pains: [title: string, text: string][];
  story: Story;
  today: { who: string; what: string; when: string; tone: "late" | "due" | "call" | "new" }[];
  how: [title: string, text: string][];
  fit: string[];
  notFit: string[];
};

export type Article = Base & {
  kind: "guide" | "product" | "template";
  published: string;
  /** Minutes to read, counted from the words (filled in by the registry). */
  minutes?: number;
  blocks: Block[];
  sources?: Source[];
};

export type Versus = Base & {
  kind: "versus";
  them: string;
  /** When the facts about them were last read on their own pages. */
  checked: string;
  short: Text;
  rows: { what: string; them: Text; lume: Text }[];
  theyWin: [string, Text][];
  lumeWins: [string, Text][];
  choose: { them: Text[]; lume: Text[] };
  move: Text[];
  sources: Source[];
};

export type Page = Industry | Article | Versus;
