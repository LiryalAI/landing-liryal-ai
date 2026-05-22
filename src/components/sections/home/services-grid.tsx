"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { Reveal } from "@/components/animations/reveal";
import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/typography/section-heading";
import { Eyebrow } from "@/components/typography/eyebrow";
import { Prose } from "@/components/typography/prose";
import { SERVICES } from "@/content/services";

export function ServicesGrid() {
  const reduce = useReducedMotion();

  return (
    <Section variant="light">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="mb-4">Servicios</Eyebrow>
          <SectionHeading>Soluciones que escalan con tu negocio</SectionHeading>
          <Prose muted className="mt-4">
            Desde el primer diagnóstico hasta producción: equipos senior, entregas
            iterativas y foco en impacto medible.
          </Prose>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.slug}>
                <motion.div
                  whileHover={
                    reduce
                      ? undefined
                      : { y: -6, rotateX: 2, rotateY: -2 }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <Link
                    href={service.href}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow hover:border-brand/25 hover:shadow-lg"
                  >
                    <span className="flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-ink group-hover:text-brand">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                    <ArrowLink href={service.href} className="mt-4">
                      Conoce más
                    </ArrowLink>
                  </Link>
                </motion.div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
