"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { useNav } from "@/components/layout/nav-config";
import { useT } from "@/i18n/use-locale";
import { LanguageToggle } from "./language-toggle";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function NavMobile() {
  const NAV = useNav();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<"services" | "products" | null>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <button
        type="button"
        className="flex size-10 items-center justify-center rounded-lg text-white hover:bg-white/10"
        aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
        onClick={() => setOpen(!open)}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {mounted &&
        createPortal(
        <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="tone-keep fixed inset-0 z-[80] flex h-dvh flex-col bg-surface-dark"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <Logo />
              <button
                type="button"
                className="flex size-10 items-center justify-center rounded-lg bg-accent-aqua/20 text-ink-on-dark"
                aria-label={t.nav.closeMenu}
                onClick={() => setOpen(false)}
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-6" aria-label={t.nav.mobile}>
              <AccordionSection
                label={NAV.services.label}
                expanded={expanded === "services"}
                onToggle={() =>
                  setExpanded(expanded === "services" ? null : "services")
                }
              >
                {NAV.services.items.map((item) => (
                  <MobileLink
                    key={item.href}
                    href={item.href}
                    title={item.title}
                    desc={item.desc}
                    onNavigate={() => setOpen(false)}
                  />
                ))}
              </AccordionSection>

              <AccordionSection
                label={NAV.products.label}
                expanded={expanded === "products"}
                onToggle={() =>
                  setExpanded(expanded === "products" ? null : "products")
                }
              >
                {NAV.products.items.map((item) => (
                  <MobileLink
                    key={item.href}
                    href={item.href}
                    title={item.title}
                    desc={item.desc}
                    onNavigate={() => setOpen(false)}
                  />
                ))}
              </AccordionSection>

              <Link
                href={NAV.about.href}
                className="border-b border-white/10 py-4 font-mono text-base font-normal tracking-[0.06em] uppercase text-ink-on-dark"
                onClick={() => setOpen(false)}
              >
                {NAV.about.label}
              </Link>
              <Link
                href={NAV.blog.href}
                className="border-b border-white/10 py-4 font-mono text-base font-normal tracking-[0.06em] uppercase text-ink-on-dark"
                onClick={() => setOpen(false)}
              >
                {NAV.blog.label}
              </Link>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <LanguageToggle className="self-center" />
                <Button href="/contacto" size="lg" className="w-full justify-center">
                  {t.nav.freeDiagnosis}
                </Button>
                <a
                  href={whatsappHref(t.nav.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex h-12 w-full items-center justify-center rounded-full border border-white/25 bg-white/5 text-sm font-medium text-ink-on-dark backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  {NAV.contact.label}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}

function AccordionSection({
  label,
  expanded,
  onToggle,
  children,
}: {
  label: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        className="flex w-full items-center justify-between py-4 font-mono text-base font-normal tracking-[0.06em] uppercase text-ink-on-dark"
        onClick={onToggle}
        aria-expanded={expanded}
      >
        {label}
        <ChevronDown
          className={cn("size-5 transition-transform", expanded && "rotate-180")}
        />
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden pb-4"
          >
            <div className="flex flex-col gap-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileLink({
  href,
  title,
  desc,
  onNavigate,
}: {
  href: string;
  title: string;
  desc: string;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="rounded-xl border border-white/10 bg-white/5 p-4"
    >
      <span className="block font-medium text-ink-on-dark">{title}</span>
      <span className="mt-1 block text-sm text-ink-on-dark/60">{desc}</span>
    </Link>
  );
}
