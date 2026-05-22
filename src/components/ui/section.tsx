import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  variant?: "light" | "dark" | "gradient";
};

export function Section({
  className,
  variant = "light",
  ref,
  ...props
}: SectionProps) {
  return (
    <section
      ref={ref}
      className={cn(
        "relative py-16 md:py-24",
        variant === "light" && "bg-surface text-ink",
        variant === "dark" && "bg-surface-dark text-ink-on-dark",
        variant === "gradient" &&
          "bg-surface-dark text-ink-on-dark bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,oklch(0.35_0.12_282),var(--surface-dark))]",
        className,
      )}
      {...props}
    />
  );
}
