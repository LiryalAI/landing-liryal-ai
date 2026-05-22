import { Magnetic } from "@/components/animations/magnetic";
import { Reveal } from "@/components/animations/reveal";
import { GridBg } from "@/components/effects/grid-bg";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { DisplayHeading } from "@/components/typography/display-heading";
import { Prose } from "@/components/typography/prose";

export function CtaFinal() {
  return (
    <Section variant="dark" className="relative overflow-hidden">
      <GridBg dark />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,oklch(0.45_0.15_282/0.4),transparent)]" />
      <Container className="relative text-center">
        <Reveal>
          <DisplayHeading as="h2" className="text-ink-on-dark">
            ¿Listo para llevar tu proyecto al siguiente nivel?
          </DisplayHeading>
          <Prose dark muted className="mx-auto mt-4 max-w-lg">
            Cuéntanos tu idea. En una sesión gratuita definimos alcance, stack y el
            camino más rápido a valor.
          </Prose>
          <div className="mt-10 flex justify-center">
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
