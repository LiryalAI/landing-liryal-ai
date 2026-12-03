'use client';

import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

import { Magnetic } from '@/components/animations/magnetic';
import { ParticleWave } from '@/components/effects/particle-wave';

import { useT } from '@/i18n/use-locale';

import { HeroVisual } from './hero-visual';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

const EASE = [0.22, 1, 0.36, 1] as const;

type Word = { t: string; b?: boolean; blue?: boolean };

export function HeroHome() {
  const t = useT().home.hero;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yBack = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  let wordIndex = 0;
  const renderWords = (words: Word[]) =>
    words.map((w) => {
      const i = wordIndex++;
      return (
        <span key={i} className='inline-block overflow-hidden pb-1 align-bottom'>
          <motion.span
            className={
              'inline-block' +
              (w.b ? ' font-semibold' : '') +
              (w.blue ? ' text-gradient-logo' : '')
            }
            initial={reduce ? false : { y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.07, ease: EASE }}
          >
            {w.t}
          </motion.span>
          {' '}
        </span>
      );
    });

  return (
    <section
      ref={ref}
      className='bg-navy relative overflow-hidden pt-16 text-ink'
    >
      <ParticleWave />
      <div aria-hidden className='bg-grid-navy pointer-events-none absolute inset-0 opacity-60' />
      <div aria-hidden className='pointer-events-none absolute top-1/3 right-[8%] h-[520px] w-[520px] rounded-full bg-[#1f6fe5]/25 blur-[140px]' />
      <div aria-hidden className='dark-only pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#02050c]' />
      <div
        aria-hidden
        className='dark-only absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_20%_45%,rgb(2_5_12/0.85),transparent_75%)]'
      />
      <Container
        size='wide'
        className='relative grid min-h-[calc(100svh-4rem)] items-center gap-14 py-16 lg:grid-cols-[1fr_1.05fr] lg:py-20'
      >
        <motion.div style={{ y: yText, opacity: fadeOut }}>
          <h1 className='font-display text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl xl:text-[54px]'>
            <span className='block lg:whitespace-nowrap'>{renderWords(t.line1)}</span>
            <span className='mt-1 block'>{renderWords(t.line2)}</span>
          </h1>

          <motion.p
            {...fade(0.7)}
            className='mt-7 max-w-xl text-lg font-light leading-relaxed text-[#9aa8c7]'
          >
            {t.lead}
          </motion.p>

          <motion.div {...fade(0.85)} className='mt-10 flex flex-wrap gap-4'>
            <Magnetic>
              <Button href='/contacto' size='lg' className='group tracking-wide uppercase'>
                {t.cta}
                <ArrowUpRight
                  className='size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                  aria-hidden
                />
              </Button>
            </Magnetic>
            <Button href='#soluciones' variant='outline' size='lg' className='border-[#9cc8ff]/25 hover:border-[#9cc8ff]/60'>
              {t.secondary}
            </Button>
          </motion.div>

          <motion.dl {...fade(1)} className='mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-[#9cc8ff]/15 pt-8'>
            {t.stats.map((st) => (
              <div key={st.label}>
                <dt className='font-display text-3xl font-normal text-white sm:text-4xl'>{st.value}</dt>
                <dd className='mt-1 text-xs leading-snug text-[#8794b3] sm:text-sm'>{st.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div style={{ y: yBack }}>
          <HeroVisual />
        </motion.div>
      </Container>

      {/* Indicador de scroll */}
      <motion.a
        href='#soluciones'
        aria-label={t.scroll}
        style={{ opacity: fadeOut }}
        className='absolute bottom-8 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-white/25 pt-2 lg:flex'
      >
        <motion.span
          className='block h-2 w-1 rounded-full bg-white/70'
          animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.a>
    </section>
  );
}
