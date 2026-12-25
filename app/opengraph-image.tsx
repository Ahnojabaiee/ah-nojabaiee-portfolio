import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";
export const alt = `${siteConfig.nameEn} — Front-end Developer & Technical SEO`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090b10",
          color: "#eef2f9",
          padding: "64px",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: 28, fontWeight: 700 }}>
          <span style={{ color: "#b7f36b" }}>AH.NOJABAIEE</span>
          <span style={{ color: "#475569" }}>|</span>
          <span style={{ color: "#94a0b8", fontSize: 22 }}>FRONT-END × TECHNICAL SEO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05 }}>
            {siteConfig.nameEn}
          </div>
          <div style={{ fontSize: 30, color: "#94a0b8", maxWidth: "900px" }}>
            Building fast React &amp; Next.js interfaces that rank on Google.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", fontSize: 20, color: "#b7f36b" }}>
          <span>Next.js 15</span>
          <span>·</span>
          <span>Technical SEO</span>
          <span>·</span>
          <span>Bilingual EN / FA</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
