import type { MetadataRoute } from "next";

import { BRAND_NAME, DEFAULT_DESCRIPTION } from "@/lib/seo/constants";

const ICON_SIZES = [48, 72, 96, 144, 192, 256, 384, 512] as const;

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_NAME} — Consultora de software`,
    short_name: BRAND_NAME,
    description: DEFAULT_DESCRIPTION,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#020617",
    lang: "es",
    icons: [
      ...ICON_SIZES.map((size) => ({
        src: `/icons/icon-${size}.png`,
        sizes: `${size}x${size}`,
        type: "image/png",
        purpose: "any" as const,
      })),
      ...([192, 512] as const).map((size) => ({
        src: `/icons/icon-maskable-${size}.png`,
        sizes: `${size}x${size}`,
        type: "image/png",
        purpose: "maskable" as const,
      })),
    ],
  };
}
