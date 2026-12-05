import type { Metadata } from "next";

import { TuberculosisView } from "@/components/products/tuberculosis/tuberculosis-view";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, softwareProductJsonLd } from "@/lib/seo/jsonld";

const PATH = "/productos/reconocimiento-tuberculosis";
const TITLE = "Reconocimiento de Tuberculosis con IA";
const DESCRIPTION =
  "Estación de diagnóstico radiológico asistido: triaje de tuberculosis, detección de opacidades e integración DICOM con PACS en menos de 30 segundos.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function TuberculosisPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareProductJsonLd({
            name: TITLE,
            description: DESCRIPTION,
            url: PATH,
            category: "MedicalApplication",
            image: "/products/visor-radiologico.jpg",
          }),
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: TITLE, path: PATH },
          ]),
        ]}
      />
      <TuberculosisView />
    </>
  );
}
