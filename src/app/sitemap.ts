import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo/constants";

const routes = [
  "",
  "/servicios/desarrollo-de-software-a-medida",
  "/servicios/ia-y-automatizacion",
  "/productos/reconocimiento-tuberculosis",
  "/productos/reconocimiento-anemia",
  "/productos/ai-adoption-platform",
  "/nosotros",
  "/blog",
  "/contacto",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: "2026-01-01",
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
