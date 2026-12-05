'use client';

import Image from 'next/image';
import { ArrowUpRight, Cpu, ScanLine, Stethoscope } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

import { Kinetic } from '@/components/animations/kinetic';
import { Reveal } from '@/components/animations/reveal';
import { Stagger, StaggerItem } from '@/components/animations/stagger';
import { DisplayHeading } from '@/components/typography/display-heading';
import { CtaPill } from '@/components/ui/cta-pill';
import { useLocale } from '@/i18n/use-locale';
import { whatsappHref } from '@/lib/whatsapp';

import { ProductBlock, ProductFrame, ProductIntro, SectionKicker } from '../shared/product-frame';

const EMPH = [0.2, 0, 0, 1] as const;
const GLIDE = [0.45, 0, 0.15, 1] as const;

const COPY = {
  es: {
    kicker: 'Oncología torácica · IA',
    title: 'Detección temprana de cáncer de pulmón',
    lead: 'Modelos de visión computacional que señalan nódulos sospechosos en radiografías de tórax y priorizan los casos que necesitan revisión, incluso en equipos de cómputo modestos.',
    cta: 'Solicitar demo',
    paper: 'Ver la investigación',
    nodule: 'Nódulo sospechoso',
    priority: 'Prioridad alta',
    xray: 'Radiografía de tórax con un hallazgo marcado por la IA',
    howKicker: 'Cómo funciona',
    howTitle: 'De la imagen a la decisión clínica',
    howDesc: 'Un flujo pensado para integrarse en la rutina del servicio de imagen.',
    steps: [
      { title: 'Captura', text: 'La radiografía de tórax llega desde el equipo o el PACS del centro.' },
      { title: 'Análisis con IA', text: 'Modelos ligeros, entrenados por destilación de conocimiento, localizan regiones sospechosas en segundos.' },
      { title: 'Priorización', text: 'El caso se marca y se ordena en la lista de trabajo para que el especialista lo revise primero.' },
    ],
    ctKicker: 'Seguimiento en tomografía',
    ctTitle: 'Compara el mismo nódulo entre estudios',
    ctDesc: 'La IA localiza el nódulo en la TAC y lo sigue entre estudios del mismo paciente, en cortes axial, frontal y sagital, para ver si cambia de tamaño.',
    ctAlt: 'Visor de tomografía de tórax comparando dos estudios con el nódulo pulmonar marcado por la IA',
    ctPoints: ['Localización automática del nódulo', 'Comparación lado a lado entre estudios', 'Vistas axial, frontal y sagital'],
    teamKicker: 'Para el equipo clínico',
    teamTitle: 'La IA señala; el especialista decide',
    teamPoints: [
      'Mapas de atención que muestran por qué la IA marcó una región.',
      'Puntuación de sospecha para ordenar la lista de trabajo.',
      'Funciona en hardware modesto, pensado para centros con pocos recursos.',
    ],
    doctor: 'Especialista explicando un modelo anatómico de pulmón',
    model: 'Modelo anatómico de pulmones y corazón',
    evidenceKicker: 'Evidencia',
    evidenceTitle: 'Respaldado por investigación publicada',
    evidenceVenue: 'International Conference on Information Management and Big Data · 2026',
    disclaimer: 'Herramienta de apoyo a la decisión clínica. No sustituye el diagnóstico de un profesional de la salud.',
    whatsapp: 'Hola, quiero una demo de Detección de cáncer de pulmón.',
  },
  en: {
    kicker: 'Thoracic oncology · AI',
    title: 'Early lung cancer detection',
    lead: 'Computer vision models that flag suspicious nodules on chest X-rays and prioritize the cases that need review, even on modest hardware.',
    cta: 'Request a demo',
    paper: 'See the research',
    nodule: 'Suspicious nodule',
    priority: 'High priority',
    xray: 'Chest X-ray with an AI-flagged finding',
    howKicker: 'How it works',
    howTitle: 'From image to clinical decision',
    howDesc: 'A workflow designed to fit into the imaging department’s routine.',
    steps: [
      { title: 'Capture', text: 'The chest X-ray arrives from the scanner or the hospital PACS.' },
      { title: 'AI analysis', text: 'Lightweight models, trained through knowledge distillation, locate suspicious regions in seconds.' },
      { title: 'Prioritization', text: 'The case is flagged and moved up the worklist so the specialist reviews it first.' },
    ],
    ctKicker: 'CT follow-up',
    ctTitle: 'Compare the same nodule across studies',
    ctDesc: 'The AI locates the nodule on CT and tracks it across studies of the same patient, in axial, coronal and sagittal views, to see whether it changes in size.',
    ctAlt: 'Chest CT viewer comparing two studies with the lung nodule flagged by the AI',
    ctPoints: ['Automatic nodule localization', 'Side-by-side comparison across studies', 'Axial, coronal and sagittal views'],
    teamKicker: 'For the clinical team',
    teamTitle: 'AI flags; the specialist decides',
    teamPoints: [
      'Attention maps that show why the AI flagged a region.',
      'Suspicion score to sort the worklist.',
      'Runs on modest hardware, designed for resource-limited centers.',
    ],
    doctor: 'Specialist explaining an anatomical lung model',
    model: 'Anatomical model of the lungs and heart',
    evidenceKicker: 'Evidence',
    evidenceTitle: 'Backed by published research',
    evidenceVenue: 'International Conference on Information Management and Big Data · 2026',
    disclaimer: 'Clinical decision support tool. It does not replace a diagnosis by a health professional.',
    whatsapp: 'Hi, I would like a demo of Lung cancer detection.',
  },
} as const;

