'use client';

import { useRef } from 'react';

import { Kinetic } from '@/components/animations/kinetic';
import { MetaIn } from '@/components/animations/meta-in';
import { Reveal } from '@/components/animations/reveal';
import { cn } from '@/lib/utils';

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <MetaIn className='text-[#9cc8ff]'>
      <span className='glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-normal tracking-[0.18em] uppercase'>
        <span className='size-1.5 rounded-full bg-[#6cc4ff] shadow-[0_0_10px_#6cc4ff]' />
        {children}
      </span>
    </MetaIn>
  );
}

type HeaderProps = {
  eyebrow?: string;
  title: React.ReactNode;
  highlight?: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
  children?: React.ReactNode;
};

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  className,
  children,
}: HeaderProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-6',
        align === 'center' ? 'mx-auto max-w-3xl items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn(align === 'center' ? '' : 'max-w-2xl')}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className='mt-5 font-display text-4xl font-light tracking-tight text-white text-balance sm:text-5xl'>
          <Kinetic>{title}</Kinetic>{' '}
          {highlight && (
            <Kinetic wordClassName='text-gradient-logo'>{highlight}</Kinetic>
          )}
        </h2>
        {description && (
          <p className='mt-5 text-lg font-light leading-relaxed text-[#9aa8c7]'>{description}</p>
        )}
      </div>
      {children}
    </Reveal>
  );
}

/** Tarjeta de cristal con borde degradado y foco de luz que sigue al mouse. */
export function GlowCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        'glass border-gradient group relative h-full overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1',
        className,
      )}
    >
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
        style={{
          background:
            'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgb(59 140 255 / 0.18), transparent 70%)',
        }}
      />
      <div className='relative h-full'>{children}</div>
    </div>
  );
}

/** Fondo decorativo: rejilla + halos azules. */
export function NavyBackdrop({ glow = 'top' }: { glow?: 'top' | 'left' | 'right' | 'none' }) {
  return (
    <div aria-hidden className='pointer-events-none absolute inset-0'>
      <div className='bg-grid-navy absolute inset-0' />
      {glow === 'top' && (
        <div className='absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[#1f6fe5]/20 blur-[120px]' />
      )}
      {glow === 'left' && (
        <div className='absolute top-1/4 -left-40 h-[520px] w-[520px] rounded-full bg-[#1f6fe5]/20 blur-[120px]' />
      )}
      {glow === 'right' && (
        <div className='absolute top-1/4 -right-40 h-[520px] w-[520px] rounded-full bg-[#1f6fe5]/20 blur-[120px]' />
      )}
    </div>
  );
}
