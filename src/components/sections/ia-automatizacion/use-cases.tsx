import { Bot, Eye, Workflow, Database } from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";
import { Eyebrow } from "@/components/typography/eyebrow";

const CASES = [
  {
    icon: Bot,
    title: "Agentes inteligentes",
    desc: "Asistentes que ejecutan tareas, consultan datos y escalan a humanos cuando hace falta.",
  },
  {
    icon: Database,
    title: "RAG y conocimiento",
    desc: "Respuestas fundamentadas en tus documentos, políticas y bases de datos internas.",
  },
  {
    icon: Workflow,
    title: "Automatización RPA+IA",
    desc: "Flujos que eliminan trabajo manual repetitivo en operaciones y back-office.",
  },
  {
    icon: Eye,
    title: "Visión computacional",
    desc: "Detección, clasificación y análisis de imágenes en tiempo real o batch.",
  },
];

export function UseCases() {
  return (
    <Section variant="light">
      <Container>
        <Reveal>
          <Eyebrow className="mb-4">Casos de uso</Eyebrow>
          <SectionHeading>IA aplicada a problemas reales</SectionHeading>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {CASES.map((c) => (
            <Reveal key={c.title}>
              <article className="flex gap-4 rounded-2xl border border-border bg-[#070f20] p-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <c.icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-medium text-ink">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
