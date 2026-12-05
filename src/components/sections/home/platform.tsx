'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Activity, ArrowUpRight, Droplet, Hospital, ListOrdered, ScanLine } from 'lucide-react';

import { Reveal } from '@/components/animations/reveal';
import { Container } from '@/components/ui/container';
import { useT } from '@/i18n/use-locale';
import { cn } from '@/lib/utils';

import { GlowCard, NavyBackdrop, SectionHeader } from './home-ui';

const ITEMS = [
  {
    icon: ScanLine,
    title: 'Visión clínica',
    desc: 'Visor radiológico con detección asistida de tuberculosis y anemia, mapas de atención explicables y reportes listos para el médico.',
    href: '/productos/reconocimiento-tuberculosis',
    featured: true,
  },
  {
    icon: Activity,
    title: 'Cáncer de pulmón',
    desc: 'Señala nódulos sospechosos en radiografías de tórax y prioriza los casos.',
    href: '/productos/deteccion-cancer-pulmon',
  },
  {
    icon: Droplet,
    title: 'Anemia',
    desc: 'Análisis hematológico asistido por inteligencia artificial.',
    href: '/productos/reconocimiento-anemia',
  },
  {
    icon: ListOrdered,
    title: 'Triaje con IA',
    desc: 'Prioriza los estudios urgentes para que el radiólogo los vea primero.',
    href: '/productos/reconocimiento-tuberculosis',
  },
  {
    icon: Hospital,
    title: 'Integración clínica',
    desc: 'Conexión con PACS, HIS y los sistemas de tu hospital.',
    href: '/contacto',
  },
];

export function Platform() {
  const t = useT().home.platform;
  return (
    <section id='plataforma' className='relative scroll-mt-32 py-24 md:py-32'>
      <NavyBackdrop glow='left' />
      <Container className='relative'>
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        />

        <div className='mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2'>
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={i * 0.06}
                className={cn('h-full', item.featured && 'md:col-span-2 lg:row-span-2')}
              >
                <Link href={item.href} className='block h-full'>
                  <GlowCard className={cn('flex flex-col p-7', item.featured && 'lg:p-10')}>
                    {item.featured && (
                      <div aria-hidden className='absolute top-24 -right-24 w-[85%] rotate-[-4deg] overflow-hidden rounded-xl opacity-50 ring-1 ring-[#9cc8ff]/20 transition-all duration-700 [mask-image:linear-gradient(200deg,#000_30%,transparent_80%)] group-hover:rotate-[-2deg] group-hover:opacity-80'>
                        <Image src='/products/visor-radiologico.jpg' alt='' width={1024} height={587} sizes='40vw' className='h-auto w-full' />
                      </div>
                    )}
                    <div className='relative flex h-full flex-col'>
                      <div className='flex items-start justify-between'>
                        <span
                          className={cn(
                            'flex items-center justify-center rounded-xl bg-gradient-to-br from-[#3b8cff] to-[#1f6fe5] text-white shadow-[0_10px_30px_-8px_rgb(31_111_229/0.8)]',
                            item.featured ? 'size-14' : 'size-11',
                          )}
                        >
                          <Icon className={item.featured ? 'size-7' : 'size-5'} strokeWidth={1.6} aria-hidden />
                        </span>
                        <span className='flex size-9 items-center justify-center rounded-full border border-[#9cc8ff]/20 text-[#9cc8ff] transition-all group-hover:rotate-45 group-hover:border-[#6cc4ff] group-hover:bg-[#1f6fe5] group-hover:text-white'>
                          <ArrowUpRight className='size-4' aria-hidden />
                        </span>
                      </div>
                      <div className='mt-auto pt-10'>
                        <h3
                          className={cn(
                            'font-display font-light text-white',
                            item.featured ? 'text-3xl md:text-4xl' : 'text-xl',
                          )}
                        >
                          {t.items[i]?.title ?? item.title}
                        </h3>
                        <p
                          className={cn(
                            'mt-3 leading-relaxed text-[#9aa8c7]',
                            item.featured ? 'max-w-md text-base' : 'text-sm',
                          )}
                        >
                          {t.items[i]?.desc ?? item.desc}
                        </p>
                        {item.featured && (
                          <div className='mt-8 flex flex-wrap gap-2'>
                            {t.tags.map((tag) => (
                              <span
                                key={tag}
                                className='rounded-full border border-[#9cc8ff]/20 bg-[#1f6fe5]/10 px-3 py-1 text-xs text-[#b9d8ff]'
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </GlowCard>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
