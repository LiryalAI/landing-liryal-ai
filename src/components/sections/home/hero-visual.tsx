'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { BellRing, FileCheck2 } from 'lucide-react';

import { LogoOrbit, NetworkGlobe } from '@/components/effects/network-globe';
import { useT } from '@/i18n/use-locale';

import { Crop, GRADCAM_HEATMAP, GRADCAM_OVERLAY } from './image-crop';

const EMPH = [0.2, 0, 0, 1] as const;
const GLIDE = [0.45, 0, 0.15, 1] as const;

/** Aparece con blur-up y luego flota. */
function Panel({
  children,
  className,
  delay = 0,
  amp = 6,
  dur = 7,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  amp?: number;
  dur?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(10px)' }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, filter: 'blur(0px)', y: [0, -amp, 0] }}
      transition={
        reduce
          ? undefined
          : {
              opacity: { duration: 0.8, delay, ease: EMPH },
              filter: { duration: 0.8, delay, ease: EMPH },
              y: { duration: dur, delay: delay + 0.8, repeat: Infinity, ease: 'easeInOut' },
            }
      }
    >
      {children}
    </motion.div>
  );
}

/** Línea guía que se dibuja, con nodo pulsante en su origen. */
function Lead({ d, from, delay }: { d: string; from: [number, number]; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <g>
      <motion.path
        d={d}
        className='hero-lead'
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay, ease: GLIDE }}
      />
      <motion.circle
        cx={from[0]}
        cy={from[1]}
        r={4}
        className='hero-node'
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.35, delay, ease: EMPH }}
      />
      {!reduce && (
        <motion.circle
          cx={from[0]}
          cy={from[1]}
          r={4}
          className='hero-node-pulse'
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: [1, 3.2], opacity: [0.7, 0] }}
          transition={{ duration: 1.8, delay: delay + 0.4, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
    </g>
  );
}

/** Etiqueta de detector: punto de color, nombre en DM Mono y puntuación con barra. */
function Detector({ label, value, tone, delay }: { label: string; value: number; tone: 'coral' | 'blue'; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <div className='hero-chip w-max min-w-[8.5rem] rounded-2xl px-3.5 py-3'>
      <div className='flex items-center justify-between gap-4 whitespace-nowrap'>
        <span className='flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase hero-chip-label'>
          <span className={tone === 'coral' ? 'size-1.5 rounded-full bg-[#ff5a4a]' : 'size-1.5 rounded-full bg-[#1f6fe5]'} />
          {label}
        </span>
        <span className='shrink-0 font-mono text-xs hero-chip-value'>{value.toFixed(2)}</span>
      </div>
      <div className='mt-2 h-1 overflow-hidden rounded-full bg-[#9cc8ff]/20'>
        <motion.div
          className={
            'h-full rounded-full ' +
            (tone === 'coral' ? 'bg-gradient-to-r from-[#ff8a7a] to-[#ff5a4a]' : 'bg-gradient-to-r from-[#6cc4ff] to-[#1f6fe5]')
          }
          initial={reduce ? false : { width: '0%' }}
          animate={{ width: `${value * 100}%` }}
          transition={{ duration: 1.2, delay: delay + 0.4, ease: GLIDE }}
        />
      </div>
    </div>
  );
}

