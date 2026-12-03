import { ADOPTION_ROUTES } from "@/content/ai-adoption";
import { cn } from "@/lib/utils";

import { ProductBlock, ProductIntro } from "../shared/product-frame";

export function AdoptionRoutes() {
  return (
    <ProductBlock id="elearning">
      <ProductIntro
        kicker="E-learning aplicado"
        title="Rutas formativas especializadas"
        description="Combinación de fundamentos, práctica guiada y aplicación directa sobre tareas reales."
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {ADOPTION_ROUTES.map((route) => {
          const featured = "featured" in route && route.featured;
          return (
          <article
            key={route.title}
            className={cn(
              "rounded-[24px] border bg-[#070f20] p-5 shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)]",
              featured ? "border-[#6cc4ff]/30 ring-1 ring-[#1f6fe5]/20" : "border-[#9cc8ff]/15",
            )}
          >
            <span
              className={cn(
                "inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide uppercase",
                featured ? "bg-[#1f6fe5]/12 text-[#6cc4ff]" : "bg-[#050b1a] text-[#9aa8c7]",
              )}
            >
              {route.tag}
            </span>
            <h3 className="mt-3 text-[17px] font-bold text-white">{route.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9aa8c7]">{route.description}</p>
          </article>
          );
        })}
      </div>
    </ProductBlock>
  );
}
