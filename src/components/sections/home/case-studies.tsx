import { Reveal } from "@/components/animations/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";
import { Eyebrow } from "@/components/typography/eyebrow";
import { CASE_STUDIES } from "@/content/case-studies";

export function CaseStudies() {
  return (
    <Section variant="light">
      <Container>
        <Reveal>
          <Eyebrow className="mb-4">Casos de éxito</Eyebrow>
          <SectionHeading>Resultados que hablan por sí solos</SectionHeading>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CASE_STUDIES.map((study, i) => (
            <Reveal key={study.id} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 transition-shadow hover:shadow-md">
                <span className="font-mono text-xs text-brand">{study.industry}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                  {study.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                  {study.client} — {study.result}
                </p>
                <p className="mt-4 font-display text-2xl font-semibold text-gradient-brand">
                  {study.metric}
                </p>
                <ArrowLink href={study.href} className="mt-4">
                  Ver detalle
                </ArrowLink>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
