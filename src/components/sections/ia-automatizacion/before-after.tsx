"use client";

import { useState } from "react";

import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";
import { cn } from "@/lib/utils";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <Section variant="light">
      <Container>
        <Reveal className="text-center">
          <SectionHeading>Antes y después de la IA</SectionHeading>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Arrastra el control para comparar procesos manuales vs. automatizados con IA.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-border">
          <div className="grid min-h-[280px] md:grid-cols-2">
            <div
              className="tone-keep absolute inset-0 z-10 bg-[linear-gradient(135deg,#1f6fe5,#1556b8)] p-8 text-white md:relative md:w-auto"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <span className="font-mono text-xs text-[#cfe1ff]">Con IA</span>
              <ul className="mt-4 space-y-2 text-sm font-medium text-[#eef3ff]">
                <li>→ Respuesta en segundos</li>
                <li>→ 60% menos tickets manuales</li>
                <li>→ Escalado automático 24/7</li>
                <li>→ Métricas y trazabilidad</li>
              </ul>
            </div>
            <div className="bg-[#f3f6fb] p-8">
              <span className="font-mono text-xs text-muted-foreground">Sin IA</span>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>→ Horas de espera</li>
                <li>→ Equipo saturado</li>
                <li>→ Errores humanos recurrentes</li>
                <li>→ Sin visibilidad unificada</li>
              </ul>
            </div>
          </div>
          <input
            type="range"
            min={10}
            max={90}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            className={cn(
              "absolute bottom-4 left-1/2 z-20 w-[80%] -translate-x-1/2 accent-brand",
            )}
            aria-label="Comparar antes y después"
          />
        </div>
      </Container>
    </Section>
  );
}
