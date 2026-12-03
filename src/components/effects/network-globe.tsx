'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

type P3 = { x: number; y: number; z: number };

/** Puntos repartidos uniformemente sobre una esfera unitaria (espiral de Fibonacci). */
function fibonacciSphere(n: number): P3[] {
  const pts: P3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r });
  }
  return pts;
}

/** Une cada punto con sus k vecinos más cercanos (sin duplicados). */
function buildEdges(pts: P3[], k: number): [number, number][] {
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  pts.forEach((a, i) => {
    const near = pts
      .map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, k);
    near.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push(i < j ? [i, j] : [j, i]);
      }
    });
  });
  return edges;
}

/**
 * Planeta de red inspirado en el logo de Liryal: esfera azul con nodos conectados
 * que gira lentamente y se inclina siguiendo al mouse.
 */
export function NetworkGlobe({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pts = fibonacciSphere(420);
    const edges = buildEdges(pts, 3);
    const sparkle = pts.map(() => Math.random() < 0.12);
    let size = 0;
    let frame = 0;
    let visible = true;
    let rotY = 0.6;
    const tilt = { x: -0.32, tx: -0.32, y: 0, ty: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      size = canvas.offsetWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible) return;
      if (!reduced) rotY += 0.0022;
      tilt.x += (tilt.tx - tilt.x) * 0.05;
      tilt.y += (tilt.ty - tilt.y) * 0.05;

      const R = size / 2;
      const c = R;
      ctx.clearRect(0, 0, size, size);

      // esfera
      const g = ctx.createRadialGradient(c * 0.7, c * 0.62, R * 0.05, c, c, R);
      g.addColorStop(0, '#7cc6ff');
      g.addColorStop(0.35, '#2f86ff');
      g.addColorStop(0.72, '#1554b8');
      g.addColorStop(1, '#0a2a63');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(c, c, R * 0.985, 0, Math.PI * 2);
      ctx.fill();

      // proyección
      const cy = Math.cos(rotY + tilt.y);
      const sy = Math.sin(rotY + tilt.y);
      const cx = Math.cos(tilt.x);
      const sx = Math.sin(tilt.x);
      const proj = pts.map((p) => {
        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y2 = p.y * cx - z1 * sx;
        const z2 = p.y * sx + z1 * cx;
        return { x: c + x1 * R * 0.93, y: c + y2 * R * 0.93, z: z2 };
      });

      // aristas
      ctx.lineWidth = Math.max(0.6, size / 900);
      for (const [a, b] of edges) {
        const pa = proj[a];
        const pb = proj[b];
        const depth = (pa.z + pb.z) / 2; // -1 atrás … 1 delante
        const alpha = depth > 0 ? 0.25 + depth * 0.55 : 0.04 + (depth + 1) * 0.1;
        ctx.strokeStyle = `rgba(214,236,255,${alpha})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // nodos
      const pulse = (Math.sin(time * 0.003) + 1) / 2;
      proj.forEach((p, i) => {
        if (p.z < -0.15) return;
        const front = Math.max(0, p.z);
        const r = (sparkle[i] ? 2.2 : 1.3) * (size / 520) * (0.6 + front * 0.6);
        ctx.fillStyle = `rgba(255,255,255,${0.35 + front * 0.65})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        if (sparkle[i] && front > 0.3) {
          ctx.fillStyle = `rgba(160,215,255,${0.15 + pulse * 0.25})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // brillo especular y borde oscuro
      const hl = ctx.createRadialGradient(c * 0.62, c * 0.5, 0, c * 0.62, c * 0.5, R * 0.75);
      hl.addColorStop(0, 'rgba(255,255,255,0.28)');
      hl.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hl;
      ctx.beginPath();
      ctx.arc(c, c, R * 0.985, 0, Math.PI * 2);
      ctx.fill();
      const rim = ctx.createRadialGradient(c, c, R * 0.7, c, c, R);
      rim.addColorStop(0, 'rgba(2,8,30,0)');
      rim.addColorStop(1, 'rgba(2,8,30,0.45)');
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(c, c, R * 0.985, 0, Math.PI * 2);
      ctx.fill();
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const ny = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      tilt.ty = nx * 0.8;
      tilt.tx = -0.32 + ny * 0.5;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e?.isIntersecting ?? true;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    resize();
    frame = requestAnimationFrame(draw);
    if (!reduced) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={cn('block aspect-square w-full', className)} />;
}

/** Órbita blanca en forma de media luna, como en el logo. */
export function LogoOrbit({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox='0 0 100 100' className={cn('pointer-events-none', className)}>
      <defs>
        <linearGradient id='orbit-fill' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stopColor='#ffffff' stopOpacity='0' />
          <stop offset='30%' stopColor='#ffffff' stopOpacity='0.85' />
          <stop offset='75%' stopColor='#ffffff' stopOpacity='1' />
          <stop offset='100%' stopColor='#cfe6ff' stopOpacity='0.2' />
        </linearGradient>
        <mask id='orbit-mask'>
          <rect width='100' height='100' fill='black' />
          <circle cx='47' cy='51' r='49' fill='white' />
          <circle cx='53.5' cy='47' r='45.5' fill='black' />
        </mask>
      </defs>
      <rect width='100' height='100' fill='url(#orbit-fill)' mask='url(#orbit-mask)' />
    </svg>
  );
}
