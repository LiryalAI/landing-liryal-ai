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
        variant === "default" && "border border-[#6cc4ff]/30 bg-[#1f6fe5]/15 text-[#9cc8ff]",
        variant === "aqua" && "bg-accent-aqua/15 text-accent-aqua",
        variant === "outline" &&
          "glass text-ink-on-dark",
        className,
      )}
      {...props}
    />
  );
}
