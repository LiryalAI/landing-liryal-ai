"use client";

import { useEffect, useState } from "react";

import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

import { NavDesktop } from "./nav-desktop";
import { NavMobile } from "./nav-mobile";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-40 border-b transition-all duration-300",
        scrolled
          ? "border-white/10 bg-slate-950/85 backdrop-blur-xl"
          : "border-white/5 bg-slate-950/55 backdrop-blur-xl",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Logo priority />
        <NavDesktop />
        <NavMobile />
      </div>
    </header>
  );
}
