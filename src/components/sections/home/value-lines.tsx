'use client';

import { HeartPulse, TrendingUp, Zap } from 'lucide-react';

import { Reveal } from '@/components/animations/reveal';
import { Container } from '@/components/ui/container';
import { useT } from '@/i18n/use-locale';

import { SectionHeader } from './home-ui';

const LINES = [
  {
    icon: HeartPulse,
    num: '01',
    title: 'Mejores resultados',
    lead: 'Decisiones más rápidas y precisas',
    desc: 'Modelos validados que apoyan a tu equipo donde más importa.',
  },
  {
    icon: Zap,
    num: '02',
    title: 'Eficiencia operativa',
    lead: 'Menos tareas manuales',
    desc: 'Automatizamos flujos repetitivos para que tu equipo se enfoque en lo estratégico.',
  },
  {
    icon: TrendingUp,
    num: '03',
    title: 'Viabilidad financiera',
    lead: 'Retorno medible desde el primer sprint',
    desc: 'Priorizamos por impacto y medimos cada entrega contra objetivos de negocio.',
  },
];

export function ValueLines() {
  const t = useT().home.value;
  return (
    <section className='relative overflow-hidden py-24 md:py-32'>
      {/* banda de luz azul */}
      <div
        aria-hidden
        className='dark-only pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgb(12_29_64/0.7)_30%,rgb(12_29_64/0.7)_70%,transparent)]'
      />
      <Container className='relative'>
        <SectionHeader
          align='center'
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        />
        <div className='relative mt-16 grid gap-6 md:grid-cols-3'>
          {/* línea conectora */}
          <div
            aria-hidden
            className='absolute top-7 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-[#6cc4ff]/50 to-transparent md:block'
          />
          {LINES.map((l, i) => {
            const Icon = l.icon;
            return (
              <Reveal key={l.title} delay={i * 0.1} className='text-center'>
                <span className='relative mx-auto flex size-14 items-center justify-center rounded-full bg-[#02050c] ring-1 ring-[#6cc4ff]/40 shadow-[0_0_40px_-5px_rgb(59_140_255/0.7)]'>
                  <Icon className='size-6 text-[#6cc4ff]' strokeWidth={1.5} aria-hidden />
                </span>
                <p className='mt-6 font-mono text-xs tracking-[0.2em] text-[#6cc4ff]'>{l.num}</p>
                <h3 className='mt-2 font-display text-2xl font-normal text-white'>{t.lines[i]?.title ?? l.title}</h3>
                <p className='mt-3 font-medium text-[#d6e6ff]'>{t.lines[i]?.lead ?? l.lead}</p>
                <p className='mx-auto mt-2 max-w-xs text-sm leading-relaxed text-[#9aa8c7]'>{t.lines[i]?.desc ?? l.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
