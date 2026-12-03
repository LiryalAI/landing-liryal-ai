'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import { Container } from '@/components/ui/container';
import { FAQ_ITEMS } from '@/content/faq';
import { useT } from '@/i18n/use-locale';
import { cn } from '@/lib/utils';

import { SectionHeader } from './home-ui';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const t = useT().home.faq;

  return (
    <section className='relative py-24 md:py-32'>
      <Container className='grid gap-12 lg:grid-cols-[1fr_1.4fr]'>
        <SectionHeader
          className='self-start md:items-start lg:sticky lg:top-40'
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        />
        <ul className='flex flex-col gap-3'>
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openId === item.id;
            return (
              <li
                key={item.id}
                className={cn(
                  'glass overflow-hidden rounded-2xl transition-colors',
                  isOpen && 'border-[#6cc4ff]/40 bg-[#1f6fe5]/10',
                )}
              >
                <button
                  type='button'
                  className='flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium text-white'
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  {t.items[i]?.q ?? item.question}
                  <span
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                      isOpen
                        ? 'rotate-45 border-[#6cc4ff] bg-[#1f6fe5] text-white'
                        : 'border-[#9cc8ff]/25 text-[#9cc8ff]',
                    )}
                  >
                    <Plus className='size-4' aria-hidden />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className='px-6 pb-6 text-sm leading-relaxed text-[#9aa8c7]'>{t.items[i]?.a ?? item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
