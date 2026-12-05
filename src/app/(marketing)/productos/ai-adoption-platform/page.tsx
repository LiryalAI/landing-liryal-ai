import type { Metadata } from "next";

import { AiAdoptionView } from "@/components/products/ai-adoption/adoption-view";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, softwareProductJsonLd } from "@/lib/seo/jsonld";

const PATH = "/productos/ai-adoption-platform";
const TITLE = "AI Adoption Platform";
const DESCRIPTION =
  "Ecosistema de aprendizaje acelerado para que la adopción de IA sea práctica, continua y medible: e-learning, AI Mentor y Agent Gallery.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function AiAdoptionPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareProductJsonLd({
            name: TITLE,
            description: DESCRIPTION,
            url: PATH,
            category: "EducationalApplication",
          }),
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: TITLE, path: PATH },
          ]),
        ]}
      />
      <AiAdoptionView />
    </>
  );
}
