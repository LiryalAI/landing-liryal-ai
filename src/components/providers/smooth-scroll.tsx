"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { gsap, registerGsapPlugins, ScrollTrigger, prefersReducedMotion } from "@/lib/animations/gsap-config";

/** Scroll suave con inercia (Lenis) sincronizado con ScrollTrigger. */
export function SmoothScroll() {
  useEffect(() => {
    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add("lenis");

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      document.documentElement.classList.remove("lenis");
    };
  }, []);

  return null;
}
