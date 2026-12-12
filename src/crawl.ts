type Env = Record<string, string | undefined>;

/** Search engines and AI crawlers by the names they give (the licence server names each one exactly). */
const CRAWLER =
  /bot\b|bot\/|crawl|spider|GPTBot|ChatGPT-User|OAI-SearchBot|Claude|anthropic-ai|Perplexity|Google-Extended|Google-InspectionTool|GoogleOther|Applebot|meta-external|Bytespider|CCBot|Amazonbot|DuckAssist|MistralAI|cohere-ai|YouBot|facebookexternalhit|LinkedInBot|Twitterbot|Slackbot|WhatsApp\//i;

export const looksLikeCrawler = (ua: string) => !!ua && CRAWLER.test(ua);

/** Tell the licence server a crawler read a page (website analytics, spec 2026-12-12). Never throws. */
export async function logCrawl(ua: string, path: string, env: Env, f: typeof fetch = fetch): Promise<void> {
  const token = env.WEB_TOKEN || env.ENQUIRY_TOKEN;
  if (!env.LICENCE_URL || !token) return;
  try {
    await f(`${env.LICENCE_URL}/v1/web/crawl`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
      body: JSON.stringify({ ua: ua.slice(0, 500), path: path.slice(0, 300) }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    /* not worth a visitor's time */
  }
}
