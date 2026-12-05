import type { Metadata } from "next";

import { AnemiaView } from "@/components/products/anemia/anemia-view";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Detección de anemia con IA en frotis de sangre",
  description:
    "IA de Liryal que analiza el frotis de sangre periférica, identifica esferocitos, eliptocitos, esquistocitos y otras células, y ayuda a orientar el tipo de anemia.",
  path: "/productos/reconocimiento-anemia",
});

export default function AnemiaPage() {
  return <AnemiaView />;
}
