"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import { gsap, registerGsapPlugins } from "@/lib/animations/gsap-config";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
  mode?: "words" | "chars";
  delay?: number;
};

export function SplitText({
  children,
  className,
  as: Tag = "span",
  mode = "words",
  delay = 0,
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = containerRef.current;
      if (!el) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReduced) {
        el.style.opacity = "1";
        return;
      }

      const parts =
        mode === "chars"
          ? children.split("")
          : children.split(/(\s+)/).filter(Boolean);

      el.innerHTML = "";
      const spans: HTMLSpanElement[] = [];

      parts.forEach((part) => {
        const span = document.createElement("span");
        span.style.display = "inline-block";
        span.style.opacity = "0";
        span.style.transform = "translateY(1.1em)";
        span.textContent = part;
        if (part.trim() === "") span.style.width = "0.25em";
        el.appendChild(span);
        spans.push(span);
      });

      gsap.to(spans, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: mode === "chars" ? 0.02 : 0.06,
        delay,
        ease: "power3.out",
      });
    },
    { scope: containerRef, dependencies: [children, mode, delay] },
  );

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement>}
      className={cn(className)}
      aria-label={children}
    >
      <span className="sr-only">{children}</span>
    </Tag>
  );
}
