import { cn } from "@/lib/utils";

type BadgeProps = React.ComponentProps<"span"> & {
  variant?: "default" | "aqua" | "outline";
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-medium tracking-wider uppercase",
        variant === "default" && "bg-brand/10 text-brand",
        variant === "aqua" && "bg-accent-aqua/15 text-accent-aqua",
        variant === "outline" &&
          "border border-white/20 bg-white/5 text-ink-on-dark",
        className,
      )}
      {...props}
    />
  );
}
