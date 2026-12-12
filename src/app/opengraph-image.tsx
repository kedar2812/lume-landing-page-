import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/** The picture shown when lumecrm.in is shared (SEO foundation 2026-12-12): the LUME mark as it is, and one line. */
export const alt = "LUME: lead management with WhatsApp built in";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const mark = await readFile(path.join(process.cwd(), "public", "lume-mark.png"));
  const src = `data:image/png;base64,${mark.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#f5f6f8",
        color: "#0a0c11",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse draws plain <img> only */}
        <img src={src} width={56} height={60} alt="" />
        <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>LUME</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1.04, maxWidth: 980 }}>
          Every lead answered while it&apos;s still warm.
        </span>
        <span style={{ fontSize: 32, color: "#4c525e", maxWidth: 960, lineHeight: 1.35 }}>
          Lead management with WhatsApp built in. LUME AI replies within your rules and books the call.
        </span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#5f6571" }}>
        <span>lumecrm.in</span>
        <span style={{ color: "#2a5bff", fontWeight: 600 }}>Book a demo</span>
      </div>
    </div>,
    size,
  );
}
