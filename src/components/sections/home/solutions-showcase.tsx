'use client';

import { Kinetic } from '@/components/animations/kinetic';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { Reveal } from '@/components/animations/reveal';
import { useT } from '@/i18n/use-locale';
import { cn } from '@/lib/utils';

import { CLINICIAN, Crop, type Img, VISOR } from './image-crop';

const AUTO_MS = 5000;

type Solution = {
  id: string;
  title: string;
  tagline: string;
  href: string;
  /** Recorte para la tablet (proporción 16:10) y para la pantalla del teléfono. */
  tablet: { img: Img; r: [number, number, number, number]; alt: string };
  phoneCrop: { img: Img; r: [number, number, number, number] };
  phone: { label: string; status: string; ok?: boolean };
};

const SOLUTIONS: Solution[] = [
  {
    id: 'tuberculosis',
    title: 'Tuberculosis',
    tagline: 'Detección asistida en radiografías de tórax',
    href: '/productos/reconocimiento-tuberculosis',
    tablet: { img: VISOR, r: [300, 118, 1017, 566], alt: 'Radiografía de tórax con regiones de atención marcadas por la IA' },
    phoneCrop: { img: VISOR, r: [156, 172, 278, 282] },
    phone: { label: 'Rx tórax PA', status: 'TB sospechosa' },
  },
  {
    id: 'anemia',
    title: 'Anemia',
    tagline: 'Análisis hematológico apoyado por IA',
    href: '/productos/reconocimiento-anemia',
    tablet: { img: CLINICIAN, r: [0, 240, 520, 565], alt: 'Radiografía de tórax en la estación de trabajo' },
    phoneCrop: { img: VISOR, r: [14, 168, 142, 288] },
    phone: { label: 'Hemograma', status: 'Hb baja', ok: false },
  },
  {
    id: 'ai-adoption',
    title: 'AI Adoption',
    tagline: 'Aprendizaje, mentoría y agentes para tu equipo',
    href: '/productos/ai-adoption-platform',
    tablet: { img: VISOR, r: [42, 0, 982, 587], alt: 'Plataforma de Liryal con herramientas de análisis asistido' },
    phoneCrop: { img: CLINICIAN, r: [125, 300, 345, 600] },
    phone: { label: 'Ruta de adopción', status: 'En curso', ok: true },
  },
  {
    id: 'automatizacion',
    title: 'IA y Automatización',
    tagline: 'Agentes y flujos en producción, no en demos',
    href: '/servicios/ia-y-automatizacion',
    tablet: { img: VISOR, r: [0, 100, 640, 500], alt: 'Flujo automatizado de revisión de estudios' },
    phoneCrop: { img: VISOR, r: [14, 322, 142, 450] },
    phone: { label: 'Flujo activo', status: 'Completado', ok: true },
  },
];

