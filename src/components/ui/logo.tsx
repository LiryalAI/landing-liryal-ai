import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "font-display text-xl font-semibold tracking-tight text-white transition-opacity hover:opacity-90",
        className,
      )}
      aria-label="Liryal — Inicio"
    >
      <span className="text-gradient-brand">liry</span>
      <span>al</span>
    </Link>
  );
}
