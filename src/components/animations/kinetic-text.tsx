"use client";

import { useRef } from "react";

import {
  gsap,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from "@/lib/animations/gsap-config";
import { cn } from "@/lib/utils";

type KineticTextProps = {
  /** Texto a animar. */
  text: string;
  className?: string;
  /** Palabras que reciben un destello al aparecer. */
  keywords?: string[];
  /** Retraso inicial en segundos. */
  delay?: number;
  /** true: anima al cargar; false (por defecto): al entrar en pantalla. */
  immediate?: boolean;
  /**
   * Clase por palabra (p. ej. degradados con background-clip). Esas palabras
   * suben enteras, porque el recorte del degradado no admite letras transformadas.
   */
  wordClassName?: string;
  /** Colorea letra a letra mezclando --kt-from → --kt-to (degradado estilo qure.ai). */
  gradient?: boolean;
  /** true: no anima por sí mismo; lo controla el padre (p. ej. una escena con scroll). */
  manual?: boolean;
};

/**
 * Tipografía cinética estilo qure.ai: cada letra sube desde detrás de una
 * máscara (translateY 165% → 0) con la curva "emph", escalonada; así la
 * palabra parece "rodar" hacia arriba. Textos largos (>12 palabras) suben por
 * palabras. Los spans los genera React (seguro con el cambio de idioma).
 */
export function KineticText({
  text,
  className,
  keywords = [],
  delay = 0,
  immediate = false,
  wordClassName,
  gradient = false,
  manual = false,
}: KineticTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const words = text.trim().split(/\s+/);
  const long = words.length > 12;
  const byLetter = !long && !wordClassName;
  const totalLetters = words.join("").length;

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = ref.current;
      if (!el || manual || prefersReducedMotion()) return;

      const items = el.querySelectorAll<HTMLElement>("[data-k]");
      const flashes = el.querySelectorAll<HTMLElement>("[data-kw]");
      const st = byLetter ? 0.018 : long ? 0.03 : 0.06;

      const tl = gsap.timeline({
        delay,
        paused: !immediate,
        scrollTrigger: immediate
          ? undefined
          : { trigger: el, start: "top 90%", once: true },
      });

      tl.fromTo(
        items,
        { yPercent: 165, rotationX: -70 },
        { yPercent: 0, rotationX: 0, duration: 0.9, ease: "emph", stagger: st },
      );
      flashes.forEach((f) => {
        const at = Number(f.dataset.kw) * st;
        tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at + 0.3).to(
          f,
          { opacity: 0, duration: 0.6, ease: "glide" },
          at + 1.1,
        );
      });
      if (immediate) tl.play();
    },
    { scope: ref, dependencies: [text] },
  );

  const norm = (w: string) => w.replace(/[.,;:!?¿¡"'()]/g, "").toLowerCase();
  const keys = keywords.map(norm);
  // Índice de la primera letra de cada palabra (para el degradado y el destello).
  const starts = words.map((_, i) => words.slice(0, i).join("").length);

  return (
    <span ref={ref} className={cn(className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => {
          const startIndex = starts[i];
          return (
            <span key={`${w}-${i}`}>
              {/* Máscara: deja ver solo la palabra en su sitio */}
              <span className="kt-word relative -my-[0.18em] inline-block overflow-hidden py-[0.18em] align-bottom">
                {byLetter ? (
                  Array.from(w).map((ch, j) => {
                    const mix = totalLetters > 1 ? ((startIndex + j) / (totalLetters - 1)) * 100 : 0;
                    return (
                      <span
                        key={j}
                        data-k
                        className="kt-letter inline-block will-change-transform"
                        style={
                          gradient
                            ? { color: `color-mix(in oklab, var(--kt-to) ${mix.toFixed(1)}%, var(--kt-from))` }
                            : undefined
                        }
                      >
                        {ch}
                      </span>
                    );
                  })
                ) : (
                  <span data-k className={cn("kt-letter inline-block will-change-transform", wordClassName)}>
                    {w}
                  </span>
                )}
                {keys.includes(norm(w)) && (
                  <span
                    data-kw={byLetter ? startIndex : i}
                    className="kinetic-flash pointer-events-none absolute inset-0 py-[0.18em] opacity-0"
                  >
                    {w}
                  </span>
                )}
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </span>
    </span>
  );
}
