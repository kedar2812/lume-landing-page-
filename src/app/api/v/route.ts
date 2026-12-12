import { after } from "next/server";
import { forward } from "./forward";

export const dynamic = "force-dynamic";
const MAX = 32 * 1024;

/**
 * The site's own analytics endpoint (spec 2026-12-12): same origin, so the visitor's browser talks to lumecrm.in
 * only. Answers at once; the batch goes on to the licence server after the answer.
 */
export async function POST(req: Request): Promise<Response> {
  const declared = Number(req.headers.get("content-length"));
  if (declared > MAX) return new Response(null, { status: 413 });
  const body = await req.text();
  if (body.length > MAX) return new Response(null, { status: 413 });
  const job = () => forward(body, req.headers, process.env);
  try {
    after(job);
  } catch {
    // Outside a request's scope (tests): run it without waiting.
    void job();
  }
  return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
}
