import { Kinetic } from "@/components/animations/kinetic";
import { DemoRequestBar } from "../shared/demo-request-bar";
import { ProductBlock, SectionKicker } from "../shared/product-frame";

export function AdoptionProgram() {
  return (
    <ProductBlock className="pt-4 pb-20">
      <div className="rounded-[32px] border border-[#9cc8ff]/15 bg-[#070f20] px-6 py-12 text-center shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)] md:px-16 md:py-16">
        <SectionKicker>Programa AI Superpowers</SectionKicker>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-light tracking-tight text-balance text-white sm:text-4xl">
          <Kinetic>Crea las condiciones para la adopción real</Kinetic>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#9aa8c7]">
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
