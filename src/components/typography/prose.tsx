import { cn } from "@/lib/utils";

type ProseProps = React.ComponentProps<"p"> & {
  size?: "md" | "lg";
  muted?: boolean;
  dark?: boolean;
};

export function Prose({
  className,
  size = "md",
  muted,
  dark,
  children,
  ...props
}: ProseProps) {
  return (
    <p
      className={cn(
        "leading-relaxed",
        size === "md" && "text-base",
        size === "lg" && "text-lg md:text-xl",
        muted && !dark && "text-muted-foreground",
        muted && dark && "text-ink-on-dark/70",
        !muted && !dark && "text-ink/80",
        !muted && dark && "text-ink-on-dark/85",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}
