"use client";

import Link from "next/link";
import { ArrowRight, Code2, Bot } from "lucide-react";
import { motion } from "motion/react";

import { useNav } from "@/components/layout/nav-config";
import { useT } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";

const icons = [Code2, Bot];

type MegaMenuServicesProps = {
  onNavigate?: () => void;
};

export function MegaMenuServices({ onNavigate }: MegaMenuServicesProps) {
  const NAV = useNav();
  const t = useT();
  return (
    <div className="grid gap-1 p-2 sm:grid-cols-2">
      {NAV.services.items.map((item, i) => {
        const Icon = icons[i] ?? Code2;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="group flex gap-4 rounded-xl p-4 transition-colors hover:bg-white/5"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-medium text-ink group-hover:text-[#6cc4ff]">
                {item.title}
              </span>
              <span className="text-sm text-muted-foreground">{item.desc}</span>
              <motion.span
                className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-brand opacity-0 group-hover:opacity-100"
                layout={false}
              >
                {t.nav.learnMore} <ArrowRight className="size-3" />
              </motion.span>
            </span>
          </Link>
        );
      })}
      <div
        className={cn(
          "col-span-full mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 pt-4 text-sm text-muted-foreground",
        )}
      >
        <span>{t.nav.notSure}</span>
        <Link
          href="/contacto"
          onClick={onNavigate}
          className="font-medium text-brand hover:underline"
        >
          {t.nav.freeDiagnosis}
        </Link>
      </div>
    </div>
  );
}
