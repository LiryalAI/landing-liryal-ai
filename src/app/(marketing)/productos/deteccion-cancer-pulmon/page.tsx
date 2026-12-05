import type { Metadata } from "next";

import { LungCancerView } from "@/components/products/lung-cancer/lung-cancer-view";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, softwareProductJsonLd } from "@/lib/seo/jsonld";

const PATH = "/productos/deteccion-cancer-pulmon";
const TITLE = "Detección temprana de cáncer de pulmón con IA";
const DESCRIPTION =
  "Visión computacional que señala nódulos sospechosos en radiografías de tórax y prioriza los casos para revisión del especialista. Respaldado por investigación publicada.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function LungCancerPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareProductJsonLd({
            name: TITLE,
            description: DESCRIPTION,
            url: PATH,
            category: "MedicalApplication",
            image: "/products/rx-torax.webp",
          }),
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: TITLE, path: PATH },
          ]),
        ]}
      />
      <LungCancerView />
    </>
  );
}
