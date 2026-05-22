"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/typography/eyebrow";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap-config";

const CLIENTS = ["NovaPay", "MediScan", "RetailPro", "DataFlow", "CloudNine", "TechVentures"];

const KPIS = [
  { end: 20, suffix: "+", label: "Años de experiencia combinada" },
  { end: 100, suffix: "+", label: "Proyectos entregados" },
  { end: 98, suffix: "%", label: "Clientes satisfechos" },
  { end: 15, suffix: "+", label: "Industrias atendidas" },
];

export function TrustBar() {
  const kpiRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const nums = kpiRef.current?.querySelectorAll("[data-count]");
      nums?.forEach((el) => {
        const target = Number((el as HTMLElement).dataset.count);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            (el as HTMLElement).textContent = String(Math.round(obj.val));
          },
        });
      });
    },
    { scope: kpiRef },
  );

  return (
    <Section variant="light">
      <Container>
        <Reveal>
          <Eyebrow className="mb-8 text-center">Confían en nosotros</Eyebrow>
        </Reveal>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-60 grayscale">
          {CLIENTS.map((name) => (
            <span
              key={name}
              className="font-display text-lg font-semibold tracking-tight text-ink/40"
            >
              {name}
            </span>
          ))}
        </div>
        <div
          ref={kpiRef}
          className="mt-16 grid gap-8 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {KPIS.map((kpi) => (
            <div key={kpi.label} className="text-center lg:text-left">
              <p className="font-display text-4xl font-semibold text-brand">
                <span data-count={kpi.end}>0</span>
                {kpi.suffix}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{kpi.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