/**
 * Hero estilo qure.ai: la persona delante del planeta de red y, alrededor,
 * etiquetas de los detectores de la IA conectadas por líneas que se dibujan.
 * Coordenadas del SVG: 600 × 545 (mismo aspecto que el contenedor).
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const t = useT().home.hero.visual;

  return (
    <div className='hero-visual relative mx-auto aspect-[1.1] w-full max-w-[680px] select-none'>
      {/* Retícula de puntos */}
      <div aria-hidden className='hero-dots absolute top-[18%] right-[2%] h-[40%] w-[30%]' />
      <div aria-hidden className='hero-dots absolute bottom-[10%] left-[4%] h-[28%] w-[26%]' />

      {/* Planeta de red detrás de la cabeza */}
      <motion.div
        className='absolute top-[-6%] left-[27%] size-[60%]'
        initial={reduce ? false : { opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.1, delay: 0.05, ease: EMPH }}
      >
        <motion.div
          className='relative size-full'
          animate={reduce ? undefined : { rotate: [0, 4, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div aria-hidden className='absolute inset-[10%] rounded-full bg-[#1f6fe5]/35 blur-[60px]' />
          <NetworkGlobe className='relative' />
          <LogoOrbit className='logo-orbit absolute -inset-[7%] size-[114%] drop-shadow-[0_0_18px_rgb(255_255_255/0.45)]' />
        </motion.div>
      </motion.div>

      {/* Persona */}
      <motion.div
        className='hero-person absolute bottom-0 left-[24%] w-[56%]'
        initial={reduce ? false : { opacity: 0, y: 40, filter: 'blur(12px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.1, delay: 0.25, ease: EMPH }}
      >
        <Image
          src='/products/persona-hero.webp'
          alt={t.patient}
          width={1000}
          height={1068}
          priority
          sizes='(min-width: 1024px) 380px, 55vw'
          className='h-auto w-full'
        />
      </motion.div>

      {/* Líneas desde el tórax hacia cada etiqueta */}
      <svg aria-hidden viewBox='0 0 600 545' className='pointer-events-none absolute inset-0 z-[5] size-full overflow-visible'>
        <Lead from={[262, 420]} d='M 262 420 H 200 L 176 380 H 150' delay={1.0} />
        <Lead from={[350, 395]} d='M 350 395 L 392 300 H 440' delay={1.25} />
        <Lead from={[372, 455]} d='M 372 455 H 430 L 452 432' delay={1.5} />
        <Lead from={[300, 470]} d='M 300 470 V 505 H 150' delay={1.75} />
      </svg>

      {/* Radiografía con mapa de la IA */}
      <Panel className='absolute top-[6%] left-0 z-10 w-[27%]' delay={0.6} amp={7} dur={8}>
        <div className='hero-chip overflow-hidden rounded-2xl p-1.5'>
          <div className='tone-keep relative aspect-[4/5] overflow-hidden rounded-xl bg-black'>
            <Crop img={GRADCAM_OVERLAY} x0={30} y0={0} x1={390} y1={392} label={t.overlay} className='absolute inset-0' />
            {!reduce && (
              <motion.span
                aria-hidden
                className='absolute inset-x-0 h-10 bg-[linear-gradient(180deg,transparent,rgb(108_196_255/0.55),transparent)]'
                initial={{ top: '-20%' }}
                animate={{ top: ['-20%', '105%'] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'linear', repeatDelay: 0.8 }}
              />
            )}
          </div>
          <p className='truncate px-1.5 pt-2 pb-1 font-mono text-[9px] tracking-[0.04em] whitespace-nowrap uppercase hero-chip-label sm:px-2 sm:text-[10px] sm:tracking-[0.12em]'>{t.xrayTag}</p>
        </div>
      </Panel>

      {/* Píldora de triaje */}
      <Panel className='absolute top-[62%] left-[-2%] z-10' delay={1.1} amp={4} dur={6}>
        <div className='hero-chip flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5'>
          <span className='relative flex size-7 items-center justify-center rounded-full bg-[#ff5a4a] text-white'>
            {!reduce && <span className='absolute inset-0 animate-ping rounded-full bg-[#ff5a4a]/40' />}
            <BellRing className='relative size-3.5' aria-hidden />
          </span>
          <span className='leading-tight'>
            <span className='block font-mono text-[10px] tracking-[0.12em] uppercase hero-chip-label'>{t.triage}</span>
            <span className='block text-[12px] hero-chip-value'>{t.alert}</span>
          </span>
        </div>
      </Panel>

      {/* Detectores a la derecha */}
      <Panel className='absolute top-[27%] right-[-2%] z-10 hidden sm:block' delay={1.2} amp={4} dur={7.5}>
        <Detector label={t.tumors} value={0.84} tone='coral' delay={1.2} />
      </Panel>
      <Panel className='absolute top-[44%] right-[-1%] z-10' delay={1.35} amp={5} dur={7}>
        <Detector label={t.nodule} value={0.87} tone='coral' delay={1.35} />
      </Panel>
      <Panel className='absolute top-[70%] right-[2%] z-10' delay={1.6} amp={5} dur={8}>
        <Detector label={t.tb} value={0.92} tone='blue' delay={1.6} />
      </Panel>
      <Panel className='absolute top-[47%] left-[1%] z-10 hidden sm:block' delay={1.45} amp={4} dur={7}>
        <Detector label={t.anemia} value={0.79} tone='blue' delay={1.45} />
      </Panel>

      {/* Mapa de calor + informe listo */}
      <Panel className='absolute top-[2%] right-[4%] z-10 w-[17%]' delay={0.85} amp={6} dur={9}>
        <div className='hero-chip rounded-full p-1'>
          <div className='tone-keep aspect-square overflow-hidden rounded-full'>
            <Crop img={GRADCAM_HEATMAP} x0={40} y0={30} x1={392} y1={382} label={t.heatmap} className='size-full' />
          </div>
        </div>
      </Panel>
      <Panel className='absolute bottom-[3%] left-[6%] z-10' delay={1.9} amp={3} dur={6}>
        <div className='hero-chip flex items-center gap-2 rounded-full px-3 py-1.5'>
          <FileCheck2 className='size-3.5 text-[#1f6fe5]' aria-hidden />
          <span className='font-mono text-[10px] tracking-[0.12em] uppercase hero-chip-label'>{t.report}</span>
          <span className='font-mono text-[10px] hero-chip-value'>· 12 s</span>
        </div>
      </Panel>
    </div>
  );
}
