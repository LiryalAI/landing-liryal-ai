import type { Metadata } from "next";

import { DEFAULT_DESCRIPTION, DEFAULT_OG, SITE_URL } from "./constants";

type BuildMetadataArgs = {
  title: string;
  description?: string;
  path: string;
  ogImage?: string;
};

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  ogImage,
}: BuildMetadataArgs): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = ogImage ?? DEFAULT_OG;
  const socialTitle = `${title} — Liryal AI`;
  const ogImages = [
    { url: image, width: 1200, height: 630, alt: "Liryal AI — Health Tech · IA para la salud" },
  ];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      type: "website",
      locale: "es_PE",
      siteName: "Liryal AI",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
