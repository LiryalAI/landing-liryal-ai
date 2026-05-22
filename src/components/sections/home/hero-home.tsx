"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import { SplitText } from "@/components/animations/split-text";
import { Magnetic } from "@/components/animations/magnetic";
import { ParticleNetwork } from "@/components/effects/particle-network";
import { GridBg } from "@/components/effects/grid-bg";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/typography/eyebrow";
import { Prose } from "@/components/typography/prose";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap-config";

const METRICS = [
  { value: "20+", label: "Proyectos" },
  { value: "100+", label: "Clientes" },
  { value: "98%", label: "Satisfacción" },
  { value: "3 sem", label: "MVP típico" },
];

export function HeroHome() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      if (canvasWrapRef.current) {
        gsap.to(canvasWrapRef.current, {
          y: 80,
          opacity: 0.6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-surface-dark pt-16"
    >
      <div ref={canvasWrapRef} className="absolute inset-0">
        <ParticleNetwork />
        <GridBg dark />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,oklch(0.35_0.12_282/0.5),transparent)]" />
      </div>

      <Container className="relative z-10 py-20 md:py-28">
        <Eyebrow dark className="mb-6">
          Consultora de software
        </Eyebrow>

        <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink-on-dark sm:text-5xl md:text-6xl lg:text-7xl">
          <SplitText as="span" mode="words" className="block">
            Construimos software que convierte
          </SplitText>{" "}
          <span className="text-gradient-brand">ideas en negocio</span>
        </h1>

        <Prose dark size="lg" muted className="mt-6 max-w-xl">
          Desarrollo a medida, IA en producción y productos digitales. Sin demos que
          no escalan — solo tecnología que aporta valor desde el primer sprint.
        </Prose>

        <div className="mt-10 flex flex-wrap gap-4">
          <Magnetic>
            <Button href="/contacto" size="lg">
              Hablemos
            </Button>
          </Magnetic>
          <Button href="/servicios/desarrollo-de-software-a-medida" variant="outline" size="lg">
            Ver servicios
          </Button>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 sm:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label}>
              <dt className="font-display text-2xl font-semibold text-ink-on-dark md:text-3xl">
                {m.value}
              </dt>
              <dd className="mt-1 font-mono text-xs tracking-wider text-ink-on-dark/55 uppercase">
                {m.label}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
