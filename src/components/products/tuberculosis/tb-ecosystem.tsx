import { TB_CAPABILITIES } from "@/content/clinical-vision";
import { cn } from "@/lib/utils";

import { ProductRouteLink } from "../shared/product-actions";
import { ProductBlock, ProductIntro } from "../shared/product-frame";

const tagClass = {
  rose: "bg-[#fff1f5] text-[#be185d]",
  sky: "bg-[#e0f2fe] text-[#0284c7]",
} as const;

export function TbEcosystem() {
  return (
    <ProductBlock id="soluciones">
      <ProductIntro
        kicker="Capacidades multimodales"
        title="Ecosistema clínico integral"
        description="Visión artificial y deep learning para redes de salud y clínicas privadas."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {TB_CAPABILITIES.map((item) => (
          <article
            key={item.title}
            className={cn(
              "flex flex-col rounded-[28px] border border-[#eceae6] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)]",
              item.wide && "lg:col-span-2",
            )}
          >
            <span
              className={cn(
                "w-fit rounded-full px-3 py-1 font-mono text-[11px] font-bold",
                tagClass[item.tone],
              )}
            >
              {item.tag}
            </span>
            <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#0a0f1d] sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#525a6c]">{item.description}</p>
            <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#f0eeea] pt-4">
              <p className="text-sm text-[#8a92a3]">{item.metricLabel}</p>
              {"href" in item && item.href ? (
                <ProductRouteLink href={item.href} variant="text">
                  {item.metric} ↗
                </ProductRouteLink>
              ) : (
                <p className="font-mono text-xl font-bold text-[#be185d]">{item.metric}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </ProductBlock>
  );
}
