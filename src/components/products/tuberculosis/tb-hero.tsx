import { DisplayHeading } from "@/components/typography/display-heading";
import { TB_METRICS, TB_PAGE } from "@/content/clinical-vision";
import { cn } from "@/lib/utils";

import { ProductRouteLink, WhatsappCta } from "../shared/product-actions";
import { ProductBlock, SectionKicker } from "../shared/product-frame";

const toneClass = {
  ink: "text-[#0a0f1d]",
  rose: "text-[#be185d]",
  green: "text-[#059669]",
} as const;

export function TbHero() {
  return (
    <ProductBlock className="relative overflow-hidden pt-12 pb-6 md:pt-20">
      <div
        className="pointer-events-none absolute top-0 left-1/2 size-80 -translate-x-1/2 rounded-full bg-[#fde7ef] blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <SectionKicker>Plataforma médica y visión clínica</SectionKicker>
        <DisplayHeading className="mt-6 text-[2.6rem] leading-[1.05] font-bold text-[#0a0f1d] sm:text-6xl md:text-[4rem]">
          Inteligencia artificial para diagnóstico clínico
        </DisplayHeading>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525a6c] sm:text-lg">
          Aceleramos el triaje radiológico, la detección temprana y la microscopía
          digital para hospitales y centros de salud en LATAM en menos de 30
          segundos.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsappCta message="Hola, quiero una demostración de la estación de diagnóstico clínico de Liryal.">
            Solicitar demostración
          </WhatsappCta>
          <ProductRouteLink href={TB_PAGE.adoptionHref}>Explorar Platform</ProductRouteLink>
        </div>
      </div>

      <dl className="relative mt-12 grid grid-cols-2 gap-y-8 rounded-[28px] border border-[#eceae6] bg-white px-6 py-8 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:px-8 lg:grid-cols-4">
        {TB_METRICS.map((metric, index) => (
          <div
            key={metric.label}
            className={cn(
              "px-1 lg:px-6",
              index > 0 && "lg:border-l lg:border-[#eceae6]",
            )}
          >
            <dt className="sr-only">{metric.label}</dt>
            <dd
              className={cn(
                "font-display text-3xl font-bold tracking-tight sm:text-4xl",
                toneClass[metric.tone],
              )}
            >
              {metric.value}
            </dd>
            <p className="mt-1 text-sm text-[#525a6c]">{metric.label}</p>
          </div>
        ))}
      </dl>
    </ProductBlock>
  );
}
