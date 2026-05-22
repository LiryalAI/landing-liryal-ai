import { ImageResponse } from "next/og";

import { BRAND_NAME } from "@/lib/seo/constants";

export const alt = `${BRAND_NAME} — Consultora de software`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(160deg, #0A0F1F 0%, #1a1f3a 50%, #0A0F1F 100%)",
          color: "white",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            background: "linear-gradient(90deg, #5B5BF5, #22D3EE)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {BRAND_NAME}
        </div>
        <div style={{ fontSize: 36, marginTop: 24, opacity: 0.9 }}>
          Consultora de software · IA en producción
        </div>
      </div>
    ),
    { ...size },
  );
}
