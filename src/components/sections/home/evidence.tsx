'use client';

import { ArrowUpRight } from 'lucide-react';

import { Stagger, StaggerItem } from '@/components/animations/stagger';
import { Container } from '@/components/ui/container';
import { ORCID_URL, PUBLICATIONS } from '@/content/publications';
import { useLocale } from '@/i18n/use-locale';

import { GlowCard, NavyBackdrop, SectionHeader } from './home-ui';

const COPY = {
  es: {
    eyebrow: 'Impacto y evidencia',
    title: 'Publicado, revisado por pares,',
    highlight: 'probado en la práctica.',
    description:
      'Nuestros modelos se validan con método científico y se publican en revistas y congresos indexados.',
    journal: 'Revista',
    conference: 'Congreso',
    all: 'Ver todas las publicaciones en ORCID',
    read: 'Leer artículo',
  },
  en: {
    eyebrow: 'Impact & evidence',
    title: 'Published, peer-reviewed,',
    highlight: 'proven in practice.',
    description:
      'Our models are validated with scientific rigor and published in indexed journals and conferences.',
    journal: 'Journal',
    conference: 'Conference',
    all: 'See all publications on ORCID',
    read: 'Read paper',
  },
} as const;

export function Evidence() {
  const locale = useLocale();
  const t = COPY[locale];

  return (
    <section id='evidencia' className='relative scroll-mt-32 py-24 md:py-32'>
      <NavyBackdrop glow='left' />
      <Container className='relative'>
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        >
          <a
            href={ORCID_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='group inline-flex shrink-0 items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#6cc4ff] uppercase'
          >
            {t.all}
            <ArrowUpRight className='size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
          </a>
        </SectionHeader>

        <Stagger className='mt-16 grid gap-4 md:grid-cols-2'>
          {PUBLICATIONS.map((p) => (
            <StaggerItem key={p.id} className='h-full'>
              <GlowCard className='flex flex-col p-6 sm:p-8'>
                <div className='flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[#9cc8ff] uppercase'>
                  <span>{p.year}</span>
                  <span className='h-px w-6 bg-current opacity-40' aria-hidden />
                  <span>{p.type === 'journal' ? t.journal : t.conference}</span>
                  <span className='rounded-full border border-[#6cc4ff]/30 px-2 py-0.5 text-[#6cc4ff]'>
                    {p.area[locale]}
                  </span>
                </div>
                <h3 className='mt-5 font-display text-xl font-light text-white sm:text-2xl'>
                  {p.title}
                </h3>
                <p className='mt-3 text-sm text-[#9aa8c7] italic'>{p.venue}</p>
                <div className='mt-auto flex items-center justify-between gap-4 pt-6'>
                  {p.doi ? (
                    <span className='font-mono text-[11px] text-[#9aa8c7]'>DOI {p.doi}</span>
                  ) : (
                    <span />
                  )}
                  {p.url && (
                    <a
                      href={p.url}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='group inline-flex items-center gap-1.5 text-sm font-medium text-[#6cc4ff]'
                    >
                      {t.read}
                      <ArrowUpRight className='size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                    </a>
                  )}
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
