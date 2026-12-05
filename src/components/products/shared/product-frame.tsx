import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Kinetic } from "@/components/animations/kinetic";
import { MetaIn } from "@/components/animations/meta-in";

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
    <MetaIn rule={false} className="text-[#6cc4ff]">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#6cc4ff]/30 bg-[#070f20] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] uppercase">
        <span className="size-1.5 rounded-full bg-[#1f6fe5]" aria-hidden />
        {children}
      </span>
    </MetaIn>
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
      <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-balance text-white sm:text-4xl">
        <Kinetic>{title}</Kinetic>
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#9aa8c7] md:text-[17px]">
        {description}
      </p>
    </div>
  );
}
