"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-client";

type ViewTransitionProps = {
  children: React.ReactNode;
};

export function ViewTransition({ children }: ViewTransitionProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <>{children}</>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
