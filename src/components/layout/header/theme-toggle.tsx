'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import { useT } from '@/i18n/use-locale';
import { THEME_KEY } from '@/lib/theme';
import { cn } from '@/lib/utils';

/** Observa la clase `tone-light` de <html> (la pone el script inicial o el botón). */
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => mo.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains('tone-light');
const getServerSnapshot = () => false;

export function ThemeToggle({ className }: { className?: string }) {
  const light = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const t = useT();

  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle('tone-light', next);
    try {
      localStorage.setItem(THEME_KEY, next ? 'light' : 'dark');
    } catch {
      /* almacenamiento no disponible: el cambio dura solo esta visita */
    }
  };

  return (
    <button
      type='button'
      onClick={toggle}
      aria-label={light ? t.nav.theme.toDark : t.nav.theme.toLight}
      title={light ? t.nav.theme.toDark : t.nav.theme.toLight}
      className={cn(
        'relative flex size-10 items-center justify-center overflow-hidden rounded-full border border-[#9cc8ff]/25 bg-white/5 text-[#cfe1ff] transition-colors hover:border-[#6cc4ff]/60 hover:bg-[#1f6fe5]/20 hover:text-white',
        className,
      )}
    >
      <AnimatePresence mode='wait' initial={false}>
        <motion.span
          key={light ? 'sun' : 'moon'}
          initial={{ y: 14, opacity: 0, rotate: -60 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 60 }}
          transition={{ duration: 0.25 }}
          className='flex'
        >
          {light ? <Sun className='size-[18px]' aria-hidden /> : <Moon className='size-[18px]' aria-hidden />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
