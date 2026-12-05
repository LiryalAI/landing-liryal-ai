import type { Metadata } from "next";

import { HeroHome } from "@/components/sections/home/hero-home";
import { ScrollProgress } from "@/components/sections/home/scroll-progress";
import { QuickLinks } from "@/components/sections/home/quick-links";
import { SolutionsShowcase } from "@/components/sections/home/solutions-showcase";
import { Impact } from "@/components/sections/home/impact";
import { Platform } from "@/components/sections/home/platform";
import { ValueLines } from "@/components/sections/home/value-lines";
import { DeepAi } from "@/components/sections/home/deep-ai";
import { PointOfView } from "@/components/sections/home/point-of-view";
import { Evidence } from "@/components/sections/home/evidence";
import { TrustBar } from "@/components/sections/home/trust-bar";
import { CaseStudies } from "@/components/sections/home/case-studies";
import { Faq } from "@/components/sections/home/faq";
import { CtaFinal } from "@/components/sections/home/cta-final";
import { JsonLd } from "@/components/seo/json-ld";
import { FAQ_ITEMS } from "@/content/faq";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqJsonLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = buildMetadata({
  title: "Health Tech · Inteligencia artificial para la salud",
  description:
    "Liryal AI es una health tech especializada en salud: IA médica para detectar tuberculosis, cáncer de pulmón, tumores y anemia a tiempo.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="bg-navy overflow-x-clip text-white">
      <JsonLd data={faqJsonLd(FAQ_ITEMS)} />
      <ScrollProgress />
      <HeroHome />
      <QuickLinks />
      <SolutionsShowcase />
      <Impact />
      <Platform />
      <ValueLines />
      <DeepAi />
      <PointOfView />
      <Evidence />
      <TrustBar />
      <CaseStudies />
      <Faq />
      <CtaFinal />
    </div>
  );
}
