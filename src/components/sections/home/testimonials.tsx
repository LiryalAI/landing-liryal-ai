"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";
import { Eyebrow } from "@/components/typography/eyebrow";
import { TESTIMONIALS } from "@/content/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(id);
  }, [reduce]);

  const current = TESTIMONIALS[index];

  return (
    <Section variant="light">
      <Container>
        <Reveal className="text-center">
          <Eyebrow className="mb-4">Testimonios</Eyebrow>
          <SectionHeading>Lo que dicen nuestros clientes</SectionHeading>
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-3xl min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <p className="text-xl leading-relaxed text-ink md:text-2xl">
                &ldquo;{current.quote}&rdquo;
              </p>
              <footer className="mt-8">
                <cite className="not-italic">
                  <span className="font-semibold text-ink">{current.author}</span>
                  <span className="text-muted-foreground">
                    {" "}
                    — {current.role}, {current.company}
                  </span>
                </cite>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Testimonio ${i + 1}`}
                className={`size-2 rounded-full transition-colors ${
                  i === index ? "bg-brand" : "bg-ink/20"
                }`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
