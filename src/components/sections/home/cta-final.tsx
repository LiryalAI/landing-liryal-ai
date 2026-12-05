'use client';

import { Kinetic } from '@/components/animations/kinetic';
import { ArrowUpRight } from 'lucide-react';

import { Magnetic } from '@/components/animations/magnetic';
import { Reveal } from '@/components/animations/reveal';
import { ParticleWave } from '@/components/effects/particle-wave';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { useT } from '@/i18n/use-locale';

export function CtaFinal() {
  const t = useT().home.cta;
  return (
    <section id='contacto' className='relative scroll-mt-32 px-4 py-24 md:py-32'>
      <Container size='wide'>
        <Reveal>
          <div className='tone-keep border-gradient relative overflow-hidden rounded-[2.5rem] bg-[radial-gradient(ellipse_80%_90%_at_50%_120%,#1f6fe5_0%,#0c1d40_45%,#02050c_80%)] px-6 py-24 text-center md:py-32'>
            <ParticleWave className='opacity-60' />
            <div aria-hidden className='bg-grid-navy absolute inset-0' />
            <div className='relative'>
              <h2 className='mx-auto max-w-3xl font-display text-4xl font-light tracking-tight text-white sm:text-5xl md:text-6xl'>
                <Kinetic>{t.titleA}</Kinetic>{' '}
                <Kinetic wordClassName='text-gradient-logo'>{t.highlight}</Kinetic>
                <Kinetic>{t.titleB}</Kinetic>
              </h2>
              <p className='mx-auto mt-6 max-w-lg text-lg font-light text-[#b9c6e4]'>
                {t.description}
              </p>
              <div className='mt-10 flex flex-wrap justify-center gap-4'>
                <Magnetic>
                  <Button href='/contacto' size='lg' className='font-mono group tracking-[0.14em] uppercase'>
                    {t.primary}
                    <ArrowUpRight
                      className='size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      aria-hidden
                    />
                  </Button>
                </Magnetic>
                <Button
                  href='/nosotros'
                  variant='outline'
                  size='lg'
                  className='border-[#9cc8ff]/25 hover:border-[#9cc8ff]/60'
                >
                  {t.secondary}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
