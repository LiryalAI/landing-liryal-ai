'use client';

import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { Container } from '@/components/ui/container';
import { TESTIMONIALS } from '@/content/testimonials';
import { useT } from '@/i18n/use-locale';
import { cn } from '@/lib/utils';

import { SectionHeader } from './home-ui';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6500);
    return () => clearTimeout(id);
  }, [index, reduce]);

  const current = TESTIMONIALS[index];
  const t = useT().home.testimonials;
  const tx = t.items[index];

  return (
    <section className='relative py-24 md:py-32'>
      <Container>
        <SectionHeader align='center' eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} />

        <div className='glass border-gradient relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl px-8 py-12 md:px-16 md:py-16'>
          <div aria-hidden className='absolute -top-24 -right-24 size-72 rounded-full bg-[#1f6fe5]/25 blur-[90px]' />
          <Quote className='relative size-10 text-[#6cc4ff]' strokeWidth={1.2} aria-hidden />
          <div className='relative min-h-[180px]'>
            <AnimatePresence mode='wait'>
              <motion.blockquote
                key={current.id}
                initial={reduce ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={reduce ? undefined : { opacity: 0, y: -16, filter: 'blur(6px)' }}
                transition={{ duration: 0.5 }}
              >
                <p className='mt-6 font-display text-2xl leading-snug font-normal text-white md:text-3xl'>
                  {tx?.quote ?? current.quote}
                </p>
                <footer className='mt-8 flex items-center gap-4'>
                  <span className='flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-[#3b8cff] to-[#1f6fe5] font-semibold text-white'>
                    {current.author.charAt(0)}
                  </span>
                  <cite className='not-italic'>
                    <span className='block font-medium text-white'>{current.author}</span>
                    <span className='text-sm text-[#9aa8c7]'>
                      {tx?.role ?? current.role}, {current.company}
                    </span>
                  </cite>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className='relative mt-10 flex gap-2'>
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.id}
                type='button'
                aria-label={`${t.label} ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  'h-1 rounded-full transition-all duration-500',
                  i === index ? 'w-10 bg-[#6cc4ff]' : 'w-4 bg-white/20 hover:bg-white/40',
                )}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
