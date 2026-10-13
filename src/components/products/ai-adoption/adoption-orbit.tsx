import { BookOpen, Bot, GraduationCap } from "lucide-react";

const nodes = [
  { label: "E-learning", icon: BookOpen, className: "top-[4%] left-1/2 -translate-x-1/2" },
  { label: "Agent Gallery", icon: Bot, className: "bottom-[8%] left-0" },
  { label: "AI Mentor", icon: GraduationCap, className: "right-0 bottom-[8%]" },
] as const;

export function AdoptionOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <div
        className="pointer-events-none absolute inset-[12%] rounded-full bg-[#fde7ef] blur-2xl"
        aria-hidden
      />
      <svg className="absolute inset-[8%] size-[84%]" viewBox="0 0 100 100" aria-hidden>
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="#f3c6d6"
          strokeDasharray="3 3"
          strokeWidth="0.6"
        />
        <circle cx="50" cy="50" r="28" fill="none" stroke="#f8d5e0" strokeWidth="0.5" />
        <line x1="50" y1="50" x2="50" y2="8" stroke="#f3c6d6" strokeWidth="0.6" />
        <line x1="50" y1="50" x2="16" y2="74" stroke="#f3c6d6" strokeWidth="0.6" />
        <line x1="50" y1="50" x2="84" y2="74" stroke="#f3c6d6" strokeWidth="0.6" />
      </svg>
      <div className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#f3c6d6] bg-white shadow-sm">
        <span className="size-3 rounded-full bg-[#be185d]" />
      </div>
      {nodes.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.label}
            className={`absolute flex items-center gap-2 rounded-full border border-[#f3c6d6] bg-white px-3 py-2 shadow-sm ${node.className}`}
          >
            <span className="grid size-7 place-items-center rounded-full bg-[#fff1f5] text-[#be185d]">
              <Icon className="size-3.5" aria-hidden />
            </span>
            <span className="font-mono text-[11px] font-bold tracking-wide text-[#0a0f1d] uppercase">
              {node.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
