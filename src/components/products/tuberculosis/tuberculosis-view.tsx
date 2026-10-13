import { TbEcosystem } from "./tb-ecosystem";
import { TbHero } from "./tb-hero";
import { TbPilot } from "./tb-pilot";
import { TbWorkflow } from "./tb-workflow";
import { TbWorkstation } from "./tb-workstation";
import { ProductFrame } from "../shared/product-frame";

export function TuberculosisView() {
  return (
    <ProductFrame>
      <TbHero />
      <TbWorkstation />
      <TbEcosystem />
      <TbWorkflow />
      <TbPilot />
    </ProductFrame>
  );
}
