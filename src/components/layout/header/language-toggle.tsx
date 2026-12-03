'use client';

import { motion } from 'motion/react';

import { LOCALES } from '@/i18n/config';
import { setLocale, useLocale, useT } from '@/i18n/use-locale';
import { cn } from '@/lib/utils';

export function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useT();

  return (
    <div
      role='group'
      aria-label={t.nav.language}
      className={cn(
        'relative flex h-10 items-center rounded-full border border-[#9cc8ff]/25 bg-white/5 p-1 text-xs font-semibold tracking-wider',
        className,
      )}
    >
      {LOCALES.map((l) => {
        const on = l === locale;
        return (
          <button
            key={l}
            type='button'
            lang={l}
            aria-pressed={on}
            onClick={() => setLocale(l)}
            className={cn(
              'relative h-full rounded-full px-3 uppercase transition-colors',
              on ? 'bg-transparent text-white' : 'text-[#8794b3] hover:text-white',
            )}
          >
            {on && (
              <motion.span
                layoutId='lang-pill'
                className='absolute inset-0 rounded-full bg-gradient-to-r from-[#1f6fe5] to-[#3b8cff]'
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className='relative'>{l}</span>
          </button>
        );
      })}
    </div>
  );
}
