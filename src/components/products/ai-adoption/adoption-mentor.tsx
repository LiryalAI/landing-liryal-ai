import { ADOPTION_MENTOR } from "@/content/ai-adoption";

import { ProductBlock, ProductIntro } from "../shared/product-frame";

export function AdoptionMentor() {
  return (
    <ProductBlock id="mentor">
      <ProductIntro
        kicker="Acompañamiento continuo"
        title="AI Mentor: adopción sostenida"
        description="Combina algoritmos de tutoría con especialistas humanos que aportan criterio y contexto institucional."
      />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {ADOPTION_MENTOR.map((item) => (
          <li
            key={item.title}
            className="rounded-[24px] border border-[#eceae6] bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.03)]"
          >
            <h3 className="text-base font-bold text-[#0a0f1d]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525a6c]">{item.description}</p>
          </li>
        ))}
      </ul>
    </ProductBlock>
  );
}
