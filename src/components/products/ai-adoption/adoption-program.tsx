import { DemoRequestBar } from "../shared/demo-request-bar";
import { ProductBlock, SectionKicker } from "../shared/product-frame";

export function AdoptionProgram() {
  return (
    <ProductBlock className="pt-4 pb-20">
      <div className="rounded-[32px] border border-[#eceae6] bg-white px-6 py-12 text-center shadow-[0_10px_40px_rgba(15,23,42,0.04)] md:px-16 md:py-16">
        <SectionKicker>Programa AI Superpowers</SectionKicker>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-balance text-[#0a0f1d] sm:text-4xl">
          Crea las condiciones para la adopción real
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#525a6c]">
          Agenda una sesión de diagnóstico para tu organización y descubre cómo el
          E-learning, el AI Mentor y nuestra Agent Gallery acelerarán la
          productividad y el diagnóstico visual.
        </p>
        <DemoRequestBar
          placeholder="correo@organizacion-salud.pe"
          action="Comenzar"
          message="Hola, quiero comenzar con AI Adoption Platform."
        />
      </div>
    </ProductBlock>
  );
}
