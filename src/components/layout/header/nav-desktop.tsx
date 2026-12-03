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
import { Magnetic } from "@/components/animations/magnetic";
import { Button } from "@/components/ui/button";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type OpenMenu = "services" | "products" | null;

const HOVER_DELAY = 120;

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
      "text-sm font-medium text-white/85 transition-colors hover:text-white",
      pathname === href && "text-white",
    );

  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.main}>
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
          className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          aria-expanded={open === "services"}
          aria-haspopup="true"
          onClick={() => setOpen(open === "services" ? null : "services")}
        >
          {NAV.services.label}
          <ChevronDown
            className={cn(
              "size-4 transition-transform",
              open === "services" && "rotate-180",
            )}
          />
        </button>
        <AnimatePresence>
          {open === "services" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 z-50 mt-2 w-[min(520px,90vw)] overflow-hidden rounded-2xl border border-white/10 bg-[#070f20] shadow-2xl"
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
          className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          aria-expanded={open === "products"}
          aria-haspopup="true"
          onClick={() => setOpen(open === "products" ? null : "products")}
        >
          {NAV.products.label}
          <ChevronDown
            className={cn(
              "size-4 transition-transform",
              open === "products" && "rotate-180",
            )}
          />
        </button>
        <AnimatePresence>
          {open === "products" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full right-0 z-50 mt-2 w-[min(640px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-white/10 bg-[#070f20] shadow-2xl"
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

      <Magnetic className="ml-4">
        <Button
          href={whatsappHref("Hola, quiero conversar con Liryal.")}
          size="md"
        >
          {NAV.contact.label}
        </Button>
      </Magnetic>
    </nav>
  );
}
