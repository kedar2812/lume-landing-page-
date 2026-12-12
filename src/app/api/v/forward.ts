type Env = Record<string, string | undefined>;

/**
 * One batch of a visit, on to the licence server (website analytics, spec 2026-12-12), with what only this side
 * knows: the visitor's place (Vercel's geo headers) and address (never stored there; it only makes a daily hash).
 * Gives up after 3 seconds and never throws: analytics must never cost the visitor anything.
 */
export async function forward(body: string, h: Headers, env: Env, f: typeof fetch = fetch): Promise<void> {
  const token = env.WEB_TOKEN || env.ENQUIRY_TOKEN;
  if (!env.LICENCE_URL || !token) return;
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0]!.trim() || h.get("x-real-ip") || "";
  const headers: Record<string, string> = {
    "content-type": "application/json",
    authorization: `Bearer ${token}`,
    "user-agent": h.get("user-agent") ?? "",
    "x-visitor-ip": ip,
  };
  const geo: [string, string][] = [
    ["x-vercel-ip-country", "x-geo-country"],
    ["x-vercel-ip-country-region", "x-geo-region"],
    ["x-vercel-ip-city", "x-geo-city"],
  ];
  for (const [from, to] of geo) {
    const v = h.get(from);
    if (v) headers[to] = v;
  }
  try {
    await f(`${env.LICENCE_URL}/v1/web`, {
      method: "POST",
      headers,
      body,
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    /* the licence server is down or slow: this batch is dropped */
  }
}