const STEP_ICONS = [ScanLine, Cpu, Stethoscope];

/** Radiografía con haz de escaneo, mira sobre el hallazgo y etiqueta del detector. */
function XrayVisual({ alt, nodule, priority }: { alt: string; nodule: string; priority: string }) {
  const reduce = useReducedMotion();
  return (
    <div className='relative mx-auto w-full max-w-[460px]'>
      <div className='tone-keep relative aspect-[1000/1239] overflow-hidden rounded-[1.75rem] border border-white/10 bg-black shadow-[0_40px_80px_-40px_rgb(28_31_94/0.6)]'>
        <Image src='/products/rx-torax.webp' alt={alt} fill priority sizes='(min-width: 1024px) 460px, 90vw' className='object-cover' />
        {!reduce && (
          <motion.span
            aria-hidden
            className='absolute inset-x-0 h-20 bg-[linear-gradient(180deg,transparent,rgb(108_196_255/0.45),transparent)]'
            initial={{ top: '-15%' }}
            animate={{ top: ['-15%', '105%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
          />
        )}
        {/* Mira sobre la región marcada */}
        <motion.div
          aria-hidden
          className='absolute top-[44%] left-[22%] size-[18%]'
          initial={reduce ? false : { opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1, ease: EMPH }}
        >
          <span className='absolute inset-0 rounded-full border-2 border-[#ff5a4a] bg-[#ff5a4a]/10' />
          {!reduce && (
            <motion.span
              className='absolute inset-0 rounded-full border-2 border-[#ff5a4a]'
              animate={{ scale: [1, 1.8], opacity: [0.8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut', delay: 1.4 }}
            />
          )}
        </motion.div>
      </div>

      {/* Etiqueta del detector */}
      <motion.div
        className='absolute top-[38%] -right-[10%] w-[52%]'
        initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.8, delay: 1.5, ease: EMPH }}
      >
        <div className='hero-chip rounded-2xl px-4 py-3.5'>
          <div className='flex items-center justify-between gap-3'>
            <span className='hero-chip-label flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase'>
              <span className='size-1.5 rounded-full bg-[#ff5a4a]' />
              {nodule}
            </span>
            <span className='hero-chip-value font-mono text-xs'>0.87</span>
          </div>
          <div className='mt-2 h-1 overflow-hidden rounded-full bg-[#9cc8ff]/20'>
            <motion.div
              className='h-full rounded-full bg-gradient-to-r from-[#ff8a7a] to-[#ff5a4a]'
              initial={reduce ? false : { width: '0%' }}
              animate={{ width: '87%' }}
              transition={{ duration: 1.2, delay: 1.9, ease: GLIDE }}
            />
          </div>
          <p className='hero-chip-value mt-2.5 text-[12px]'>{priority}</p>
        </div>
      </motion.div>
    </div>
  );
}

export function LungCancerView() {
  const t = COPY[useLocale()];

  return (
    <ProductFrame>
      {/* Hero */}
      <ProductBlock className='pt-12 md:pt-20'>
        <div className='grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]'>
          <div>
            <SectionKicker>{t.kicker}</SectionKicker>
            <DisplayHeading className='mt-6 text-[2.6rem] leading-[1.05] text-white sm:text-6xl md:text-[4.2rem]'>
              {t.title}
            </DisplayHeading>
            <Reveal delay={0.3}>
              <p className='mt-6 max-w-xl text-lg leading-relaxed text-[#9aa8c7]'>{t.lead}</p>
            </Reveal>
            <Reveal delay={0.45} className='mt-10 flex flex-wrap items-center gap-5'>
              <CtaPill href={whatsappHref(t.whatsapp)} size='lg'>
                {t.cta}
              </CtaPill>
              <a
                href='#evidencia'
                className='group inline-flex items-center gap-2 font-mono text-[13px] tracking-[0.08em] text-[#6cc4ff] uppercase'
              >
                {t.paper}
                <ArrowUpRight className='size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
              </a>
            </Reveal>
          </div>
          <XrayVisual alt={t.xray} nodule={t.nodule} priority={t.priority} />
        </div>
      </ProductBlock>

      {/* Cómo funciona */}
      <ProductBlock>
        <div className='grid items-center gap-14 lg:grid-cols-[1fr_0.9fr]'>
          <div>
            <ProductIntro kicker={t.howKicker} title={t.howTitle} description={t.howDesc} />
            <Stagger className='mt-12 flex flex-col gap-4'>
              {t.steps.map((s, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <StaggerItem key={s.title}>
                    <div className='glass flex gap-5 rounded-2xl p-6'>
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
          </div>
          <Reveal variant='card'>
            <Image
              src='/products/pulmon-modelo.webp'
              alt={t.model}
              width={1200}
              height={1186}
              sizes='(min-width: 1024px) 520px, 90vw'
              className='mx-auto h-auto w-full max-w-[520px] drop-shadow-[0_40px_60px_rgb(28_31_94/0.25)]'
            />
          </Reveal>
        </div>
      </ProductBlock>

      {/* Seguimiento en tomografía */}
      <ProductBlock>
        <ProductIntro kicker={t.ctKicker} title={t.ctTitle} description={t.ctDesc} />
        <Reveal variant='card' className='mt-12'>
          <div className='tone-keep overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#1b1f27] shadow-[0_40px_80px_-40px_rgb(28_31_94/0.6)]'>
            <Image
              src='/products/tac-nodulo-seguimiento.webp'
              alt={t.ctAlt}
              width={822}
              height={506}
              sizes='(min-width: 1280px) 1100px, 92vw'
              className='h-auto w-full'
            />
          </div>
        </Reveal>
        <Stagger className='mt-8 grid gap-3 sm:grid-cols-3'>
          {t.ctPoints.map((p) => (
            <StaggerItem key={p}>
              <p className='glass flex h-full items-center gap-3 rounded-2xl px-5 py-4 text-[15px] text-[#9aa8c7]'>
                <span className='size-1.5 shrink-0 rounded-full bg-[#ff5a4a]' />
                {p}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </ProductBlock>

      {/* Equipo clínico */}
      <ProductBlock>
        <div className='grid items-center gap-14 lg:grid-cols-2'>
          <Reveal variant='card' className='order-last lg:order-first'>
            <div className='overflow-hidden rounded-[1.75rem] border border-white/10'>
              <Image
                src='/products/modelo-pulmon-medico.webp'
                alt={t.doctor}
                width={1024}
                height={682}
                sizes='(min-width: 1024px) 560px, 90vw'
                className='h-auto w-full'
              />
            </div>
          </Reveal>
          <div>
            <SectionKicker>{t.teamKicker}</SectionKicker>
            <h2 className='mt-4 font-display text-3xl font-light tracking-tight text-balance text-white sm:text-5xl'>
              <Kinetic>{t.teamTitle}</Kinetic>
            </h2>
            <Stagger className='mt-8 flex flex-col gap-4'>
              {t.teamPoints.map((p) => (
                <StaggerItem key={p}>
                  <p className='flex gap-3 border-b border-white/10 pb-4 text-[15px] leading-relaxed text-[#9aa8c7]'>
                    <span className='mt-2 size-1.5 shrink-0 rounded-full bg-[#ff5a4a]' />
                    {p}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </ProductBlock>

      {/* Evidencia */}
      <ProductBlock id='evidencia'>
        <ProductIntro kicker={t.evidenceKicker} title={t.evidenceTitle} description={t.evidenceVenue} />
        <Reveal className='mt-10'>
          <a
            href='https://orcid.org/0009-0008-1414-9398'
            target='_blank'
            rel='noopener noreferrer'
            className='glass group flex flex-col gap-4 rounded-2xl p-7 sm:flex-row sm:items-center sm:justify-between'
          >
            <p className='max-w-3xl font-display text-xl font-light text-white sm:text-2xl'>
              Improving Lightweight Models for Lung Cancer Detection via Two-Stage Knowledge Distillation
            </p>
            <ArrowUpRight className='size-6 shrink-0 text-[#6cc4ff] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1' />
          </a>
        </Reveal>
        <p className='mt-8 font-mono text-[11px] tracking-[0.08em] text-[#8794b3] uppercase'>{t.disclaimer}</p>
      </ProductBlock>
    </ProductFrame>
  );
}
