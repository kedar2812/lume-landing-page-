import { encode } from "uqr";
import { normaliseWhatsapp } from "@/lib/enquiry-fields";

/** The longest message the maker takes: even in Devanagari, where a letter is nine characters in a link, it fits a QR. */
export const WORDS_MAX = 250;

/** WhatsApp's own link for a number as people type it, with the message already written. Null until it's a number. */
export function waLinkFor(typed: string, dial: string, message: string): string | null {
  const number = normaliseWhatsapp(typed, dial)?.slice(1);
  if (!number) return null;
  // Every Indian number is ten digits after 91: nine or eleven is a slip of the thumb, and the link would go nowhere.
  if (number.startsWith("91") && dial === "91" && number.length !== 12) return null;
  // Half an emoji can't be put in a link. (toWellFormed would do this, but phones before 2023 don't have it.)
  const text = message.trim().replace(/\p{Surrogate}/gu, "");
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** More squares than this and the code needs a large print or a steady hand. */
const DENSE = 65;
const qr = (link: string) => {
  try {
    return encode(link, { ecc: "M", border: 4 });
  } catch {
    return null; // more than a QR code can hold
  }
};
export const dense = (link: string): boolean => (qr(link)?.size ?? Infinity) > DENSE;

/** The QR code as an SVG file: black on white with its quiet edge, whatever the page's theme. */
export function qrSvg(link: string): string | null {
  const code = qr(link);
  if (!code) return null;
  let d = "";
  code.data.forEach((row, y) =>
    row.forEach((dark, x) => {
      if (dark) d += `M${x} ${y}h1v1h-1z`;
    }),
  );
  const n = code.size;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="1024" height="1024" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
