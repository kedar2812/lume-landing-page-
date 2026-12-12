import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG = { width: 1200, height: 630 };

/** A sharing picture in LUME's look: the mark exactly as it is, the page's own heading, one line. */
export async function ogImage({ title, line }: { title: string; line: string }): Promise<ImageResponse> {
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
        <span
          style={{
            fontSize: title.length > 52 ? 62 : 76,
            fontWeight: 700,
            letterSpacing: -2.5,
            lineHeight: 1.06,
            maxWidth: 1020,
          }}
        >
          {title}
        </span>
        <span style={{ fontSize: 32, color: "#4c525e", maxWidth: 960, lineHeight: 1.35 }}>{line}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#5f6571" }}>
        <span>lumecrm.in</span>
        <span style={{ color: "#2a5bff", fontWeight: 600 }}>Book a demo</span>
      </div>
    </div>,
    OG,
  );
}
