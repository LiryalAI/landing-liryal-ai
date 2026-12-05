import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { DisplayHeading } from "@/components/typography/display-heading";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: "Artículos sobre inteligencia artificial médica, diagnóstico asistido y salud digital.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <Section variant="light" className="min-h-[60vh] pt-24">
      <Container>
        <DisplayHeading>Blog</DisplayHeading>
      </Container>
    </Section>
  );
}
