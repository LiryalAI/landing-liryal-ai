import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { DisplayHeading } from "@/components/typography/display-heading";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contacto",
  description: "Hablemos sobre tu proyecto. Agenda una conversación con Liryal.",
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <Section variant="light" className="min-h-[60vh] pt-24">
      <Container>
        <DisplayHeading>Hablemos</DisplayHeading>
      </Container>
    </Section>
  );
}
