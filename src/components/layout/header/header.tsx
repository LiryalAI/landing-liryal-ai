"use client";

import { useEffect, useState } from "react";

import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

import { NavDesktop } from "./nav-desktop";
import { NavMobile } from "./nav-mobile";
import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";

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
        "site-header fixed top-0 right-0 left-0 z-40 border-b transition-all duration-500",
        scrolled
          ? "is-scrolled border-[#9cc8ff]/15 bg-[#0c1d40]/70 shadow-[0_12px_40px_-20px_rgb(0_0_0/0.7)] backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">
        <Logo priority />
        <div className="flex items-center gap-3 lg:gap-5">
          <NavDesktop />
          <LanguageToggle className="hidden sm:flex" />
          <ThemeToggle />
          <NavMobile />
        </div>
      </div>
    </header>
  );
}
