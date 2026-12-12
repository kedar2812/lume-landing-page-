export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP ?? "919764256655";

/** The message already written when someone opens WhatsApp from a page: they only press send. */
export const hello = (about?: string): string =>
  about
    ? `Hi LUME, I was reading about ${about} and I'd like to know more.`
    : "Hi LUME, I'd like to see a demo.";

export const waLink = (message: string, number = WHATSAPP): string =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
