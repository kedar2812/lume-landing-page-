import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/**
 * The tab and home-screen icon: the LUME mark exactly as it is, fitted inside a small square. The file itself is
 * over a megabyte, far too much to send with every first visit.
 */
export async function iconImage(size: number, ground?: string): Promise<ImageResponse> {
  const mark = await readFile(path.join(process.cwd(), "public", "lume-mark.png"));
  const pad = ground ? 0.72 : 1;
  const h = Math.round(size * pad);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...(ground ? { background: ground } : {}),
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse draws plain <img> only */}
      <img
        src={`data:image/png;base64,${mark.toString("base64")}`}
        width={Math.round((h * 2309) / 2485)}
        height={h}
        alt=""
      />
    </div>,
    { width: size, height: size },
  );
}
