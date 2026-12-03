'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

import { useT } from '@/i18n/use-locale';
import { cn } from '@/lib/utils';

const LINKS = [
  { id: 'soluciones', label: 'Soluciones' },
  { id: 'impacto', label: 'Impacto' },
  { id: 'plataforma', label: 'Plataforma' },
  { id: 'ia-profunda', label: 'IA profunda' },
  { id: 'casos', label: 'Casos' },
  { id: 'contacto', label: 'Contacto' },
];

export function QuickLinks() {
  const [current, setCurrent] = useState<string | null>(null);
  const t = useT().home.quick;

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setCurrent(hit.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label={t.aria}
      className='sticky top-16 z-30 border-y border-[#9cc8ff]/10 bg-[#02050c]/95 backdrop-blur-xl'
    >
      <ul className='mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 py-2 sm:px-10 lg:justify-center lg:px-16'>
        {LINKS.map((l) => {
          const on = current === l.id;
          return (
            <li key={l.id} className='relative shrink-0'>
              {on && (
                <motion.span
                  layoutId='quick-pill'
                  className='absolute inset-0 rounded-full bg-[#1f6fe5]/20 ring-1 ring-[#6cc4ff]/40'
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <a
                href={`#${l.id}`}
                aria-current={on ? 'true' : undefined}
                className={cn(
                  'relative block rounded-full px-4 py-2 text-sm transition-colors',
                  on ? 'text-white' : 'text-[#8794b3] hover:text-white',
                )}
              >
                {t.items[l.id] ?? l.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
