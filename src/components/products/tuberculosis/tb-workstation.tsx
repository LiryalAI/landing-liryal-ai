import Image from "next/image";

import { TB_FINDINGS, TB_STUDY } from "@/content/clinical-vision";
import { cn } from "@/lib/utils";

import { ProductBlock, ProductIntro } from "../shared/product-frame";

const scoreClass = {
  critical: "bg-[#1f6fe5]/12 text-[#6cc4ff]",
  warning: "bg-amber-500/10 text-amber-300",
  ok: "bg-emerald-500/10 text-emerald-400",
} as const;

export function TbWorkstation() {
  return (
    <ProductBlock id="visor">
      <ProductIntro
        kicker="Visor en tiempo real"
        title="Estación de diagnóstico radiológico asistido"
        description="Entorno de alta resolución: detección automática de cavidades y opacidades tisulares."
      />

      <figure className="mt-8 overflow-hidden rounded-[28px] border border-[#9cc8ff]/15 bg-[#070f20] shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#9cc8ff]/15 bg-[#050b1a] px-4 py-3 font-mono text-[11px] text-[#9aa8c7] sm:px-5">
          {TB_STUDY.map((item) => (
            <p key={item.label}>
              {item.label}: <span className="font-bold text-white">{item.value}</span>
            </p>
          ))}
          <p className="ml-auto inline-flex items-center gap-2 font-bold text-emerald-400">
            <span className="size-1.5 animate-pulse rounded-full bg-[#34d399]" aria-hidden />
            Motor Liryal v4 activo
          </p>
        </div>

        <Image
          src="/products/visor-radiologico.jpg"
          alt="Visor radiológico con radiografía de tórax, mapa de atención ViT y regiones de atención marcadas"
          width={1024}
          height={587}
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="block h-auto w-full bg-[#0b0d10]"
        />

        <figcaption className="grid gap-3 border-t border-[#9cc8ff]/15 bg-[#050b1a] p-4 sm:grid-cols-3 sm:p-5">
          {TB_FINDINGS.map((finding) => (
            <div
              key={finding.title}
              className="rounded-2xl border border-[#9cc8ff]/15 bg-[#070f20] px-4 py-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-bold text-white">{finding.title}</h3>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold",
                    scoreClass[finding.tone],
                  )}
                >
                  {finding.score}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9aa8c7]">{finding.lines[0]}</p>
            </div>
          ))}
        </figcaption>
      </figure>
    </ProductBlock>
  );
}
