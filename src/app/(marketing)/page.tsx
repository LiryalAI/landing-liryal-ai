import type { Metadata } from "next";

import { HeroHome } from "@/components/sections/home/hero-home";
import { TrustBar } from "@/components/sections/home/trust-bar";
import { ServicesGrid } from "@/components/sections/home/services-grid";
import { Process } from "@/components/sections/home/process";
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
    <>
      <HeroHome />
      <TrustBar />
      <ServicesGrid />
      <Process />
      <CaseStudies />
      <Testimonials />
      <Faq />
      <CtaFinal />
    </>
  );
}
