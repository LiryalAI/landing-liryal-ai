import type { Metadata } from "next";

import { AiAdoptionView } from "@/components/products/ai-adoption/adoption-view";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "AI Adoption Platform",
  description:
    "Ecosistema de aprendizaje acelerado para que la adopción de IA sea práctica, continua y medible: e-learning, AI Mentor y Agent Gallery.",
  path: "/productos/ai-adoption-platform",
});

export default function AiAdoptionPage() {
  return <AiAdoptionView />;
}
