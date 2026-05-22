import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";

const LAYERS = [
  {
    layer: "Modelos",
    items: ["OpenAI", "Anthropic", "Llama", "Mistral"],
  },
  {
    layer: "Orquestación",
    items: ["LangChain", "CrewAI", "n8n", "Custom pipelines"],
  },
  {
    layer: "Datos",
    items: ["Pinecone", "Weaviate", "pgvector", "Redis"],
  },
  {
    layer: "Observabilidad",
    items: ["Langfuse", "Weights & Biases", "Prometheus", "Grafana"],
  },
];

export function AiStack() {
  return (
    <Section variant="dark">
      <Container>
        <Reveal>
          <SectionHeading dark>Stack de IA en producción</SectionHeading>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LAYERS.map((l) => (
            <Reveal key={l.layer}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="font-mono text-xs tracking-widest text-accent-aqua uppercase">
                  {l.layer}
                </h3>
                <ul className="mt-4 flex flex-col gap-2">
                  {l.items.map((item) => (
                    <li key={item} className="text-sm text-ink-on-dark/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
