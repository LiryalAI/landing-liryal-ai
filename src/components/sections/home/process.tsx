"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";
import { Eyebrow } from "@/components/typography/eyebrow";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap-config";

const STEPS = [
  {
    num: "01",
    title: "Diagnóstico",
    desc: "Entendemos el negocio, el stack y las prioridades reales.",
  },
  {
    num: "02",
    title: "Diseño",
    desc: "Arquitectura, UX y roadmap con entregas claras.",
  },
  {
    num: "03",
    title: "Desarrollo",
    desc: "Sprints ágiles con demos frecuentes y código de calidad.",
  },
  {
    num: "04",
    title: "Lanzamiento",
    desc: "Deploy, monitoreo y handoff sin sorpresas.",
  },
  {
    num: "05",
    title: "Evolución",
    desc: "Mejora continua, métricas y nuevas capacidades.",
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !trackRef.current
      ) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(trackRef.current, {
          x: () => -(trackRef.current!.scrollWidth - window.innerWidth + 64),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${trackRef.current!.scrollWidth}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <Section ref={sectionRef} variant="gradient" className="overflow-hidden">
      <Container className="mb-12">
        <Eyebrow dark className="mb-4">
          Cómo trabajamos
        </Eyebrow>
        <SectionHeading dark>Un proceso claro, de punta a punta</SectionHeading>
      </Container>
      <div
        ref={trackRef}
        className="flex gap-6 px-5 pb-8 sm:px-6 lg:px-8 lg:gap-8"
      >
        {STEPS.map((step) => (
          <article
            key={step.num}
            className="w-[min(85vw,320px)] shrink-0 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm lg:w-[300px]"
          >
            <span className="font-mono text-sm text-accent-aqua">{step.num}</span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-ink-on-dark">
              {step.title}
            </h3>
            <p className="mt-3 text-sm text-ink-on-dark/65 leading-relaxed">
              {step.desc}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
