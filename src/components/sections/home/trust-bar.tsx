'use client';

import { Container } from '@/components/ui/container';
import { useT } from '@/i18n/use-locale';
import { cn } from '@/lib/utils';

import { SectionHeader } from './home-ui';

/** Wordmarks tipográficos (sustituir por los logos reales en SVG cuando estén). */
const CLIENTS = [
  { name: 'NovaPay', cls: 'font-display font-semibold tracking-tight' },
  { name: 'MediScan', cls: 'font-sans font-light tracking-[0.12em] uppercase text-base' },
  { name: 'RetailPro', cls: 'font-display font-bold italic' },
  { name: 'DataFlow', cls: 'font-mono font-medium tracking-tight' },
  { name: 'CloudNine', cls: 'font-display font-light text-2xl' },
  { name: 'TechVentures', cls: 'font-sans font-semibold tracking-[0.2em] uppercase text-sm' },
];

export function TrustBar() {
  const t = useT().home.trust;
  return (
    <section className='relative overflow-hidden py-20'>
      <Container>
        <SectionHeader align='center' title={t.title} highlight={t.highlight} />
      </Container>
      <div className='group relative mt-14 border-y border-[#9cc8ff]/10 py-10 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]'>
        <ul className='flex w-max animate-marquee items-center gap-20 pr-20 group-hover:[animation-play-state:paused] motion-reduce:animate-none'>
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <li
              key={i}
              aria-hidden={i >= CLIENTS.length || undefined}
              className={cn(
                'shrink-0 text-xl whitespace-nowrap text-[#7d8bb0] opacity-80 transition-all duration-300 hover:text-white hover:opacity-100 hover:[text-shadow:0_0_24px_rgb(108_196_255/0.8)]',
                c.cls,
              )}
            >
              {c.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
