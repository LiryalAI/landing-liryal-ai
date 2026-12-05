import { Kinetic } from "@/components/animations/kinetic";
import Image from "next/image";
import { Check } from "lucide-react";

import { ProductBlock } from "../shared/product-frame";

const points = [
  {
    title: "Triaje de tuberculosis en 30 segundos (RXtb):",
    text: "Segmentación automática de nódulos, cavitaciones y mapas Grad-CAM.",
  },
  {
    title: "Interoperabilidad PACS / RIS nativa:",
    text: "Protocolo estándar DICOM C-STORE.",
  },
];

export function AdoptionVision() {
  return (
    <ProductBlock id="vision">
      <div className="grid items-center gap-8 overflow-hidden rounded-[32px] border border-[#9cc8ff]/15 bg-[#070f20] p-6 shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)] lg:grid-cols-[1.15fr_0.85fr] lg:p-8">
        <div>
          <p className="inline-flex rounded-full bg-[#1f6fe5]/12 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#6cc4ff] uppercase">
            Liryal Vision Engine
          </p>
          <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-balance text-white sm:text-4xl">
            <Kinetic>Visión computarizada de grado médico e industrial</Kinetic>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#9aa8c7]">
            A diferencia de plataformas convencionales de texto, Liryal integra
            redes neuronales de visión profunda (CNNs y Vision Transformers) para
            analizar radiografías DICOM en menos de 3 segundos con 98.4% de
            sensibilidad.
          </p>
          <ul className="mt-6 flex flex-col gap-4">
            {points.map((point) => (
              <li key={point.title} className="flex gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#1f6fe5] text-white">
                  <Check className="size-3" aria-hidden />
                </span>
                <p className="text-sm leading-relaxed text-[#9aa8c7]">
                  <span className="font-bold text-white">{point.title}</span> {point.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#101828]">
          <Image
            src="/products/vision-clinician.png"
            alt="Radióloga revisando una radiografía de tórax en una estación de diagnóstico"
            fill
            sizes="(min-width: 1024px) 420px, 100vw"
            className="object-cover object-[68%_center]"
          />
          <div className="absolute bottom-4 left-4 rounded-2xl border border-[#9cc8ff]/20 bg-[#070f20]/80 px-3 py-2 shadow-lg backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold tracking-wide text-white">
              <span className="size-2 rounded-full bg-[#34d399]" aria-hidden />
              IA clínica certificada
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[#9aa8c7]">
              Sistema Liryal v4 en vivo
            </p>
          </div>
        </div>
      </div>
    </ProductBlock>
  );
}
