import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { DisplayHeading } from "@/components/typography/display-heading";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Reconocimiento de Anemia con IA",
  description:
    "Producto SaaS de Liryal para análisis hematológico asistido por inteligencia artificial.",
  path: "/productos/reconocimiento-anemia",
});

export default function AnemiaPage() {
  return (
    <Section variant="light" className="min-h-[60vh] pt-24">
      <Container>
        <DisplayHeading>Reconocimiento de Anemia con IA</DisplayHeading>
      </Container>
    </Section>
  );
}
