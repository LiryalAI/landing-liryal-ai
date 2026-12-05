'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Crosshair, Eye, History, ListOrdered, Ruler, Shapes } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { Reveal } from '@/components/animations/reveal';
import { Container } from '@/components/ui/container';
import { useT } from '@/i18n/use-locale';
import { cn } from '@/lib/utils';

import { GlowCard, NavyBackdrop, SectionHeader } from './home-ui';

const TABS = ['Validación', 'Capacidades', 'Proceso'] as const;
type Tab = (typeof TABS)[number];

const CAPABILITIES = [
  { icon: ListOrdered, title: 'Priorización', desc: 'Ordena casos y tareas por urgencia.' },
  { icon: Crosshair, title: 'Localización', desc: 'Señala dónde está el hallazgo.' },
  { icon: Ruler, title: 'Cuantificación', desc: 'Mide y entrega métricas objetivas.' },
  { icon: Shapes, title: 'Caracterización', desc: 'Clasifica patrones y anomalías.' },
  { icon: Eye, title: 'Visualización', desc: 'Mapas de atención explicables.' },
  { icon: History, title: 'Seguimiento', desc: 'Compara la evolución en el tiempo.' },
];

const STEPS = [
  { num: '01', title: 'Datos', desc: 'Estudios médicos anonimizados y anotados por especialistas.' },
  { num: '02', title: 'Entrenamiento', desc: 'Modelos de visión entrenados para cada patología.' },
  { num: '03', title: 'Validación', desc: 'Pruebas clínicas junto a médicos especialistas.' },
  { num: '04', title: 'Despliegue', desc: 'Integración en el flujo del hospital y monitoreo.' },
  { num: '05', title: 'Evolución', desc: 'Mejora continua con nuevos datos y patologías.' },
];

const AREAS = [
  { label: 'Tuberculosis', href: '/productos/reconocimiento-tuberculosis' },
  { label: 'Cáncer de pulmón', href: '/productos/deteccion-cancer-pulmon' },
  { label: 'Anemia', href: '/productos/reconocimiento-anemia' },
];

export function DeepAi() {
  const [tab, setTab] = useState<Tab>('Validación');
  const reduce = useReducedMotion();
  const t = useT().home.deep;

  return (
    <section id='ia-profunda' className='relative scroll-mt-32 py-24 md:py-32'>
      <NavyBackdrop glow='top' />
      <Container className='relative'>
        <SectionHeader eyebrow={t.eyebrow} title={t.title} highlight={t.highlight}>
          <div role='tablist' className='glass flex gap-1 rounded-full p-1'>
            {TABS.map((tb, idx) => (
              <button
                key={tb}
                role='tab'
                type='button'
                aria-selected={tab === tb}
                onClick={() => setTab(tb)}
                className={cn(
                  'relative rounded-full px-5 py-2 text-sm transition-colors',
                  tab === tb ? 'bg-transparent text-white' : 'text-[#8794b3] hover:text-[#1f6fe5]',
                )}
              >
                {tab === tb && (
                  <motion.span
                    layoutId='deep-tab'
                    className='absolute inset-0 rounded-full bg-gradient-to-r from-[#1f6fe5] to-[#3b8cff] shadow-[0_8px_24px_-6px_rgb(31_111_229/0.8)]'
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className='relative'>{t.tabs[idx]}</span>
              </button>
            ))}
          </div>
        </SectionHeader>

        <div className='mt-14 min-h-[320px]'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={tab}
              role='tabpanel'
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              {tab === 'Validación' && (
                <div className='tone-keep border-gradient relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#1f6fe5_0%,#0f3f9e_45%,#050b1a_100%)] p-8 shadow-[0_40px_90px_-30px_rgb(31_111_229/0.7)] md:p-14'>
                  <div aria-hidden className='bg-grid-navy absolute inset-0 opacity-70' />
                  <div aria-hidden className='absolute -top-32 -right-20 size-96 rounded-full bg-[#6cc4ff]/30 blur-[100px]' />
                  <h3 className='relative max-w-xl font-display text-3xl font-light text-white md:text-4xl'>
                    {t.validationTitle}
                  </h3>
                  <dl className='relative mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4'>
                    {t.validation.map((v) => (
                      <div key={v.label} className='border-l border-white/20 pl-5'>
                        <dt className='font-display text-4xl font-light text-white md:text-5xl'>{v.value}</dt>
                        <dd className='mt-2 text-sm text-[#cfe1ff]'>{v.label}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {tab === 'Capacidades' && (
                <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                  {CAPABILITIES.map((c, i) => {
                    const Icon = c.icon;
                    return (
                      <GlowCard key={c.title} className='p-7'>
                        <span className='flex size-12 items-center justify-center rounded-xl bg-[#1f6fe5]/15 text-[#6cc4ff] ring-1 ring-[#6cc4ff]/30'>
                          <Icon className='size-5' aria-hidden />
                        </span>
                        <h3 className='mt-6 font-display text-xl font-light text-white'>{t.capabilities[i]?.title ?? c.title}</h3>
                        <p className='mt-2 text-sm text-[#9aa8c7]'>{t.capabilities[i]?.desc ?? c.desc}</p>
                      </GlowCard>
                    );
                  })}
                </div>
              )}

              {tab === 'Proceso' && (
                <ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-5'>
                  {STEPS.map((s, i) => (
                    <li key={s.num}>
                      <GlowCard className='p-6'>
                        <span className='text-gradient-logo font-display text-4xl font-light'>{s.num}</span>
                        <h3 className='mt-6 font-display text-xl font-light text-white'>{t.steps[i]?.title ?? s.title}</h3>
                        <p className='mt-2 text-sm text-[#9aa8c7]'>{t.steps[i]?.desc ?? s.desc}</p>
                      </GlowCard>
                    </li>
                  ))}
                </ol>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal className='mt-20 grid gap-10 border-t border-[#9cc8ff]/10 pt-14 md:grid-cols-2'>
          <h3 className='font-display text-3xl font-light text-white md:text-4xl'>
            {t.taglineA}{' '}
            <span className='text-gradient-logo'>{t.taglineB}</span>
          </h3>
          <div>
            <p className='leading-relaxed text-[#9aa8c7]'>
              {t.paragraph}
            </p>
            <div className='mt-7 flex flex-wrap gap-3'>
              {AREAS.map((a, i) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className='font-mono rounded-full border border-[#6cc4ff]/40 px-5 py-2 text-xs font-medium tracking-[0.16em] text-[#b9d8ff] uppercase transition-all hover:border-transparent hover:bg-[#1f6fe5] hover:text-white hover:shadow-[0_8px_24px_-6px_rgb(31_111_229/0.8)]'
                >
                  {t.areas[i] ?? a.label}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