export function SolutionsShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const current = SOLUTIONS[active];
  const t = useT().home.solutions;
  const tx = (id: string) => t.items[id];

  useEffect(() => {
    if (reduce || paused) return;
    const id = setTimeout(
      () => setActive((i) => (i + 1) % SOLUTIONS.length),
      AUTO_MS,
    );
    return () => clearTimeout(id);
  }, [active, paused, reduce]);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      id='soluciones'
      className='relative scroll-mt-32 py-24 md:py-32'
    >
      <div aria-hidden className='pointer-events-none absolute top-1/4 -left-40 h-[520px] w-[620px] rounded-full bg-[#1f6fe5]/20 blur-[130px]' />
      <div className='relative mx-auto grid max-w-7xl items-center gap-16 px-6 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-16'>
        {/* Dispositivos */}
        <Reveal className='tone-keep relative pr-8 pb-8 sm:pr-14'>
          <div className='relative rounded-[2rem] bg-[linear-gradient(160deg,#1a2540,#0a0f1c)] p-3 shadow-[0_50px_120px_-30px_rgb(31_111_229/0.75)] ring-1 ring-[#9cc8ff]/20 sm:p-4'>
            <div className='relative aspect-[16/10] overflow-hidden rounded-[1.4rem] border border-white/10 bg-[radial-gradient(ellipse_at_30%_20%,#2a2a2e,#000_70%)]'>
              <AnimatePresence mode='popLayout' initial={false}>
                <motion.div
                  key={current.id}
                  className='absolute inset-0'
                  initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
                >
                  <Crop
                    img={current.tablet.img}
                    x0={current.tablet.r[0]}
                    y0={current.tablet.r[1]}
                    x1={current.tablet.r[2]}
                    y1={current.tablet.r[3]}
                    label={tx(current.id).alt}
                    className='absolute inset-0'
                  />
                  <div className='absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgb(2_5_12/0.55))]' />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Teléfono superpuesto */}
          <div className='absolute right-0 bottom-0 w-[30%] max-w-[170px]'>
            <div className='rounded-[1.6rem] bg-[#111] p-1.5 shadow-[0_25px_40px_-12px_rgb(0_0_0/0.55)] ring-1 ring-white/10'>
              <div className='relative aspect-[9/19] overflow-hidden rounded-[1.25rem] bg-black text-white'>
                <div className='absolute left-1/2 top-1.5 h-3 w-12 -translate-x-1/2 rounded-full bg-[#111]' />
                <div className='flex h-full flex-col px-2 pt-6 text-[7px] leading-tight sm:text-[8px]'>
                  <p className='text-center font-semibold'>Liryal · {tx(current.id).title}</p>
                  <p className='mt-1 rounded bg-white/10 py-0.5 text-center text-white/70'>
                    {tx(current.id).label}
                  </p>
                  <div className='mt-2 flex items-center justify-between text-white/60'>
                    <span>{t.result}</span>
                    <span
                      className={cn(
                        'font-semibold',
                        current.phone.ok ? 'text-emerald-400' : 'text-brand',
                      )}
                    >
                      {tx(current.id).status}
                    </span>
                  </div>
                  <div className='relative mt-2 flex-1 overflow-hidden rounded border border-white/15'>
                    <Crop
                      img={current.phoneCrop.img}
                      x0={current.phoneCrop.r[0]}
                      y0={current.phoneCrop.r[1]}
                      x1={current.phoneCrop.r[2]}
                      y1={current.phoneCrop.r[3]}
                      label=''
                      className='absolute inset-0'
                    />
                  </div>
                  <p className='py-2 text-center text-[6px] text-white/40'>
                    {t.footnote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Lista de soluciones */}
        <div>
          <Reveal>
            <h2 className='font-display text-4xl font-light tracking-tight text-white sm:text-5xl'>
              <Kinetic>{t.title}</Kinetic>{' '}
              <Kinetic wordClassName='text-gradient-logo'>{t.highlight}</Kinetic>
            </h2>
          </Reveal>

          <ul className='mt-12 space-y-2'>
            {SOLUTIONS.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.id}>
                  <div className='flex items-start justify-between gap-6'>
                    <button
                      type='button'
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-expanded={isActive}
                      className={cn(
                        'py-3 text-left font-display text-2xl font-light transition-colors sm:text-3xl',
                        isActive
                          ? 'text-gradient-logo'
                          : 'text-[#5d6a8a] hover:text-[#9aa8c7]',
                      )}
                    >
                      {tx(s.id).title}
                    </button>
                    {isActive && (
                      <Link
                        href={s.href}
                        aria-label={`${t.see} ${tx(s.id).title}`}
                        className='mt-2 flex size-12 shrink-0 items-center justify-center rounded-full border border-[#6cc4ff]/50 text-[#b9d8ff] shadow-[0_0_30px_-8px_rgb(59_140_255/0.8)] transition-colors hover:border-transparent hover:bg-[#1f6fe5] hover:text-white'
                      >
                        <ArrowUpRight className='size-5' aria-hidden />
                      </Link>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        key='tagline'
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
                        className='overflow-hidden text-lg text-[#c9d6f0] sm:text-xl'
                      >
                        <span className='block pb-3'>{tx(s.id).tagline}</span>
                        <span className='mb-3 block h-px w-full overflow-hidden bg-white/10'>
                          <motion.span
                            key={`${s.id}-${paused}`}
                            className='block h-full origin-left bg-gradient-to-r from-[#1f6fe5] to-[#6cc4ff]'
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: paused || reduce ? 0 : AUTO_MS / 1000,
                              ease: 'linear',
                            }}
                          />
                        </span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
