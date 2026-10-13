import { DemoRequestBar } from "../shared/demo-request-bar";
import { ProductBlock, SectionKicker } from "../shared/product-frame";

export function TbPilot() {
  return (
    <ProductBlock className="pt-4 pb-20">
      <div className="rounded-[32px] border border-[#eceae6] bg-white px-6 py-12 text-center shadow-[0_10px_40px_rgba(15,23,42,0.04)] md:px-16 md:py-16">
        <SectionKicker>Piloto clínico</SectionKicker>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-balance text-[#0a0f1d] sm:text-4xl">
          Incorpora visión de IA en tu red de salud
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#525a6c]">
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
