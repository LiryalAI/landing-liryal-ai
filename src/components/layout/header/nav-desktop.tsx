"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";

import { useNav } from "@/components/layout/nav-config";
import { useT } from "@/i18n/use-locale";
import { MegaMenuProducts } from "@/components/layout/header/mega-menu-products";
import { MegaMenuServices } from "@/components/layout/header/mega-menu-services";
import { EASE_EMPH } from "@/lib/animations/motion";
import { cn } from "@/lib/utils";

type OpenMenu = "services" | "products" | null;

const HOVER_DELAY = 120;

/** Enlace de menú estilo qure.ai: DM Mono en mayúsculas con subrayado que se dibuja. */
const NAV_ITEM =
  "nav-link group/nav relative flex items-center gap-1 px-3.5 py-2 font-mono text-[13px] font-normal tracking-[0.06em] uppercase text-white/80 transition-colors duration-300 hover:text-white";

export function NavDesktop() {
  const NAV = useNav();
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState<OpenMenu>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleOpen = useCallback((menu: OpenMenu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setOpen(menu), HOVER_DELAY);
  }, []);

  const scheduleClose = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setOpen(null), HOVER_DELAY);
  }, []);

  const cancelClose = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const linkClass = (href: string) =>
    cn(
      NAV_ITEM,
      pathname === href && "is-active text-white",
    );

  return (
    <nav className="hidden items-center justify-center gap-2 lg:flex" aria-label={t.nav.main}>
      <div
        className="relative"
        onMouseEnter={() => {
          cancelClose();
          scheduleOpen("services");
        }}
        onMouseLeave={scheduleClose}
      >
        <button
          type="button"
          className={NAV_ITEM}
          aria-expanded={open === "services"}
          aria-haspopup="true"
          onClick={() => setOpen(open === "services" ? null : "services")}
        >
          {NAV.services.label}
          <ChevronDown
            className={cn(
              "size-3.5 opacity-60 transition-transform duration-300",
              open === "services" && "rotate-180",
            )}
          />
        </button>
        <AnimatePresence>
          {open === "services" && (
            <motion.div
              initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 6, filter: "blur(6px)" }}
              transition={{ duration: 0.35, ease: EASE_EMPH }}
              className="absolute top-full left-1/2 z-50 mt-3 -translate-x-1/2 w-[min(520px,90vw)] overflow-hidden rounded-2xl border border-white/10 bg-[#070f20] shadow-2xl"
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              <MegaMenuServices onNavigate={() => setOpen(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div
        className="relative"
        onMouseEnter={() => {
          cancelClose();
          scheduleOpen("products");
        }}
        onMouseLeave={scheduleClose}
      >
        <button
          type="button"
          className={NAV_ITEM}
          aria-expanded={open === "products"}
          aria-haspopup="true"
          onClick={() => setOpen(open === "products" ? null : "products")}
        >
          {NAV.products.label}
          <ChevronDown
            className={cn(
              "size-3.5 opacity-60 transition-transform duration-300",
              open === "products" && "rotate-180",
            )}
          />
        </button>
        <AnimatePresence>
          {open === "products" && (
            <motion.div
              initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 6, filter: "blur(6px)" }}
              transition={{ duration: 0.35, ease: EASE_EMPH }}
              className="absolute top-full left-1/2 z-50 mt-3 -translate-x-1/2 w-[min(640px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-white/10 bg-[#070f20] shadow-2xl"
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              <MegaMenuProducts onNavigate={() => setOpen(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Link href={NAV.about.href} className={cn("px-3 py-2", linkClass(NAV.about.href))}>
        {NAV.about.label}
      </Link>
      <Link href={NAV.blog.href} className={cn("px-3 py-2", linkClass(NAV.blog.href))}>
        {NAV.blog.label}
      </Link>

    </nav>
  );
}
