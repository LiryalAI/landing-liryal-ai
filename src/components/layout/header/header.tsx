"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { useNav } from "@/components/layout/nav-config";
import { CtaPill } from "@/components/ui/cta-pill";
import { Logo } from "@/components/ui/logo";
import { EASE_GLIDE } from "@/lib/animations/motion";
import { cn } from "@/lib/utils";
import { whatsappHref } from "@/lib/whatsapp";

import { LanguageToggle } from "./language-toggle";
import { NavDesktop } from "./nav-desktop";
import { NavMobile } from "./nav-mobile";
import { ThemeToggle } from "./theme-toggle";

/**
 * Header estilo qure.ai: logo | menú centrado en DM Mono | acciones.
 * Entra deslizándose al cargar; al bajar se oculta y al subir reaparece.
 */
export function Header() {
  const NAV = useNav();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Ocultar solo tras pasar el hero y si se baja con decisión.
      if (y > 400 && y - lastY.current > 6) setHidden(true);
      else if (lastY.current - y > 6 || y < 400) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={reduce ? false : { y: "-100%" }}
      animate={{ y: hidden && !reduce ? "-100%" : "0%" }}
      transition={{ duration: 0.8, ease: EASE_GLIDE }}
      className={cn(
        "site-header fixed top-0 right-0 left-0 z-40 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
        scrolled
          ? "is-scrolled border-[#9cc8ff]/15 bg-[#0c1d40]/75 shadow-[0_12px_40px_-24px_rgb(0_0_0/0.6)] backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto grid h-[72px] max-w-[1400px] grid-cols-[auto_1fr_auto] items-center gap-6 px-6 sm:px-10 lg:h-20 lg:px-14">
        <Logo priority />
        <NavDesktop />
        <div className="flex items-center justify-end gap-2.5 lg:gap-3">
          <LanguageToggle className="hidden sm:flex" />
          <ThemeToggle />
          <CtaPill
            href={whatsappHref("Hola, quiero conversar con Liryal.")}
            className="hidden xl:inline-flex"
          >
            {NAV.contact.label}
          </CtaPill>
          <NavMobile />
        </div>
      </div>
    </motion.header>
  );
}
