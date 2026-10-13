import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

export function ProductFrame({ children }: { children: React.ReactNode }) {
  return <div className="bg-[#f6f5f2] pt-16 text-[#0a0f1d]">{children}</div>;
}

export function ProductBlock({
  id,
  children,
  className,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-12 md:py-16", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-[#f6c9d8] bg-white px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#be185d] uppercase">
      <span className="size-1.5 rounded-full bg-[#be185d]" aria-hidden />
      {children}
    </p>
  );
}

export function ProductIntro({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <SectionKicker>{kicker}</SectionKicker>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance text-[#0a0f1d] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#525a6c] md:text-[17px]">
        {description}
      </p>
    </div>
  );
}
