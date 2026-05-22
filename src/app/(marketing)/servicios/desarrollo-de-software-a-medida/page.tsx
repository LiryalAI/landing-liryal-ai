import type { Metadata } from "next";

import { HeroSoftware } from "@/components/sections/desarrollo-software/hero-software";
import { TechStack } from "@/components/sections/desarrollo-software/tech-stack";
import { Deliverables } from "@/components/sections/desarrollo-software/deliverables";
import { Workflow } from "@/components/sections/desarrollo-software/workflow";
import { PricingModels } from "@/components/sections/desarrollo-software/pricing-models";
import { SoftwareCta } from "@/components/sections/desarrollo-software/cta";
import { buildMetadata } from "@/lib/seo/metadata";
import { serviceJsonLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = buildMetadata({
  title: "Desarrollo de software a medida",
  description:
    "Desarrollo de software personalizado, MVPs en semanas y plataformas escalables. Liryal — consultora de software.",
  path: "/servicios/desarrollo-de-software-a-medida",
});

export default function DesarrolloSoftwarePage() {
  const jsonLd = serviceJsonLd({
    name: "Desarrollo de software a medida",
    description:
      "Productos y plataformas digitales construidos con arquitectura escalable y entregas iterativas.",
    url: "/servicios/desarrollo-de-software-a-medida",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSoftware />
      <TechStack />
      <Deliverables />
      <Workflow />
      <PricingModels />
      <SoftwareCta />
    </>
  );
}
