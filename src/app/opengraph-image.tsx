import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

export const alt = "DPULSE AI — Physical AI robots, built end to end";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public", "logo-dark.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f6f3ee",
          gap: 48,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo}`} height={200} alt="" />
        <div style={{ fontSize: 52, color: "#161514", letterSpacing: -1 }}>
          We build the robots, and the minds inside them.
        </div>
        <div style={{ width: 120, height: 6, background: "#1f4fd1", borderRadius: 3 }} />
      </div>
    ),
    size,
  );
}
