import { cn } from "@/lib/utils";

type EyebrowProps = React.ComponentProps<"p"> & {
  dark?: boolean;
};

export function Eyebrow({ className, dark, children, ...props }: EyebrowProps) {
  return (
    <p
      className={cn(
        "font-mono text-xs font-medium tracking-[0.2em] uppercase",
        dark ? "text-accent-aqua" : "text-brand",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}
