"use client";

import { SplitText } from "@/components/animations/split-text";
import { Magnetic } from "@/components/animations/magnetic";
import { SplineScene } from "@/components/effects/spline-scene";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/typography/eyebrow";
import { Prose } from "@/components/typography/prose";
import { COMPANY } from "@/content/company";

export function HeroAi() {
  return (
    <section className="relative min-h-[90svh] overflow-hidden bg-surface-dark pt-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_80%_30%,oklch(0.45_0.18_282/0.5),transparent)]" />

      <Container className="relative z-10 pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow dark className="mb-4">
              IA y Automatización
            </Eyebrow>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-on-dark sm:text-5xl md:text-6xl">
              <SplitText as="span" mode="words">
                IA en producción.
              </SplitText>{" "}
              <span className="text-gradient-brand">No en demos.</span>
            </h1>
            <Prose dark size="lg" muted className="mt-6">
              Agentes, RAG, visión computacional y automatización de procesos.
              Modelos desplegados, monitoreados y alineados a KPIs de negocio.
            </Prose>
            <div className="mt-8 flex flex-wrap gap-4">
              <Magnetic>
                <Button href="/contacto" size="lg">
                  Quiero IA en producción
                </Button>
              </Magnetic>
            </div>
          </div>
          <div className="relative aspect-square max-h-[480px] w-full overflow-hidden rounded-2xl border border-white/10 lg:max-h-none">
            <SplineScene scene={COMPANY.splineSceneUrl} />
          </div>
        </div>
      </Container>
    </section>
  );
}
