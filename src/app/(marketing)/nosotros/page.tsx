import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { DisplayHeading } from "@/components/typography/display-heading";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Nosotros",
  description: "Conoce al equipo y la misión de Liryal AI, health tech especializada en salud.",
  path: "/nosotros",
});

export default function NosotrosPage() {
  return (
    <Section variant="light" className="min-h-[60vh] pt-24">
      <Container>
        <DisplayHeading>Nosotros</DisplayHeading>
      </Container>
    </Section>
  );
}
