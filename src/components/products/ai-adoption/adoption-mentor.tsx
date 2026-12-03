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
            className="rounded-[24px] border border-[#9cc8ff]/15 bg-[#070f20] p-5 shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)]"
          >
            <h3 className="text-base font-bold text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9aa8c7]">{item.description}</p>
          </li>
        ))}
      </ul>
    </ProductBlock>
  );
}
