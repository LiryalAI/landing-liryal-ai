'use client';

import Image from 'next/image';
import { Microscope, Cpu, Stethoscope } from 'lucide-react';

import { Reveal } from '@/components/animations/reveal';
import { Stagger, StaggerItem } from '@/components/animations/stagger';
import { DisplayHeading } from '@/components/typography/display-heading';
import { CtaPill } from '@/components/ui/cta-pill';
import { useLocale } from '@/i18n/use-locale';
import { whatsappHref } from '@/lib/whatsapp';

import { ProductBlock, ProductFrame, ProductIntro, SectionKicker } from '../shared/product-frame';

const COPY = {
  es: {
    kicker: 'Hematología · IA',
    title: 'Detección de anemia en frotis de sangre',
    lead: 'La IA analiza el frotis de sangre periférica, identifica la morfología de cada célula y entrega un recuento que ayuda a orientar el tipo de anemia.',
    cta: 'Solicitar demo',
    smear: 'Frotis de sangre periférica con células identificadas: esferocitos, eliptocitos, esquistocito, eritroblasto, reticulocito de estrés, basofilia difusa y plaqueta grande',
    cellsKicker: 'Morfología celular',
    cellsTitle: 'Reconoce cada célula del frotis',
    cellsDesc: 'Hallazgos que el modelo identifica y cuenta automáticamente.',
    cells: [
      { name: 'Esferocitos', desc: 'Glóbulos rojos pequeños y sin palidez central.' },
      { name: 'Eliptocitos', desc: 'Glóbulos rojos ovalados o alargados.' },
      { name: 'Esquistocitos', desc: 'Fragmentos de glóbulos rojos.' },
      { name: 'Eritroblastos', desc: 'Glóbulos rojos inmaduros con núcleo.' },
      { name: 'Reticulocitos de estrés', desc: 'Glóbulos rojos jóvenes liberados antes de tiempo.' },
      { name: 'Basofilia difusa y plaquetas', desc: 'Basofilia difusa y plaquetas grandes.' },
    ],
    howKicker: 'Cómo funciona',
    howTitle: 'Del microscopio al informe',
    howDesc: 'Un flujo pensado para el laboratorio clínico.',
    steps: [
      { title: 'Captura', text: 'Se digitaliza el frotis con el microscopio o una cámara.' },
      { title: 'Análisis', text: 'El modelo clasifica y cuenta las células en segundos.' },
      { title: 'Informe', text: 'El especialista revisa los hallazgos y decide.' },
    ],
    disclaimer: 'Herramienta de apoyo a la decisión clínica. No sustituye el diagnóstico de un profesional de la salud.',
    whatsapp: 'Hola, quiero una demo de Detección de anemia.',
  },
  en: {
    kicker: 'Hematology · AI',
    title: 'Anemia detection on blood smears',
    lead: 'The AI analyzes the peripheral blood smear, identifies the morphology of each cell and delivers a count that helps narrow down the type of anemia.',
    cta: 'Request a demo',
    smear: 'Peripheral blood smear with identified cells: spherocytes, elliptocytes, schistocyte, erythroblast, stress reticulocyte, diffuse basophilia and large platelet',
    cellsKicker: 'Cell morphology',
    cellsTitle: 'Recognizes every cell in the smear',
    cellsDesc: 'Findings the model identifies and counts automatically.',
    cells: [
      { name: 'Spherocytes', desc: 'Small red cells without central pallor.' },
      { name: 'Elliptocytes', desc: 'Oval or elongated red cells.' },
      { name: 'Schistocytes', desc: 'Fragmented red cells.' },
      { name: 'Erythroblasts', desc: 'Immature nucleated red cells.' },
      { name: 'Stress reticulocytes', desc: 'Young red cells released early.' },
      { name: 'Diffuse basophilia and platelets', desc: 'Diffuse basophilia and large platelets.' },
    ],
    howKicker: 'How it works',
    howTitle: 'From microscope to report',
    howDesc: 'A workflow designed for the clinical lab.',
    steps: [
      { title: 'Capture', text: 'The smear is digitized with the microscope or a camera.' },
      { title: 'Analysis', text: 'The model classifies and counts cells in seconds.' },
      { title: 'Report', text: 'The specialist reviews the findings and decides.' },
    ],
    disclaimer: 'Clinical decision support tool. It does not replace a diagnosis by a health professional.',
    whatsapp: 'Hi, I would like a demo of Anemia detection.',
  },
} as const;

const STEP_ICONS = [Microscope, Cpu, Stethoscope];

export function AnemiaView() {
  const t = COPY[useLocale()];

  return (
    <ProductFrame>
      {/* Hero */}
      <ProductBlock className='pt-12 md:pt-20'>
        <div className='grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]'>
          <div>
            <SectionKicker>{t.kicker}</SectionKicker>
            <DisplayHeading className='mt-6 text-[2.6rem] leading-[1.05] text-white sm:text-6xl md:text-[4.2rem]'>
              {t.title}
            </DisplayHeading>
            <Reveal delay={0.3}>
              <p className='mt-6 max-w-xl text-lg leading-relaxed text-[#9aa8c7]'>{t.lead}</p>
            </Reveal>
            <Reveal delay={0.45} className='mt-10'>
              <CtaPill href={whatsappHref(t.whatsapp)} size='lg'>
                {t.cta}
              </CtaPill>
            </Reveal>
          </div>
          <Reveal variant='card'>
            <div className='tone-keep mx-auto w-full max-w-[480px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-black shadow-[0_40px_80px_-40px_rgb(28_31_94/0.6)]'>
              <Image
                src='/products/frotis-anemia.webp'
                alt={t.smear}
                width={896}
                height={1128}
                priority
                sizes='(min-width: 1024px) 480px, 90vw'
                className='h-auto w-full'
              />
            </div>
          </Reveal>
        </div>
      </ProductBlock>

      {/* Morfología celular */}
      <ProductBlock>
        <ProductIntro kicker={t.cellsKicker} title={t.cellsTitle} description={t.cellsDesc} />
        <Stagger className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {t.cells.map((c) => (
            <StaggerItem key={c.name}>
              <div className='glass h-full rounded-2xl p-6'>
                <p className='flex items-center gap-2.5 font-display text-xl font-light text-white'>
                  <span className='size-2 shrink-0 rounded-full bg-[#ff5a4a]' />
                  {c.name}
                </p>
                <p className='mt-2 text-[15px] leading-relaxed text-[#9aa8c7]'>{c.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </ProductBlock>

      {/* Cómo funciona */}
      <ProductBlock>
        <ProductIntro kicker={t.howKicker} title={t.howTitle} description={t.howDesc} />
        <Stagger className='mt-10 grid gap-4 md:grid-cols-3'>
          {t.steps.map((s, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <StaggerItem key={s.title}>
                <div className='glass flex h-full gap-5 rounded-2xl p-6'>
                  <span className='flex size-11 shrink-0 items-center justify-center rounded-full bg-[#1f6fe5]/15 text-[#6cc4ff]'>
                    <Icon className='size-5' aria-hidden />
                  </span>
                  <div>
                    <p className='font-mono text-[11px] tracking-[0.14em] text-[#6cc4ff] uppercase'>
                      0{i + 1} · {s.title}
                    </p>
                    <p className='mt-2 text-[15px] leading-relaxed text-[#9aa8c7]'>{s.text}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
        <p className='mt-10 font-mono text-[11px] tracking-[0.08em] text-[#8794b3] uppercase'>{t.disclaimer}</p>
      </ProductBlock>
    </ProductFrame>
  );
}
