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

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "es_ES",
      siteName: "Liryal",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
