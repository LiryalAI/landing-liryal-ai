"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type CtaPillProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
};

/**
 * Botón píldora estilo qure.ai: círculo con flecha a la izquierda y texto en
 * DM Mono mayúsculas. Al pasar el ratón la flecha sale por la derecha y
 * vuelve a entrar por la izquierda.
 */
export function CtaPill({ href, children, className, size = "md" }: CtaPillProps) {
  const external = /^https?:\/\//.test(href);
  const classes = cn(
    "group/cta relative inline-flex shrink-0 items-center gap-3 rounded-full bg-brand-gradient font-mono font-normal tracking-[0.08em] text-white uppercase shadow-[0_10px_30px_-10px_rgb(31_111_229/0.7)] transition-[box-shadow,filter] duration-300 [transition-timing-function:cubic-bezier(.2,0,0,1)] hover:shadow-[0_16px_40px_-10px_rgb(59_140_255/0.85)] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none",
    size === "lg" ? "h-[52px] pr-7 pl-2 text-[15px]" : "h-11 pr-5 pl-1.5 text-[13px]",
    className,
  );

  const content = (
    <>
      <span
        aria-hidden
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0b2a5e]",
          size === "lg" ? "size-9" : "size-8",
        )}
      >
        <ArrowRight className="size-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(.45,0,.15,1)] group-hover/cta:translate-x-[180%]" />
        <ArrowRight className="absolute size-4 -translate-x-[180%] transition-transform duration-500 [transition-timing-function:cubic-bezier(.45,0,.15,1)] group-hover/cta:translate-x-0" />
      </span>
      <span>{children}</span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
