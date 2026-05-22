import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";

const ITEMS = [
  {
    title: "Arquitectura y documentación",
    desc: "Diseño técnico, ADRs y diagramas que tu equipo puede mantener.",
  },
  {
    title: "Código production-ready",
    desc: "Tests, CI/CD, linting y estándares de calidad desde el día uno.",
  },
  {
    title: "UX/UI integrado",
    desc: "Interfaces usables y coherentes con tu marca.",
  },
  {
    title: "APIs y integraciones",
    desc: "Conexión con ERPs, pasarelas, CRMs y sistemas legacy.",
  },
  {
    title: "Handoff y capacitación",
    desc: "Tu equipo queda autónomo para operar y evolucionar el producto.",
  },
];

export function Deliverables() {
  return (
    <Section variant="light" className="bg-white">
      <Container>
        <Reveal>
          <SectionHeading>Qué entregamos</SectionHeading>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <article className="h-full rounded-2xl border border-border border-t-4 border-t-brand bg-surface p-6">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
