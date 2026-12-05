'use client';

import { useRef } from 'react';

import { KineticText } from '@/components/animations/kinetic-text';
import { MetaIn } from '@/components/animations/meta-in';
import { Container } from '@/components/ui/container';
import { useLocale } from '@/i18n/use-locale';
import {
  gsap,
  prefersReducedMotion,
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
 * "Punto de vista" estilo qure.ai. En escritorio la sección se fija y el scroll
 * dirige la escena: las letras de la 1ª frase ruedan hacia arriba (tambor 3D),
 * un barrido de color cruza la pantalla y la 2ª frase entra rodando.
 * En móvil o con movimiento reducido, cada frase aparece al entrar en pantalla.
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

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const frames = gsap.utils.toArray<HTMLElement>('[data-pov-frame]', el);
        const letters = frames.map((f) => f.querySelectorAll<HTMLElement>('[data-k]'));
        const sweep = el.querySelector<HTMLElement>('[data-sweep]');
        const ST = 0.012;

        gsap.set(frames, { autoAlpha: 1 });
        gsap.set(letters[1], { yPercent: 165, rotationX: -80 });

        const tl = gsap.timeline({
          defaults: { ease: 'emph' },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: '+=220%',
            pin: true,
            scrub: 0.8,
          },
        });

        // Entrada de la frase 1
        tl.fromTo(
          letters[0],
          { yPercent: 165, rotationX: -80 },
          { yPercent: 0, rotationX: 0, duration: 0.9, stagger: ST },
        )
          .fromTo(sweep, { xPercent: -90, opacity: 0 }, { xPercent: -20, opacity: 0.9, duration: 1.2, ease: 'glide' }, 0)
          .to({}, { duration: 0.6 })
          // Barrido cruza y cambia de frase
          .to(sweep, { xPercent: 90, opacity: 0.9, duration: 1.6, ease: 'glide' })
          .to(
            letters[0],
            { yPercent: -165, rotationX: 80, duration: 0.8, stagger: ST, ease: 'glide' },
            '<+0.1',
          )
          .to(letters[1], { yPercent: 0, rotationX: 0, duration: 0.9, stagger: ST }, '<+0.45')
          .to(sweep, { opacity: 0.45, duration: 0.6, ease: 'glide' })
          .to({}, { duration: 0.5 });
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-pov-frame]', el).forEach((f) => {
          gsap.fromTo(
            f.querySelectorAll('[data-k]'),
            { yPercent: 165, rotationX: -80 },
            {
              yPercent: 0,
              rotationX: 0,
              duration: 0.9,
              ease: 'emph',
              stagger: 0.015,
              scrollTrigger: { trigger: f, start: 'top 80%', once: true },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [locale] },
  );

  return (
    <section ref={ref} className='pov relative overflow-hidden lg:h-screen'>
      {/* Manchas de luz que derivan + barrido de color */}
      <div aria-hidden className='pointer-events-none absolute inset-0'>
        <div className='pov-blob pov-blob--a' />
        <div className='pov-blob pov-blob--b' />
        <div className='pov-blob pov-blob--c' />
        <div data-sweep className='pov-sweep' />
      </div>

      <Container className='relative flex h-full flex-col py-24 lg:py-20'>
        <MetaIn className='font-mono text-xs tracking-[0.14em] text-[#6cc4ff] uppercase'>
          {t.label}
        </MetaIn>

        <div className='relative mt-12 grid flex-1 items-center gap-24 lg:mt-0 lg:gap-0'>
          {t.statements.map(([a, b], i) => (
            <p
              key={`${locale}-${i}`}
              data-pov-frame
              className='font-display text-[clamp(2.6rem,7.5vw,7rem)] leading-[1.02] font-light tracking-[-0.035em] lg:col-start-1 lg:row-start-1 lg:text-center'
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
