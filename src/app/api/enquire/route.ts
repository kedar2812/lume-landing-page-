import { enquirySchema, whatsappLink } from "@/lib/enquiry";
import { fileWithLicence } from "@/lib/send";

export const dynamic = "force-dynamic";
/** Faster than a person fills seven questions: a bot. */
const MIN_MS = 3000;

/**
 * An enquiry from the form (website spec §8): into the licence dashboard, and nowhere else; if the dashboard is
 * down, the visitor is handed WhatsApp with their details written, so no enquiry is lost. Works as
 * a plain form post too (no JavaScript): then it answers with a redirect. Logs only what happened, never what
 * was sent.
 */
export async function POST(req: Request): Promise<Response> {
  const html = !(req.headers.get("accept") ?? "").includes("application/json");
  let raw: Record<string, unknown>;
  try {
    raw = (req.headers.get("content-type") ?? "").includes("application/json")
      ? ((await req.json()) as Record<string, unknown>)
      : Object.fromEntries((await req.formData()).entries());
  } catch {
    return answer(html, 400, { errors: { form: "That didn't arrive whole. Try again." } }, "/?retry=1#demo");
  }
  const to = process.env.NEXT_PUBLIC_WHATSAPP ?? "919764256655";

  // A bot: thanked, and nothing sent anywhere.
  if (String(raw.website ?? "") !== "" || Number(raw.t ?? 0) < MIN_MS)
    return answer(html, 200, { ok: true, filed: false }, "/?sent=1#demo-sent");

  const p = enquirySchema.safeParse(raw);
  if (!p.success) {
    const errors: Record<string, string> = {};
    for (const i of p.error.issues) errors[String(i.path[0] ?? "form")] ??= i.message;
    return answer(html, 400, { errors }, "/?retry=1#demo");
  }
  const filed = await fileWithLicence(p.data);
  console.log(JSON.stringify({ msg: "enquiry", filed }));
  // The number as filed goes back to whoever typed it, so the thanks shows where the reply will really go.
  if (filed) return answer(html, 200, { ok: true, filed, number: p.data.whatsapp }, "/?sent=1#demo-sent");
  const whatsapp = whatsappLink(p.data, to);
  return answer(html, 502, { ok: false, whatsapp }, whatsapp);
}

function answer(html: boolean, status: number, body: unknown, location: string): Response {
  if (html) return new Response(null, { status: 303, headers: { location } });
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}
