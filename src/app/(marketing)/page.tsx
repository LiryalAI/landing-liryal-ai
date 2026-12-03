import type { Metadata } from "next";

import { HeroHome } from "@/components/sections/home/hero-home";
import { ScrollProgress } from "@/components/sections/home/scroll-progress";
import { QuickLinks } from "@/components/sections/home/quick-links";
import { SolutionsShowcase } from "@/components/sections/home/solutions-showcase";
import { Impact } from "@/components/sections/home/impact";
import { Platform } from "@/components/sections/home/platform";
import { ValueLines } from "@/components/sections/home/value-lines";
import { DeepAi } from "@/components/sections/home/deep-ai";
import { TrustBar } from "@/components/sections/home/trust-bar";
import { CaseStudies } from "@/components/sections/home/case-studies";
import { Testimonials } from "@/components/sections/home/testimonials";
import { Faq } from "@/components/sections/home/faq";
import { CtaFinal } from "@/components/sections/home/cta-final";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Consultora de software",
  description:
    "Liryal: desarrollo de software a medida, IA en producción y productos digitales para empresas que quieren crecer con tecnología.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="bg-navy overflow-x-clip text-white">
      <ScrollProgress />
      <HeroHome />
      <QuickLinks />
      <SolutionsShowcase />
      <Impact />
      <Platform />
      <ValueLines />
      <DeepAi />
      <TrustBar />
      <CaseStudies />
      <Testimonials />
      <Faq />
      <CtaFinal />
    </div>
  );
}
