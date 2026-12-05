'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Reveal } from '@/components/animations/reveal';
import { Container } from '@/components/ui/container';
import { useT } from '@/i18n/use-locale';
import { gsap, registerGsapPlugins } from '@/lib/animations/gsap-config';

import { GlowCard, NavyBackdrop, SectionHeader } from './home-ui';

const STATS = [
  { end: 100, suffix: '+', label: 'Proyectos entregados' },
  { end: 20, suffix: '+', label: 'Años de experiencia combinada' },
  { end: 15, suffix: '+', label: 'Industrias atendidas' },
  { end: 98, suffix: '%', label: 'Clientes satisfechos' },
  { end: 24, suffix: '/7', label: 'Monitoreo de modelos en producción' },
  { end: 3, suffix: ' sem', label: 'Para un MVP típico' },
  { end: 120, suffix: 'h', label: 'Ahorradas al mes por cliente' },
  { end: 60, suffix: '%', label: 'Consultas resueltas por agentes' },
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
        const obj = { val: 0 };
        el.textContent = '0';
        gsap.to(obj, {
          val: target,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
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
                  <span data-count={s.end}>{s.end}</span>
                  {s.suffix === ' sem' ? t.weeks : s.suffix}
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
