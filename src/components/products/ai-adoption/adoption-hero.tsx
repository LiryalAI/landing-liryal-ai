import { DisplayHeading } from "@/components/typography/display-heading";
import { ADOPTION_PAGE } from "@/content/ai-adoption";

import { AdoptionOrbit } from "./adoption-orbit";
import { ProductRouteLink, WhatsappCta } from "../shared/product-actions";
import { ProductBlock, SectionKicker } from "../shared/product-frame";

export function AdoptionHero() {
  return (
    <ProductBlock className="pt-12 pb-4 md:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div>
          <SectionKicker>Programa AI Superpowers</SectionKicker>
          <DisplayHeading className="mt-5 text-[2.7rem] leading-[1.02] font-bold text-[#0a0f1d] sm:text-6xl md:text-[3.5rem]">
            AI Adoption
            <span className="mt-1 block">Platform</span>
          </DisplayHeading>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525a6c] sm:text-lg">
            El ecosistema de aprendizaje acelerado para que la adopción de IA sea
            práctica, continua y medible dentro de tu organización e institución
            médica.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsappCta message="Hola, quiero una demostración de AI Adoption Platform.">
              Solicitar demostración
            </WhatsappCta>
            <ProductRouteLink href={ADOPTION_PAGE.visionHref}>
              Visión computarizada
            </ProductRouteLink>
          </div>
        </div>
        <AdoptionOrbit />
      </div>
    </ProductBlock>
  );
}
