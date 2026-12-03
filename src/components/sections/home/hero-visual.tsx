'use client';

import { BellRing, Stethoscope } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

import { LogoOrbit, NetworkGlobe } from '@/components/effects/network-globe';
import { useT } from '@/i18n/use-locale';

import { Crop, GRADCAM_HEATMAP, GRADCAM_OVERLAY } from './image-crop';

const EASE = [0.22, 1, 0.36, 1] as const;

function Float({
  children,
  className,
  delay = 0,
  amp = 10,
  dur = 6,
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
      initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -amp, 0] }}
      transition={
        reduce
          ? undefined
          : {
              opacity: { duration: 0.8, delay, ease: EASE },
              scale: { duration: 0.8, delay, ease: EASE },
              y: { duration: dur, delay: delay + 0.8, repeat: Infinity, ease: 'easeInOut' },
            }
      }
    >
      {children}
    </motion.div>
  );
}

/** Trazo fino que se dibuja al entrar. */
function Line({ d, delay = 0 }: { d: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.path
      d={d}
      fill='none'
      stroke='currentColor'
      strokeWidth={1}
      vectorEffect='non-scaling-stroke'
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.4, delay, ease: EASE }}
    />
  );
}

export function HeroVisual() {
  const reduce = useReducedMotion();
  const t = useT().home.hero.visual;

  return (
    <div className='relative mx-auto aspect-square w-full max-w-[600px] select-none'>
      {/* Líneas guía al estilo de visor clínico */}
      <svg aria-hidden viewBox='0 0 600 600' className='absolute inset-0 size-full text-[#9cc8ff]/25'>
        <Line d='M 30 300 V 590' delay={0.2} />
        <Line d='M 250 120 V 590' delay={0.3} />
        <Line d='M 30 590 H 250' delay={0.4} />
        <circle cx='398' cy='210' r='245' fill='none' stroke='currentColor' strokeOpacity={0.5} />
        <circle cx='398' cy='210' r='290' fill='none' stroke='currentColor' strokeOpacity={0.3} />
        {/* mira alrededor del mapa de calor */}
        <g className='text-[#9cc8ff]/50'>
          <Line d='M 196 440 A 108 108 0 0 1 330 366' delay={0.6} />
          <Line d='M 372 392 A 108 108 0 0 1 340 571' delay={0.7} />
          <Line d='M 290 578 A 108 108 0 0 1 193 488' delay={0.8} />
          <circle cx='300' cy='470' r='128' fill='none' stroke='currentColor' strokeOpacity={0.5} strokeDasharray='2 6' />
          <Line d='M 300 336 V 352' delay={0.9} />
          <Line d='M 166 470 H 182' delay={0.9} />
          <Line d='M 418 470 H 434' delay={0.9} />
        </g>
        {/* línea guía hacia la nota */}
        <g className='text-[#6cc4ff]/80'>
          <Line d='M 300 470 L 388 470 L 414 515 H 432' delay={1.3} />
          <circle cx='300' cy='470' r='3' fill='#6cc4ff' />
        </g>
      </svg>

      {/* Planeta de red, como el del logo */}
      <Float className='absolute top-[1%] right-[1%] size-[68%]' delay={0.1} amp={6} dur={9}>
        <div className='relative size-full'>
          <div aria-hidden className='absolute inset-[8%] rounded-full bg-[#1f6fe5]/50 blur-[60px]' />
          <NetworkGlobe className='relative' />
          <LogoOrbit className='logo-orbit absolute -inset-[7%] size-[114%] drop-shadow-[0_0_18px_rgb(255_255_255/0.45)]' />
        </div>
      </Float>

      {/* Contorno de teléfono con la radiografía original */}
      <Float className='absolute top-[6%] left-[5%] w-[36%]' delay={0.35} amp={8} dur={7}>
        <div className='relative aspect-[9/17] rounded-[2.2rem] border border-[#9cc8ff]/30 bg-[#02050c]/30 backdrop-blur-[2px]'>
          <div className='absolute top-0 left-1/2 h-4 w-1/3 -translate-x-1/2 rounded-b-xl border border-t-0 border-[#9cc8ff]/30' />
          <div className='tone-keep absolute inset-x-[7%] top-[12%] overflow-hidden rounded-xl border border-white/20 bg-black shadow-[0_20px_50px_-10px_rgb(31_111_229/0.6)]'>
            <div className='relative aspect-[4/5]'>
              <Crop
                img={GRADCAM_OVERLAY}
                x0={30}
                y0={0}
                x1={390}
                y1={392}
                label={t.overlay}
                className='absolute inset-0'
              />
              <motion.span
                aria-hidden
                className='absolute inset-x-0 h-14 bg-[linear-gradient(180deg,transparent,rgb(108_196_255/0.45),transparent)]'
                initial={{ top: '-20%' }}
                animate={reduce ? undefined : { top: ['-20%', '105%'] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'linear', repeatDelay: 0.6 }}
              />
              <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-2'>
                <p className='font-mono text-[9px] tracking-wider text-[#9cc8ff] uppercase'>{t.xrayTag}</p>
              </div>
            </div>
          </div>
        </div>
      </Float>

      {/* Alerta flotante */}
      <Float className='absolute top-[52%] left-0 z-10 w-[44%]' delay={0.9} amp={5} dur={5}>
        <div className='glass border-gradient flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_20px_50px_-15px_rgb(31_111_229/0.7)]'>
          <span className='relative flex size-8 shrink-0 items-center justify-center rounded-full bg-[#1f6fe5]/25 text-[#6cc4ff]'>
            <span className='absolute inset-0 animate-ping rounded-full bg-[#6cc4ff]/25 motion-reduce:animate-none' />
            <BellRing className='size-4' aria-hidden />
          </span>
          <p className='text-[12px] leading-tight text-[#cfe1ff]'>
            {t.alert}
            <span className='block text-[11px] text-[#8794b3]'>{t.alertSub}</span>
          </p>
        </div>
      </Float>

      {/* Mapa de calor Grad-CAM en círculo, centrado en la mira (300,470 del viewBox) */}
      <motion.div
        className='absolute top-[78.33%] left-1/2 size-[29%] -translate-x-1/2 -translate-y-1/2'
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
      >
        <div className='size-full overflow-hidden rounded-full p-1.5 ring-1 ring-[#9cc8ff]/40'>
          <div className='size-full overflow-hidden rounded-full shadow-[0_0_50px_-5px_rgb(108_196_255/0.6)]'>
            <Crop img={GRADCAM_HEATMAP} x0={40} y0={30} x1={392} y1={382} label={t.heatmap} className='size-full' />
          </div>
        </div>
      </motion.div>

      {/* Nota de acción recomendada */}
      <motion.div
        className='absolute right-0 bottom-[7%] w-[28%]'
        initial={reduce ? false : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 1.8, ease: EASE }}
      >
        <div className='flex items-start gap-2.5'>
          <span className='flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#3b8cff] to-[#1f6fe5] text-white shadow-[0_0_20px_-2px_rgb(59_140_255/0.9)]'>
            <Stethoscope className='size-3.5' aria-hidden />
          </span>
          <p className='text-[11px] leading-snug text-[#9aa8c7]'>
            <span className='block font-semibold text-[#cfe1ff]'>{t.action}:</span>
            {t.actionText}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
