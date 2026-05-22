import { Magnetic } from "@/components/animations/magnetic";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { DisplayHeading } from "@/components/typography/display-heading";
import { Prose } from "@/components/typography/prose";

export function AiCta() {
  return (
    <Section variant="gradient">
      <Container className="text-center">
        <Reveal>
          <DisplayHeading as="h2" className="text-ink-on-dark">
            La IA no reemplaza expertos. Los potencia.
          </DisplayHeading>
          <Prose dark muted className="mx-auto mt-4 max-w-lg">
            Conversemos sobre tu caso de uso y diseñemos el camino más corto a
            producción.
          </Prose>
          <div className="mt-8 flex justify-center">
            <Magnetic>
              <Button href="/contacto" size="lg">
                Hablemos
              </Button>
            </Magnetic>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
