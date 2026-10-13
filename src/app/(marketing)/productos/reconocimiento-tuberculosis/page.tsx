import type { Metadata } from "next";

import { TuberculosisView } from "@/components/products/tuberculosis/tuberculosis-view";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Reconocimiento de Tuberculosis con IA",
  description:
    "Estación de diagnóstico radiológico asistido: triaje de tuberculosis, detección de opacidades e integración DICOM con PACS en menos de 30 segundos.",
  path: "/productos/reconocimiento-tuberculosis",
});

export default function TuberculosisPage() {
  return <TuberculosisView />;
}
