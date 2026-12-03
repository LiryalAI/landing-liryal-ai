import { ADOPTION_PILLARS } from "@/content/ai-adoption";
import { cn } from "@/lib/utils";

import { ProductBlock, ProductIntro } from "../shared/product-frame";

const toneClass = {
  rose: "bg-[#1f6fe5]",
  sky: "bg-[#0284c7]",
  green: "bg-[#059669]",
} as const;

export function AdoptionPillars() {
  return (
    <ProductBlock id="plataforma">
      <ProductIntro
        kicker="La plataforma"
        title="Aprendizaje aplicado, continuo y medible"
        description="Integra formación por rol, acompañamiento con especialistas humanos, agentes autónomos y visibilidad en tiempo real sobre el avance y retorno de inversión de tu equipo."
      />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {ADOPTION_PILLARS.map((pillar) => (
          <article
            key={pillar.title}
            className="rounded-[28px] border border-[#9cc8ff]/15 bg-[#070f20] p-6 shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)]"
          >
            <span
              className={cn(
                "grid size-10 place-items-center rounded-full font-mono text-lg font-bold text-white",
                toneClass[pillar.tone],
              )}
            >
              {pillar.index}
            </span>
            <h3 className="mt-5 text-xl font-bold text-white">{pillar.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9aa8c7]">{pillar.description}</p>
          </article>
        ))}
      </div>
    </ProductBlock>
  );
}
