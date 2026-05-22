"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import { SplitText } from "@/components/animations/split-text";
import { Magnetic } from "@/components/animations/magnetic";
import { GridBg } from "@/components/effects/grid-bg";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/typography/eyebrow";
import { Prose } from "@/components/typography/prose";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap-config";

const CODE_LINES = [
  "const product = await build({",
  "  stack: ['Next.js', 'TypeScript', 'PostgreSQL'],",
  "  quality: 'production-ready',",
  "  timeline: '3-weeks-mvp',",
  "});",
  "deploy(product);",
];

const TECH_CHIPS = ["React", "Node.js", "AWS", "Docker", "PostgreSQL"];

export function HeroSoftware() {
  const codeRef = useRef<HTMLPreElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const pre = codeRef.current;
      if (pre) {
        const full = CODE_LINES.join("\n");
        pre.textContent = "";
        gsap.to(
          {},
          {
            duration: 2.5,
            ease: "none",
            onUpdate: function () {
              const progress = this.progress();
              const chars = Math.floor(full.length * progress);
              pre.textContent = full.slice(0, chars);
            },
          },
        );
      }

      if (chipsRef.current) {
        gsap.from(chipsRef.current.children, {
          opacity: 0,
          y: 20,
          stagger: 0.1,
          delay: 0.5,
          duration: 0.5,
        });
      }
    },
    { scope: codeRef },
  );

  return (
    <section className="relative min-h-[85svh] overflow-hidden bg-surface-dark pt-24 pb-16">
      <GridBg dark />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_20%,oklch(0.4_0.14_282/0.45),transparent)]" />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow dark className="mb-4">
              Desarrollo a medida
            </Eyebrow>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-on-dark sm:text-5xl md:text-6xl">
              <SplitText as="span" mode="words">
                Software a medida que impulsa tu negocio
              </SplitText>
            </h1>
            <Prose dark size="lg" muted className="mt-6">
              MVPs en semanas, plataformas enterprise en meses. Código limpio,
              arquitectura escalable y equipos que hablan tu idioma de negocio.
            </Prose>
            <div className="mt-8 flex flex-wrap gap-4">
              <Magnetic>
                <Button href="/contacto" size="lg">
                  Solicitar presupuesto
                </Button>
              </Magnetic>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur">
              <div className="flex gap-2 border-b border-white/10 px-4 py-3">
                <span className="size-3 rounded-full bg-red-400/80" />
                <span className="size-3 rounded-full bg-amber-400/80" />
                <span className="size-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-ink-on-dark/50">
                  product.ts
                </span>
              </div>
              <pre
                ref={codeRef}
                className="min-h-[180px] overflow-x-auto p-4 font-mono text-sm leading-relaxed text-accent-aqua"
              />
            </div>
            <div
              ref={chipsRef}
              className="mt-4 flex flex-wrap gap-2"
            >
              {TECH_CHIPS.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-ink-on-dark/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
