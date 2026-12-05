'use client';

import { Check, ChevronDown, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { setAutoLocale, setLocale, useLocale } from '@/i18n/use-locale';
import { EASE_EMPH } from '@/lib/animations/motion';
import { cn } from '@/lib/utils';

/** ¿Está en modo automático? (lo marca el script inicial con data-locale-auto) */
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-locale-auto', 'lang'] });
  return () => mo.disconnect();
}
const getAuto = () => document.documentElement.dataset.localeAuto === '1';
const getAutoServer = () => true;

const LABELS = {
  es: { group: 'Idioma', auto: 'Automático', autoHint: 'Según tu dispositivo', es: 'Español', en: 'English', global: 'Global' },
  en: { group: 'Language', auto: 'Automatic', autoHint: 'Based on your device', es: 'Español', en: 'English', global: 'Global' },
} as const;

/**
 * Selector de idioma estilo "GLOBAL" de qure.ai: píldora con globo y menú.
 * Por defecto es automático (idioma del dispositivo); el visitante puede fijar uno.
 */
export function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale();
  const auto = useSyncExternalStore(subscribe, getAuto, getAutoServer);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const t = LABELS[locale];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const options = [
    { id: 'auto', label: t.auto, hint: t.autoHint, active: auto, pick: setAutoLocale },
    { id: 'es', label: t.es, hint: 'ES', active: !auto && locale === 'es', pick: () => setLocale('es') },
    { id: 'en', label: t.en, hint: 'EN', active: !auto && locale === 'en', pick: () => setLocale('en') },
  ];

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type='button'
        aria-haspopup='listbox'
        aria-expanded={open}
        aria-label={t.group}
        onClick={() => setOpen((v) => !v)}
        className='lang-pill flex h-10 items-center gap-2 rounded-full border border-[#9cc8ff]/30 px-4 font-mono text-[12px] tracking-[0.08em] text-white uppercase transition-colors duration-300 hover:border-[#9cc8ff]/70'
      >
        <Globe className='size-4' aria-hidden />
        <span>{auto ? t.global : locale}</span>
        <ChevronDown className={cn('size-3.5 transition-transform duration-300', open && 'rotate-180')} aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role='listbox'
            aria-label={t.group}
            initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
            transition={{ duration: 0.3, ease: EASE_EMPH }}
            className='glass absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl p-1.5 shadow-2xl'
          >
            {options.map((o) => (
              <li key={o.id}>
                <button
                  type='button'
                  role='option'
                  aria-selected={o.active}
                  onClick={() => {
                    o.pick();
                    setOpen(false);
                  }}
                  className='flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/10'
                >
                  <span>
                    <span className='block text-sm text-white'>{o.label}</span>
                    <span className='block font-mono text-[10px] tracking-[0.1em] text-[#8794b3] uppercase'>{o.hint}</span>
                  </span>
                  {o.active && <Check className='size-4 text-[#6cc4ff]' aria-hidden />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
