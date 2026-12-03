import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";
import { Eyebrow } from "@/components/typography/eyebrow";

const STACK = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  Backend: ["Node.js", "Python", "Go", "GraphQL"],
  Data: ["PostgreSQL", "MongoDB", "Redis", "Prisma"],
  Cloud: ["AWS", "GCP", "Docker", "Kubernetes"],
};

export function TechStack() {
  return (
    <Section variant="light">
      <Container>
        <Reveal>
          <Eyebrow className="mb-4">Stack</Eyebrow>
          <SectionHeading>Tecnologías con las que trabajamos</SectionHeading>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(STACK).map(([category, items]) => (
            <Reveal key={category}>
              <h3 className="font-mono text-xs tracking-widest text-brand uppercase">
                {category}
              </h3>
              <ul className="mt-4 flex flex-col gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-[#070f20] px-3 py-2 text-sm font-medium text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
