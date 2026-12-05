"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-client";

import { EASE_EMPH } from "@/lib/animations/motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** "item": blur-up 700 ms. "card": paneles e imágenes, 900 ms y leve escala. */
  variant?: "item" | "card";
};

/** Aparición "blur-up" estilo qure.ai: sube 18px y se enfoca desde blur(10px). */
export function Reveal({ children, className, delay = 0, y = 18, variant = "item" }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const card = variant === "card";

  return (
    <m.div
      className={cn(className)}
      initial={{ opacity: 0, y, filter: "blur(10px)", scale: card ? 0.97 : 1 }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: card ? 0.9 : 0.7, delay, ease: EASE_EMPH }}
    >
      {children}
    </m.div>
  );
}
