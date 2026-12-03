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
        variant === "light" && "",
        variant === "dark" && "bg-[linear-gradient(180deg,transparent,rgb(31_111_229/0.07)_25%,rgb(31_111_229/0.07)_75%,transparent)]",
        variant === "gradient" &&
          "text-ink-on-dark bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgb(31_111_229/0.28),transparent_70%)]",
        className,
      )}
      {...props}
    />
  );
}
