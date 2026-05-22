import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { DisplayHeading } from "@/components/typography/display-heading";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Reconocimiento de Tuberculosis con IA",
  description:
    "Producto SaaS de Liryal para apoyo al diagnóstico de tuberculosis con inteligencia artificial.",
  path: "/productos/reconocimiento-tuberculosis",
});

export default function TuberculosisPage() {
  return (
    <Section variant="light" className="min-h-[60vh] pt-24">
      <Container>
        <DisplayHeading>Reconocimiento de Tuberculosis con IA</DisplayHeading>
      </Container>
    </Section>
  );
}
