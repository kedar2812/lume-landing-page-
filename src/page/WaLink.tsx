"use client";
import Image from "next/image";
import { useDeferredValue, useEffect, useId, useRef, useState } from "react";
import { COUNTRIES, DIAL, flagOf } from "@/lib/countries";
import { Copy } from "./Copy";
import { dense, qrSvg, waLinkFor, WORDS_MAX } from "./wa-link";
import s from "./wa-link.module.css";

const STARTS = [
  ["Prices", "Hi! I'd like to know your prices."],
  ["Book a visit", "Hi! I'd like to book a visit. Which days are free?"],
  ["From Instagram", "Hi! I found you on Instagram and I have a question."],
] as const;

const save = (blob: Blob, name: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
};

/**
 * A WhatsApp link and its QR code, made in the visitor's own browser: the number and the message are never sent
 * anywhere or kept, and the website's analytics are told only which button was pressed.
 */
export function WaLink() {
  const id = useId();
  const [country, setCountry] = useState("IN");
  const [number, setNumber] = useState("");
  const [left, setLeft] = useState(false);
  const [message, setMessage] = useState("");
  const numberBox = useRef<HTMLInputElement>(null);
  const messageBox = useRef<HTMLTextAreaElement>(null);
  const countryList = useRef<HTMLSelectElement>(null);
  // On a slow phone people type before this code arrives. What they typed is in the boxes: it counts.
  useEffect(() => {
    const f = requestAnimationFrame(() => {
      if (countryList.current) setCountry(countryList.current.value);
      if (numberBox.current?.value) setNumber(numberBox.current.value);
      if (messageBox.current?.value) setMessage(messageBox.current.value);
    });
    return () => cancelAnimationFrame(f);
  }, []);
  const own = message.trim() !== "" && !STARTS.some(([, text]) => text === message);
  const link = waLinkFor(number, country, message);
  const shown = useDeferredValue(link);
  const svg = shown ? qrSvg(shown) : null;
  const wrong = left && number.trim() !== "" && !link;

  const png = () => {
    if (!svg) return;
    const img = new window.Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = 1024;
      c.getContext("2d")!.drawImage(img, 0, 0, 1024, 1024);
      c.toBlob((b) => b && save(b, "whatsapp-qr.png"), "image/png");
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  };

  return (
    <section className="wrap" aria-label="WhatsApp link maker" data-private>
      <div className={s.maker}>
        <div className={s.form}>
          <div className={s.field}>
            <label htmlFor={`${id}-n`}>Your WhatsApp number</label>
            <div className={s.phone}>
              <label className={s.code}>
                <span aria-hidden="true">{flagOf(country)}</span>
                <span>+{DIAL[country]}</span>
                <span className="sr-only">Country code</span>
                <select
                  ref={countryList}
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  autoComplete="off"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.iso} value={c.iso}>
                      {c.name} (+{c.dial})
                    </option>
                  ))}
                </select>
              </label>
              <input
                ref={numberBox}
                id={`${id}-n`}
                type="tel"
                inputMode="tel"
                autoComplete="off"
                placeholder="98765 43210"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                onBlur={() => setLeft(true)}
                aria-invalid={wrong || undefined}
                aria-describedby={wrong ? `${id}-e` : undefined}
              />
            </div>
            {wrong && (
              <p className={s.err} id={`${id}-e`} role="status">
                Check the number: it doesn’t look complete for +{DIAL[country]}.
              </p>
            )}
          </div>
          <div className={s.field}>
            <label htmlFor={`${id}-m`}>The message already typed for them (optional)</label>
            <textarea
              ref={messageBox}
              id={`${id}-m`}
              rows={3}
              maxLength={WORDS_MAX}
              placeholder={STARTS[0][1]}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div className={s.starts} role="group" aria-label="Start from">
              {STARTS.map(([name, text]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => own || setMessage(text)}
                  disabled={own}
                  data-track={`Link maker: ${name}`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className={s.out} data-ready={link ? "" : undefined}>
            <output htmlFor={`${id}-n ${id}-m`} aria-live="off">
              {link ?? "Your link appears here"}
            </output>
            {link && (
              <div className={s.acts}>
                <Copy text={link} label="WhatsApp link" />
                {/* A button, not a link: the website counts WhatsApp links as someone writing to LUME. */}
                <button
                  type="button"
                  onClick={() => window.open(link, "_blank", "noopener")}
                  data-track="Link maker: Try it"
                >
                  Try it
                </button>
              </div>
            )}
          </div>
        </div>

        {/* One short line for a screen reader, not the whole address again at every letter. */}
        <p className="sr-only" role="status">
          {link ? "Your link and QR code are ready." : ""}
        </p>
        <div className={s.side}>
          {svg ? (
            // A picture, not markup: in an app's own browser, where saving a file does nothing, pressing it works.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className={s.qr}
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`}
              alt="QR code that opens your WhatsApp link"
            />
          ) : (
            <div className={s.empty}>
              <Image src="/brand/whatsapp-glyph-green.svg" alt="" width={44} height={44} />
              <p>Type your number and the QR code draws itself.</p>
            </div>
          )}
          {svg && (
            <>
              <div className={s.acts}>
                <button type="button" onClick={png} data-track="Link maker: QR as PNG">
                  Save as PNG
                </button>
                <button
                  type="button"
                  onClick={() => save(new Blob([svg], { type: "image/svg+xml" }), "whatsapp-qr.svg")}
                  data-track="Link maker: QR as SVG"
                >
                  SVG for print
                </button>
              </div>
              <p className={s.hint}>Nothing saved? Press and hold the code, or take a screenshot.</p>
              {shown && dense(shown) && (
                <p className={s.hint}>
                  A shorter message makes a simpler code, which scans from further away.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
