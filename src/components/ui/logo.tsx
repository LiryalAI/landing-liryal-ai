import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function Logo({ className, priority = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0", className)}
      aria-label="Liryal — Inicio"
    >
      <Image
        className="site-logo"
        src="/brand/liryal-logo.png"
        alt=""
        width={380}
        height={120}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        style={{ height: "2.25rem", width: "auto" }}
      />
    </Link>
  );
}
