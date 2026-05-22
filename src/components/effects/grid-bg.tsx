import { cn } from "@/lib/utils";

type GridBgProps = {
  className?: string;
  dark?: boolean;
};

export function GridBg({ className, dark }: GridBgProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 opacity-40",
        dark
          ? "bg-[linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] bg-size-[48px_48px]"
          : "bg-[linear-gradient(oklch(0.18_0.02_260/0.06)_1px,transparent_1px),linear-gradient(90deg,oklch(0.18_0.02_260/0.06)_1px,transparent_1px)] bg-size-[48px_48px]",
        className,
      )}
      aria-hidden
    />
  );
}
