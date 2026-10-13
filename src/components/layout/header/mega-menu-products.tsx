"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

import { NAV } from "@/components/layout/nav-config";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type MegaMenuProductsProps = {
  onNavigate?: () => void;
};

export function MegaMenuProducts({ onNavigate }: MegaMenuProductsProps) {
  return (
    <div className="grid gap-3 p-4 sm:grid-cols-2">
      {NAV.products.items.map((item, index) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className={cn(
            "group flex flex-col gap-2 rounded-xl border border-border bg-surface p-4 transition-all hover:border-brand/30 hover:shadow-md",
            NAV.products.items.length % 2 === 1 &&
              index === NAV.products.items.length - 1 &&
              "sm:col-span-2",
          )}
        >
          <Badge variant="aqua" className="w-fit">
            {item.badge}
          </Badge>
          <span className="font-medium text-ink group-hover:text-brand">
            {item.title}
          </span>
          <span className="text-sm text-muted-foreground">{item.desc}</span>
        </Link>
      ))}
      <div className="col-span-full flex items-center gap-2 rounded-lg bg-brand/5 px-4 py-3 text-sm text-muted-foreground">
        <Sparkles className="size-4 shrink-0 text-brand" aria-hidden />
        Productos de IA para el flujo clínico y la adopción en tu organización.
      </div>
    </div>
  );
}
