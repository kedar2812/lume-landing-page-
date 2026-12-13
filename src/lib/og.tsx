import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG = { width: 1200, height: 630 };

/**
 * A sharing picture: the page's own object lit in the dark, its heading, and the mark exactly as it is. `art` is a
 * name from src/lib/og-art, the same pictures as public/art in a format this can draw.
 */
export async function ogImage({
  title,
  line,
  art = "engage",
}: {
  title: string;
  line: string;
  art?: string | null;
}): Promise<ImageResponse> {
  // Each path begins with a plain folder, so the build carries these two folders along and not the whole project.
  const [logo, picture] = await Promise.all([
    readFile(path.join(process.cwd(), "public", "lume-mark.png")),
    readFile(path.join(process.cwd(), "src", "lib", "og-art", `${art ?? "engage"}.jpg`)),
  ]);
  const mark = `data:image/png;base64,${logo.toString("base64")}`;
  const object = `data:image/jpeg;base64,${picture.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#03050d",
        color: "#f4f5f7",
        fontFamily: "sans-serif",
      }}
    >
      {/* eslint-disable @next/next/no-img-element -- ImageResponse draws plain <img> only */}
      <img
        src={object}
        width={520}
        height={630}
        alt=""
        style={{ position: "absolute", right: 0, top: 0, objectFit: "cover" }}
      />
      <div
        style={{
          position: "absolute",
          right: 380,
          top: 0,
          width: 150,
          height: 630,
          background: "linear-gradient(90deg, #03050d, rgba(3, 5, 13, 0))",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 740,
          height: 630,
          padding: "64px 0 64px 70px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={mark} width={50} height={54} alt="" />
          <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>LUME</span>
        </div>
        <span
          style={{
            fontSize: title.length > 62 ? 52 : title.length > 40 ? 60 : 72,
            fontWeight: 700,
            letterSpacing: -2.2,
            lineHeight: 1.06,
          }}
        >
          {title}
        </span>
        <span style={{ fontSize: 27, color: "#a9aeb8", lineHeight: 1.35 }}>{line}</span>
      </div>
    </div>,
    OG,
  );
}
