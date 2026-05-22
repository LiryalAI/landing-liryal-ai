"use client";

import dynamic from "next/dynamic";

import { cn } from "@/lib/utils";

const Spline = dynamic(
  () => import("@splinetool/react-spline").then((mod) => mod.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex size-full items-center justify-center bg-surface-dark/50">
        <div className="size-10 animate-pulse rounded-full bg-brand/30" />
      </div>
    ),
  },
);

type SplineSceneProps = {
  scene: string;
  className?: string;
};

export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <div className={cn("relative size-full min-h-[320px]", className)}>
      <Spline scene={scene} className="size-full" />
    </div>
  );
}
