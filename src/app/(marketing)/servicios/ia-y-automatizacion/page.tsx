import type { Metadata } from "next";

import { HeroAi } from "@/components/sections/ia-automatizacion/hero-ai";
import { UseCases } from "@/components/sections/ia-automatizacion/use-cases";
import { AiStack } from "@/components/sections/ia-automatizacion/ai-stack";
import { BeforeAfter } from "@/components/sections/ia-automatizacion/before-after";
import { AiTimeline } from "@/components/sections/ia-automatizacion/timeline";
import { AiCta } from "@/components/sections/ia-automatizacion/cta";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "IA y Automatización",
  description:
    "Agentes de IA, RAG, automatización y visión computacional en producción. Liryal implementa IA con impacto medible.",
  path: "/servicios/ia-y-automatizacion",
});

export default function IaAutomatizacionPage() {
  const jsonLd = serviceJsonLd({
    name: "IA y Automatización",
    description:
      "Modelos, agentes y flujos automatizados desplegados en producción con observabilidad y KPIs.",
    url: "/servicios/ia-y-automatizacion",
  });

  return (
    <>
      <JsonLd
        data={[
          jsonLd,
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "IA y Automatización", path: "/servicios/ia-y-automatizacion" },
          ]),
        ]}
      />
      <HeroAi />
      <UseCases />
      <AiStack />
      <BeforeAfter />
      <AiTimeline />
      <AiCta />
    </>
  );
}
