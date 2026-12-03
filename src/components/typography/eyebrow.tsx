import { cn } from "@/lib/utils";

type EyebrowProps = React.ComponentProps<"p"> & {
  /** Se mantiene por compatibilidad: el estilo es el mismo en todo el sitio. */
  dark?: boolean;
};

export function Eyebrow({ className, dark, children, ...props }: EyebrowProps) {
  void dark;
  return (
    <p
      className={cn(
        "glass inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.2em] text-[#9cc8ff] uppercase",
        className,
      )}
      {...props}
    >
      <span className="size-1.5 rounded-full bg-[#6cc4ff] shadow-[0_0_10px_#6cc4ff]" aria-hidden />
      {children}
    </p>
  );
}
