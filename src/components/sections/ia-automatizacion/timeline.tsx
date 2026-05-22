import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";

const PHASES = [
  { phase: "Fase 1", title: "Discovery & datos", duration: "1-2 semanas" },
  { phase: "Fase 2", title: "PoC validado", duration: "2-3 semanas" },
  { phase: "Fase 3", title: "Producción + MLOps", duration: "2-4 semanas" },
  { phase: "Fase 4", title: "Optimización continua", duration: "Ongoing" },
];

export function AiTimeline() {
  return (
    <Section variant="light" className="bg-white">
      <Container>
        <Reveal>
          <SectionHeading>Roadmap típico de implementación</SectionHeading>
        </Reveal>
        <ol className="relative mt-12 border-l border-brand/30 pl-8">
          {PHASES.map((p, i) => (
            <Reveal key={p.phase} delay={i * 0.08}>
              <li className="relative mb-10 last:mb-0">
                <span className="absolute -left-[2.35rem] flex size-4 items-center justify-center rounded-full bg-brand" />
                <span className="font-mono text-xs text-brand">{p.phase}</span>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground">{p.duration}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
