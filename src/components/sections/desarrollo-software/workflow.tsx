import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";
import { Prose } from "@/components/typography/prose";

const WEEKS = [
  {
    week: "Semana 1",
    title: "Análisis",
    items: ["Discovery workshops", "Definición de MVP", "Arquitectura inicial"],
  },
  {
    week: "Semana 2",
    title: "Prototipado",
    items: ["Wireframes clave", "Validación con stakeholders", "Backlog priorizado"],
  },
  {
    week: "Semana 3",
    title: "Desarrollo inicial",
    items: ["Primer incremento en staging", "Feedback loop", "Plan de siguientes sprints"],
  },
];

export function Workflow() {
  return (
    <Section variant="dark">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionHeading dark>
            Valor real en solo 3 semanas
          </SectionHeading>
          <Prose dark muted className="mt-4">
            Metodología pensada para reducir riesgo y acelerar time-to-market sin
            sacrificar calidad.
          </Prose>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {WEEKS.map((w, i) => (
            <Reveal key={w.week} delay={i * 0.1}>
              <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="font-mono text-xs text-accent-aqua">{w.week}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink-on-dark">
                  {w.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2">
                  {w.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-ink-on-dark/70 before:mr-2 before:text-brand before:content-['→']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
