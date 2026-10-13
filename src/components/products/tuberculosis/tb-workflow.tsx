import { TB_FLOW } from "@/content/clinical-vision";

import { ProductBlock, ProductIntro } from "../shared/product-frame";

export function TbWorkflow() {
  return (
    <ProductBlock id="pacs">
      <ProductIntro
        kicker="Flujo clínico"
        title="Integración con infraestructura hospitalaria"
        description="Del equipo de imagen al expediente firmado, sin salir del PACS."
      />
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {TB_FLOW.map((step) => (
          <li
            key={step.step}
            className="rounded-[24px] border border-[#eceae6] bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#be185d] uppercase">
              {step.step}
            </p>
            <h3 className="mt-3 text-[17px] font-bold text-[#0a0f1d]">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525a6c]">{step.description}</p>
          </li>
        ))}
      </ol>
    </ProductBlock>
  );
}
