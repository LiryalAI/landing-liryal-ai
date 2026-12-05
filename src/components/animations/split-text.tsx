"use client";

import { KineticText } from "./kinetic-text";

type SplitTextProps = {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
  mode?: "words" | "chars";
  delay?: number;
};

/** Compatibilidad: ahora delega en la tipografía cinética. */
export function SplitText({ children, className, as: Tag = "span", delay = 0 }: SplitTextProps) {
  return (
    <Tag className={className}>
      <KineticText text={children} delay={delay} immediate />
    </Tag>
  );
}
