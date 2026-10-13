import { TB_FINDINGS, TB_STUDY } from "@/content/clinical-vision";
import { cn } from "@/lib/utils";

import { ProductBlock, ProductIntro } from "../shared/product-frame";

const scoreClass = {
  critical: "bg-[#fff1f5] text-[#be185d]",
  warning: "bg-[#fff7ed] text-[#b45309]",
  ok: "bg-[#ecfdf5] text-[#059669]",
} as const;

export function TbWorkstation() {
  return (
    <ProductBlock id="visor">
      <ProductIntro
        kicker="Visor en tiempo real"
        title="Estación de diagnóstico radiológico asistido"
        description="Entorno de alta resolución: detección automática de cavidades y opacidades tisulares."
      />

      <div className="mt-8 overflow-hidden rounded-[28px] bg-[#0c1222] shadow-[0_24px_60px_rgba(10,15,29,0.18)]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/10 px-4 py-3 font-mono text-[11px] text-[#94a3b8] sm:px-5">
          {TB_STUDY.map((item) => (
            <p key={item.label}>
              {item.label}: <span className="font-bold text-white">{item.value}</span>
            </p>
          ))}
          <p className="ml-auto inline-flex items-center gap-2 font-bold text-[#34d399]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#34d399]" aria-hidden />
            Motor Liryal v4 activo
          </p>
          <p>Latencia: 1.82s</p>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)]">
          <div className="relative min-h-72 bg-black lg:min-h-[460px]">
            <div
              className="absolute inset-6 rounded-2xl border border-white/8 bg-[radial-gradient(circle_at_50%_45%,#1a2438,transparent_58%)]"
              aria-hidden
            />
            <p className="absolute bottom-4 left-5 font-mono text-[11px] tracking-widest text-white/35 uppercase">
              Viewport DICOM
            </p>
          </div>

          <div className="bg-[#f7f6f4] p-4 sm:p-5">
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#8a92a3] uppercase">
              Pre-informe clínico automatizado
            </p>
            <ul className="mt-3 flex flex-col gap-3">
              {TB_FINDINGS.map((finding) => (
                <li
                  key={finding.title}
                  className="rounded-2xl border border-[#eceae6] bg-white px-4 py-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[15px] font-bold text-[#0a0f1d]">{finding.title}</h3>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold",
                        scoreClass[finding.tone],
                      )}
                    >
                      {finding.score}
                    </span>
                  </div>
                  {finding.lines.map((line) => (
                    <p key={line} className="mt-1.5 text-xs leading-relaxed text-[#525a6c]">
                      {line}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#0a0f1d] text-sm font-bold text-white">
              Validar pre-informe (firma especialista)
              <span aria-hidden>✓</span>
            </div>
          </div>
        </div>
      </div>
    </ProductBlock>
  );
}
