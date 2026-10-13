import { AdoptionAgents } from "./adoption-agents";
import { AdoptionHero } from "./adoption-hero";
import { AdoptionMentor } from "./adoption-mentor";
import { AdoptionPillars } from "./adoption-pillars";
import { AdoptionProgram } from "./adoption-program";
import { AdoptionRoutes } from "./adoption-routes";
import { AdoptionVision } from "./adoption-vision";
import { ProductFrame } from "../shared/product-frame";

export function AiAdoptionView() {
  return (
    <ProductFrame>
      <AdoptionHero />
      <AdoptionPillars />
      <AdoptionRoutes />
      <AdoptionMentor />
      <AdoptionAgents />
      <AdoptionVision />
      <AdoptionProgram />
    </ProductFrame>
  );
}
