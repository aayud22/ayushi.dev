import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { JOB_TITLE, OG_IMAGE } from "@/lib/site";

export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

// To use a real photo, change this path to a square JPG or PNG in public/images.
const PICTURE = "public/images/hero_banner.jpg";

export default async function OpenGraphImage() {
  const picture = await readFile(join(process.cwd(), PICTURE), "base64");
  const mime = PICTURE.endsWith(".png") ? "image/png" : "image/jpeg";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 64px",
          background: "#ffffff",
          color: "#000000",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -3 }}>
            Ayushi Diyora
          </div>
          <div style={{ marginTop: 24, fontSize: 44, color: "#475569" }}>
            {JOB_TITLE}
          </div>
          <div style={{ marginTop: 16, fontSize: 28, color: "#475569" }}>
            React, Next.js, Node.js, TypeScript
          </div>
        </div>
        <img
          alt=""
          width={470}
          height={470}
          src={`data:${mime};base64,${picture}`}
          style={{ objectFit: "cover" }}
        />
      </div>
    ),
    size,
  );
}
