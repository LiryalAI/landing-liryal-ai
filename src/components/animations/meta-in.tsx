"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-client";

import { EASE_EMPH, EASE_GLIDE } from "@/lib/animations/motion";

/** Etiqueta/eyebrow: entra desde la izquierda y dibuja una línea guía (estilo qure.ai). */
export function MetaIn({
  children,
  className,
  rule = true,
}: {
  children: React.ReactNode;
  className?: string;
  rule?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <m.span
      className={`inline-flex items-center gap-3 ${className ?? ""}`}
      initial={reduce ? false : { opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: EASE_EMPH }}
    >
      {children}
      {rule && (
        <m.span
          aria-hidden
          className="h-px w-10 origin-left bg-current opacity-40"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.05, ease: EASE_GLIDE }}
        />
      )}
    </m.span>
  );
}
