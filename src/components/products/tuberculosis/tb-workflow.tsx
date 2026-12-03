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
            className="rounded-[24px] border border-[#9cc8ff]/15 bg-[#070f20] p-5 shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)]"
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#6cc4ff] uppercase">
              {step.step}
            </p>
            <h3 className="mt-3 text-[17px] font-bold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9aa8c7]">{step.description}</p>
          </li>
        ))}
      </ol>
    </ProductBlock>
  );
}
