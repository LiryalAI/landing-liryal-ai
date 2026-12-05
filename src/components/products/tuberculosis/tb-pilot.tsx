import { Kinetic } from "@/components/animations/kinetic";
import { DemoRequestBar } from "../shared/demo-request-bar";
import { ProductBlock, SectionKicker } from "../shared/product-frame";

export function TbPilot() {
  return (
    <ProductBlock className="pt-4 pb-20">
      <div className="rounded-[32px] border border-[#9cc8ff]/15 bg-[#070f20] px-6 py-12 text-center shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)] md:px-16 md:py-16">
        <SectionKicker>Piloto clínico</SectionKicker>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-light tracking-tight text-balance text-white sm:text-4xl">
          <Kinetic>Incorpora visión de IA en tu red de salud</Kinetic>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#9aa8c7]">
          Coordina una prueba de concepto en tu centro médico o laboratorio para
          evaluar la reducción de tiempos de espera con casos reales.
        </p>
        <DemoRequestBar
          placeholder="correo@institucion-salud.pe"
          action="Solicitar demo"
          message="Hola, quiero solicitar una demo del piloto clínico de diagnóstico de Liryal."
        />
      </div>
    </ProductBlock>
  );
}
