'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

export const VISOR = { src: '/products/visor-radiologico.jpg', w: 1024, h: 587 };
export const CLINICIAN = { src: '/products/vision-clinician.png', w: 1024, h: 1024 };
export const SMEAR = { src: '/products/frotis-anemia.webp', w: 896, h: 1128 };
export const CT = { src: '/products/tac-nodulo-seguimiento.webp', w: 822, h: 506 };

export type Img = typeof VISOR;

/**
 * Muestra la región [x0,x1]×[y0,y1] (px de la imagen original) cubriendo el
 * contenedor sin deformarla (como object-fit: cover, centrado en la región).
 * Permite reutilizar una misma foto en varios encuadres.
 */
export function Crop({
  img,
  x0,
  y0,
  x1,
  y1,
  className,
  label,
}: {
  img: Img;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setBox({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cw = x1 - x0;
  const ch = y1 - y0;
  let style: React.CSSProperties = {
    backgroundImage: `url(${img.src})`,
    opacity: box ? 1 : 0,
  };

  if (box && box.w > 0 && box.h > 0) {
    const scale = Math.max(box.w / cw, box.h / ch);
    const offX = x0 * scale - (box.w - cw * scale) / 2;
    const offY = y0 * scale - (box.h - ch * scale) / 2;
    // no salir de la imagen
    const maxX = img.w * scale - box.w;
    const maxY = img.h * scale - box.h;
    style = {
      ...style,
      backgroundSize: `${img.w * scale}px ${img.h * scale}px`,
      backgroundPosition: `${-Math.min(Math.max(offX, 0), maxX)}px ${-Math.min(Math.max(offY, 0), maxY)}px`,
    };
  }

  return (
    <div
      ref={ref}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn('bg-no-repeat transition-opacity duration-300', className)}
      style={style}
    />
  );
}

/** Paneles Grad-CAM (recortados sin datos del paciente). */
export const GRADCAM_ORIGINAL = { src: '/products/gradcam-original.jpg', w: 420, h: 392 };
export const GRADCAM_HEATMAP = { src: '/products/gradcam-heatmap.jpg', w: 432, h: 412 };
export const GRADCAM_OVERLAY = { src: '/products/gradcam-overlay.jpg', w: 420, h: 392 };
