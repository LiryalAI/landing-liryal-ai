import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";

const MODELS = [
  {
    title: "Precio fijo",
    desc: "Alcance definido, entregables claros y presupuesto cerrado. Ideal para MVPs y proyectos acotados.",
  },
  {
    title: "Time & Material",
    desc: "Flexibilidad para explorar y pivotar. Facturación por horas con reportes transparentes.",
  },
  {
    title: "Squad dedicado",
    desc: "Equipo Liryal integrado a tu operación mensual. Capacidad continua y conocimiento acumulado.",
  },
];

export function PricingModels() {
  return (
    <Section variant="light">
      <Container>
        <Reveal>
          <SectionHeading>Modelos de colaboración</SectionHeading>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {MODELS.map((m) => (
            <Reveal key={m.title}>
              <article className="flex h-full flex-col rounded-2xl border border-border p-6">
                <h3 className="font-display text-xl font-semibold text-ink">{m.title}</h3>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{m.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Button href="/contacto" variant="outlineDark" size="lg">
            Consultar modelo ideal
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}
