"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
};

export function ArrowLink({ href, children, className, dark }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-medium transition-colors",
        dark ? "text-accent-aqua hover:text-white" : "text-brand hover:text-brand/80",
        className,
      )}
    >
      {children}
      <motion.span
        className="inline-flex"
        initial={false}
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <ArrowRight className="size-4" aria-hidden />
      </motion.span>
    </Link>
  );
}
