'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

type Dot = { u: number; v: number; size: number; seed: number };

/**
 * Onda de partículas tipo "polvo" que fluye en diagonal (inspirado en el hero
 * de RapidAI) en el azul de Liryal. Reacciona al mouse.
 */
export function ParticleWave({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    let frame = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(5200, Math.round((w * h) / 200));
      dots = Array.from({ length: count }, () => ({
        u: Math.random(),
        // concentra puntos cerca del centro de cada banda
        v: (Math.random() + Math.random() + Math.random()) / 3 - 0.5,
        size: Math.random() < 0.14 ? 1.8 : 1.1,
        seed: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (t: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible) return;
      const time = reduced ? 0 : t * 0.00018;

      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const band = i % 2; // dos bandas de onda
        const x = d.u * (w + 200) - 100;
        const nx = x / w;
        const base =
          band === 0
            ? h * (0.95 - nx * 0.55) + Math.sin(nx * 4 + time * 3) * h * 0.08
            : h * (0.35 + nx * 0.25) + Math.sin(nx * 3 - time * 2.4 + 1.5) * h * 0.12;
        const thickness = (band === 0 ? 0.38 : 0.26) * h * (0.6 + 0.4 * Math.sin(nx * 5 + time * 2));
        let y = base + d.v * thickness + Math.sin(time * 6 + d.seed) * 3;
        let px = x + Math.cos(time * 4 + d.seed) * 2;

        const dx = px - mouse.x;
        const dy = y - mouse.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < 22000) {
          const f = (1 - dist2 / 22000) * 26;
          const dist = Math.sqrt(dist2) || 1;
          px += (dx / dist) * f;
          y += (dy / dist) * f;
        }

        const edge = 1 - Math.min(1, Math.abs(d.v) * 2.2);
        const alpha = (0.2 + edge * 0.8) * (band === 0 ? 1 : 0.75);
        ctx.fillStyle =
          d.size > 1.5 ? `rgba(156,210,255,${alpha})` : `rgba(59,140,255,${alpha})`;
        ctx.fillRect(px, y, d.size, d.size);
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e?.isIntersecting ?? true;
    });
    io.observe(canvas);

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 size-full', className)}
    />
  );
}
