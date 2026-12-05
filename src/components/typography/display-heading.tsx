import { Kinetic } from "@/components/animations/kinetic";
import { cn } from "@/lib/utils";

type DisplayHeadingProps = React.ComponentProps<"h1"> & {
  as?: "h1" | "h2";
  balance?: boolean;
};

export function DisplayHeading({
  as: Tag = "h1",
  className,
  balance = true,
  children,
  ...props
}: DisplayHeadingProps) {
  return (
    <Tag
      className={cn(
        "font-display text-4xl font-light leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl",
        balance && "text-balance",
        className,
      )}
      {...props}
    >
      <Kinetic immediate={Tag === "h1"}>{children}</Kinetic>
    </Tag>
  );
}
