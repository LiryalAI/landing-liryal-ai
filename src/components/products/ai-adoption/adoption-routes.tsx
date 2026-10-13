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
              "rounded-[24px] border bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.03)]",
              featured ? "border-[#f3c6d6] ring-1 ring-[#be185d]/20" : "border-[#eceae6]",
            )}
          >
            <span
              className={cn(
                "inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide uppercase",
                featured ? "bg-[#fff1f5] text-[#be185d]" : "bg-[#f4f3f1] text-[#525a6c]",
              )}
            >
              {route.tag}
            </span>
            <h3 className="mt-3 text-[17px] font-bold text-[#0a0f1d]">{route.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525a6c]">{route.description}</p>
          </article>
          );
        })}
      </div>
    </ProductBlock>
  );
}
