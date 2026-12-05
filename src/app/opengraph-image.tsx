import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { BRAND_NAME } from "@/lib/seo/constants";

export const alt = `${BRAND_NAME} AI — Health Tech · IA para la salud`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Imagen que aparece al compartir el enlace (WhatsApp, LinkedIn, X, Slack…).
 * Muestra el logo horizontal de Liryal AI sobre el fondo oscuro de la marca.
 */
export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/liryal-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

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
          background:
            "radial-gradient(circle at 50% 40%, #0b2a5e 0%, #05070d 70%)",
          color: "white",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={760} height={240} alt="" />
        <div
          style={{
            fontSize: 38,
            marginTop: 40,
            opacity: 0.85,
            letterSpacing: -0.5,
          }}
        >
          Health Tech · Inteligencia artificial para la salud
        </div>
      </div>
    ),
    { ...size },
  );
}
