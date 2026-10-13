import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const solidClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#0a0f1d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1c2438]";
const outlineClass =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#0a0f1d]/12 bg-white px-5 py-3 text-sm font-semibold text-[#0a0f1d] transition hover:border-[#be185d]/40";

function ArrowMark({ light }: { light?: boolean }) {
  return (
    <span
      className={cn(
        "grid size-5 place-items-center rounded-full",
        light ? "bg-white/15" : "bg-[#0a0f1d]/6",
      )}
    >
      <ArrowUpRight className="size-3.5" />
    </span>
  );
}

export function WhatsappCta({
  children,
  message,
  variant = "solid",
  className,
}: {
  children: React.ReactNode;
  message: string;
  variant?: "solid" | "outline";
  className?: string;
}) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(variant === "solid" ? solidClass : outlineClass, className)}
    >
      {children}
      <ArrowMark light={variant === "solid"} />
    </a>
  );
}

export function ProductRouteLink({
  href,
  children,
  variant = "outline",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "text";
  className?: string;
}) {
  if (variant === "text") {
    return (
      <Link
        href={href}
        className={cn(
          "text-sm font-bold text-[#be185d] transition hover:text-[#9f1239]",
          className,
        )}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link href={href} className={cn(variant === "solid" ? solidClass : outlineClass, className)}>
      {children}
      <ArrowMark light={variant === "solid"} />
    </Link>
  );
}
