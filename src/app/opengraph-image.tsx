import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";
export const alt = "LV Engenharia: construção e gestão de obras em Goiânia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const bg = await readFile(path.join(process.cwd(), "public", "media", "og-bg.jpg"));
  const src = `data:image/jpeg;base64,${bg.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#15181B" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            background: "linear-gradient(90deg, rgba(21,24,27,0.94) 0%, rgba(21,24,27,0.78) 55%, rgba(21,24,27,0.5) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20, color: "#F8F8F6", fontSize: 30, letterSpacing: 6, fontWeight: 600 }}>
            <div style={{ display: "flex", width: 56, height: 2, background: "#B8945A" }} />
            LV ENGENHARIA
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", width: 560, height: 2, background: "#B8945A", marginBottom: 28 }} />
            <div style={{ display: "flex", color: "#F8F8F6", fontSize: 68, lineHeight: 1.08, fontWeight: 600, maxWidth: 900 }}>
              Construção e gestão de obras em Goiânia
            </div>
            <div style={{ display: "flex", color: "#A7A49E", fontSize: 28, marginTop: 24 }}>
              Residências, galpões, comércio, reformas e retrofit
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
