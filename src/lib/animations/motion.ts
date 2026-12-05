/**
 * Lenguaje de movimiento (inspirado en qure.ai).
 * - emph: entradas enfáticas, arrancan rápido y se asientan suave.
 * - glide: desplazamientos largos, simétricos y fluidos.
 */
export const EASE_EMPH = [0.2, 0, 0, 1] as const;
export const EASE_GLIDE = [0.45, 0, 0.15, 1] as const;

export const DURATION = {
  /** Palabras / títulos */
  text: 0.5,
  /** Bloques pequeños, etiquetas */
  item: 0.55,
  /** Tarjetas y paneles */
  card: 0.8,
} as const;

/** Desfase entre palabras (títulos cortos) y entre líneas/elementos. */
export const STAGGER = { words: 0.06, lines: 0.09, items: 0.08 } as const;
