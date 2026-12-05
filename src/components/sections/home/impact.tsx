'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Reveal } from '@/components/animations/reveal';
import { Container } from '@/components/ui/container';
import { useT } from '@/i18n/use-locale';
import { gsap, registerGsapPlugins } from '@/lib/animations/gsap-config';

import { GlowCard, NavyBackdrop, SectionHeader } from './home-ui';

const STATS = [
  { end: 3, decimals: 0, suffix: '', label: 'Proyectos de IA en salud' },
  { end: 1.5, decimals: 1, suffix: 'M+', label: 'Datos médicos' },
  { end: 24, decimals: 0, suffix: '/7', label: 'Monitoreo de modelos en producción' },
  { end: 12, decimals: 0, suffix: ' s', label: 'Para priorizar un estudio' },
];

export function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useT().home.impact;

  useGSAP(
    () => {
      registerGsapPlugins();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      ref.current?.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals ?? 0);
        const obj = { val: 0 };
        el.textContent = '0';
        gsap.to(obj, {
          val: target,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            el.textContent = obj.val.toFixed(decimals);
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id='impacto' className='relative scroll-mt-32 py-24 md:py-32'>
      <NavyBackdrop glow='top' />
      <Container className='relative'>
        <SectionHeader
          align='center'
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        />
        <div ref={ref} className='mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4'>
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} className='h-full'>
              <GlowCard className='p-6 sm:p-8'>
                <p className='text-gradient-logo font-display text-4xl font-light tracking-tight sm:text-5xl'>
                  <span data-count={s.end} data-decimals={s.decimals}>{s.end.toFixed(s.decimals)}</span>
                  {s.suffix}
                </p>
                <div className='mt-5 h-px w-10 bg-gradient-to-r from-[#6cc4ff] to-transparent' />
                <p className='mt-4 text-sm text-[#9aa8c7]'>{t.stats[i] ?? s.label}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
