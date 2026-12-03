import { TB_CAPABILITIES } from "@/content/clinical-vision";
import { cn } from "@/lib/utils";

import { ProductRouteLink } from "../shared/product-actions";
import { ProductBlock, ProductIntro } from "../shared/product-frame";

const tagClass = {
  rose: "bg-[#1f6fe5]/12 text-[#6cc4ff]",
  sky: "bg-sky-500/10 text-sky-300",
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
              "flex flex-col rounded-[28px] border border-[#9cc8ff]/15 bg-[#070f20] p-6 shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)]",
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
            <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-white sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#9aa8c7]">{item.description}</p>
            <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#9cc8ff]/15 pt-4">
              <p className="text-sm text-[#9aa8c7]">{item.metricLabel}</p>
              {"href" in item && item.href ? (
                <ProductRouteLink href={item.href} variant="text">
                  {item.metric} ↗
                </ProductRouteLink>
              ) : (
                <p className="font-mono text-xl font-bold text-[#6cc4ff]">{item.metric}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </ProductBlock>
  );
}
