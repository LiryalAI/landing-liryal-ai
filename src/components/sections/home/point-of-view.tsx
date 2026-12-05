'use client';

import { useRef } from 'react';

import { KineticText } from '@/components/animations/kinetic-text';
import { MetaIn } from '@/components/animations/meta-in';
import { Container } from '@/components/ui/container';
import { useLocale } from '@/i18n/use-locale';
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  registerGsapPlugins,
  useGSAP,
} from '@/lib/animations/gsap-config';

const COPY = {
  es: {
    label: 'Nuestra visión',
    statements: [
      ['IA clínica', 'basada en evidencia'],
      ['Del diagnóstico', 'a la acción'],
    ],
  },
  en: {
    label: 'Our point of view',
    statements: [
      ['Clinical AI', 'grounded in evidence'],
      ['From detection', 'to action'],
    ],
  },
} as const;

/**
 * "Punto de vista" estilo qure.ai: las dos frases se alternan en el mismo sitio.
 * Las letras entran y salen rodando (tambor 3D) mientras un barrido de color
 * cruza el fondo. Corre en bucle solo mientras la sección está en pantalla.
 * Con movimiento reducido se ve la 1ª frase fija.
 */
export function PointOfView() {
  const locale = useLocale();
  const t = COPY[locale];
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      const frames = gsap.utils.toArray<HTMLElement>('[data-pov-frame]', el);
      const letters = frames.map((f) => f.querySelectorAll<HTMLElement>('[data-k]'));
      const sweep = el.querySelector<HTMLElement>('[data-sweep]');
      const ST = 0.014;
      const IN = { yPercent: 0, rotationX: 0, duration: 0.9, stagger: ST, ease: 'emph' };
      const OUT = { yPercent: -165, rotationX: 80, duration: 0.7, stagger: ST, ease: 'glide' };

      // Las frases se alternan en el mismo sitio (sin fijar la sección), como qure.ai.
      gsap.set(frames, { autoAlpha: 1 });
      gsap.set(letters, { yPercent: 165, rotationX: -80 });

      const tl = gsap.timeline({ repeat: -1, paused: true });
      letters.forEach((l, i) => {
        tl.to(l, IN)
          .to(sweep, { xPercent: i % 2 ? -40 : 40, opacity: 0.85, duration: 1.4, ease: 'glide' }, '<')
          .to({}, { duration: 2.2 })
          .to(l, OUT)
          .set(l, { yPercent: 165, rotationX: -80 });
      });

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 75%',
        end: 'bottom 25%',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      });

      return () => {
        st.kill();
        tl.kill();
      };
    },
    { scope: ref, dependencies: [locale] },
  );

  return (
    <section ref={ref} className='pov relative overflow-hidden'>
      {/* Manchas de luz que derivan + barrido de color */}
      <div aria-hidden className='pointer-events-none absolute inset-0'>
        <div className='pov-blob pov-blob--a' />
        <div className='pov-blob pov-blob--b' />
        <div className='pov-blob pov-blob--c' />
        <div data-sweep className='pov-sweep' />
      </div>

      <Container className='relative flex flex-col py-20 md:py-28'>
        <MetaIn className='font-mono text-xs tracking-[0.14em] text-[#6cc4ff] uppercase'>
          {t.label}
        </MetaIn>

        <div className='relative mt-10 grid min-h-[2.3em] items-center text-[clamp(2.6rem,7.5vw,7rem)] md:mt-12'>
          {t.statements.map(([a, b], i) => (
            <p
              key={`${locale}-${i}`}
              data-pov-frame
              className={`${i > 0 ? 'invisible ' : ''}col-start-1 row-start-1 font-display text-[1em] leading-[1.02] font-light tracking-[-0.035em] [perspective:600px] lg:text-center`}
            >
              <span className='block text-[0.5em] lg:-translate-x-[18%]'>
                <KineticText text={a} gradient manual />
              </span>
              <span className='block'>
                <KineticText text={b} gradient manual />
              </span>
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
