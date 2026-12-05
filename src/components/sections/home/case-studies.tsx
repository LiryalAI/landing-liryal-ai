'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { Reveal } from '@/components/animations/reveal';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { CASE_STUDIES } from '@/content/case-studies';
import { useT } from '@/i18n/use-locale';

import { NavyBackdrop, SectionHeader } from './home-ui';

/** Imagen de portada por caso; sin imagen se usa una portada gráfica con la métrica. */
const THUMBS: Record<string, string> = {
  'health-ai': '/products/gradcam-overlay.jpg',
  'lung-cancer': '/products/tac-nodulo-seguimiento.webp',
  anemia: '/products/frotis-anemia.webp',
};

export function CaseStudies() {
  const t = useT().home.cases;

  return (
    <section id='casos' className='relative scroll-mt-32 py-24 md:py-32'>
      <NavyBackdrop glow='right' />
      <Container className='relative'>
        <SectionHeader eyebrow={t.eyebrow} title={t.title} highlight={t.highlight}>
          <Button href='/contacto' variant='outline' className='border-[#9cc8ff]/25 hover:border-[#9cc8ff]/60'>
            {t.all}
          </Button>
        </SectionHeader>

        <div className='mt-14 grid gap-6 md:grid-cols-3'>
          {CASE_STUDIES.map((study, i) => {
            const thumb = THUMBS[study.id];
            const tx = t.items[i];
            return (
              <Reveal key={study.id} delay={i * 0.08} className='h-full'>
                <Link
                  href={study.href}
                  className='glass group flex h-full flex-col rounded-[2rem] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-25px_rgb(31_111_229/0.55)]'
                >
                  {/* Portada */}
                  <div className='tone-keep relative aspect-[16/9] overflow-hidden rounded-[1.4rem] bg-[radial-gradient(ellipse_at_30%_20%,#2f86ff,#0a2a63_60%,#02050c)]'>
                    {thumb ? (
                      <Image
                        src={thumb}
                        alt=''
                        fill
                        sizes='(min-width: 768px) 33vw, 100vw'
                        className='object-cover transition-transform duration-700 group-hover:scale-105'
                      />
                    ) : (
                      <>
                        <div className='bg-grid-navy absolute inset-0' />
                        <div className='absolute -right-10 -bottom-10 size-40 rounded-full border border-white/15' />
                        <div className='absolute -right-4 -bottom-4 size-24 rounded-full border border-white/20' />
                        <span className='text-gradient-logo absolute inset-0 flex items-center justify-center font-display text-3xl font-light'>
                          {tx?.metric}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Etiqueta */}
                  <span className='mt-6 w-fit rounded-md bg-[#1f6fe5] px-2.5 py-1 text-xs font-medium text-white'>
                    {tx?.industry ?? study.industry}
                  </span>

                  {/* Título + flecha */}
                  <div className='mt-5 flex items-start justify-between gap-4'>
                    <h3 className='font-display text-xl leading-snug font-light text-white'>
                      {tx?.title ?? study.title}
                    </h3>
                    <span
                      aria-hidden
                      className='flex size-9 shrink-0 items-center justify-center rounded-full border border-[#9cc8ff]/30 text-[#9cc8ff] transition-all group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[#1f6fe5] group-hover:text-white'
                    >
                      <ArrowUpRight className='size-4' />
                    </span>
                  </div>

                  {/* Descripción */}
                  <p className='mt-4 flex-1 text-sm leading-relaxed text-[#9aa8c7]'>
                    {tx?.result ?? study.result}
                  </p>
                  <span className='sr-only'>{t.detail}</span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
