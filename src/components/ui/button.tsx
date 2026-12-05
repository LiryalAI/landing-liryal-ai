import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-mono font-normal tracking-[0.08em] uppercase transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#02050c] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        brand:
          "bg-brand-gradient text-brand-foreground shadow-[0_10px_30px_-8px_rgb(31_111_229/0.8)] ring-1 ring-white/15 ring-inset hover:shadow-[0_14px_40px_-8px_rgb(59_140_255/0.9)] hover:brightness-110",
        outline:
          "border border-[#9cc8ff]/25 bg-white/5 text-ink-on-dark backdrop-blur-sm hover:border-[#9cc8ff]/60 hover:bg-white/10",
        outlineDark:
          "border border-[#9cc8ff]/25 bg-white/5 text-ink-on-dark backdrop-blur-sm hover:border-[#9cc8ff]/60 hover:bg-white/10",
        ghost: "text-ink-on-dark hover:bg-white/10",
        ghostDark: "text-ink-on-dark hover:bg-white/10",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-8 text-[15px]",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "md",
    },
  },
);

type ButtonProps = VariantProps<typeof buttonVariants> &
  React.ComponentProps<"button"> & {
    href?: string;
  };

export function Button({
  className,
  variant,
  size,
  href,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, className }));

  if (href) {
    if (/^https?:\/\//.test(href)) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}

export { buttonVariants };
