import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

export function ProductFrame({ children }: { children: React.ReactNode }) {
  return <div className="bg-navy pt-16 text-white">{children}</div>;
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
    <section id={id} className={cn("scroll-mt-24 py-16 md:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-[#6cc4ff]/30 bg-[#070f20] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#6cc4ff] uppercase">
      <span className="size-1.5 rounded-full bg-[#1f6fe5]" aria-hidden />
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
      <h2 className="mt-4 font-display text-3xl font-normal tracking-tight text-balance text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#9aa8c7] md:text-[17px]">
        {description}
      </p>
    </div>
  );
}
