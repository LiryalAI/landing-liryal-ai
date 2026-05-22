import { Magnetic } from "@/components/animations/magnetic";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { DisplayHeading } from "@/components/typography/display-heading";

export function SoftwareCta() {
  return (
    <Section variant="gradient">
      <Container className="text-center">
        <Reveal>
          <DisplayHeading as="h2" className="text-ink-on-dark">
            ¿Tienes un proyecto que quieres que sea más de lo que esperas?
          </DisplayHeading>
          <div className="mt-8 flex justify-center">
            <Magnetic>
              <Button href="/contacto" size="lg">
                Hablemos hoy
              </Button>
            </Magnetic>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
