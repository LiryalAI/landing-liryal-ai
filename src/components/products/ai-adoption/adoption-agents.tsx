"use client";

import { useMemo, useState } from "react";

import {
  ADOPTION_AGENTS,
  AGENT_FILTERS,
  type AgentFilterId,
} from "@/content/ai-adoption";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

import { ProductBlock, ProductIntro } from "../shared/product-frame";

export function AdoptionAgents() {
  const [filter, setFilter] = useState<AgentFilterId>("all");

  const counts = useMemo(() => {
    return AGENT_FILTERS.map((item) => ({
      ...item,
      count:
        item.id === "all"
          ? ADOPTION_AGENTS.length
          : ADOPTION_AGENTS.filter((agent) => agent.category === item.id).length,
    }));
  }, []);

  const visible = ADOPTION_AGENTS.filter(
    (agent) => filter === "all" || agent.category === filter,
  );

  return (
    <ProductBlock id="gallery">
      <ProductIntro
        kicker="Biblioteca reutilizable"
        title="Agent Gallery: 16 agentes listos"
        description="Agentes preconfigurados con entradas estructuradas y salidas verificadas para acelerar tareas frecuentes."
      />

      <div className="mt-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filtrar agentes">
        {counts.map((item) => {
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(item.id)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition",
                selected
                  ? "bg-[#0a0f1d] text-white"
                  : "border border-[#9cc8ff]/15 bg-[#070f20] text-[#9aa8c7] hover:border-[#6cc4ff]/30 hover:text-[#6cc4ff]",
              )}
            >
              {item.label} ({item.count})
            </button>
          );
        })}
      </div>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visible.map((agent) => {
          const vision = agent.category === "vision";
          return (
            <li
              key={agent.title}
              className={cn(
                "flex flex-col rounded-[24px] border bg-[#070f20] p-5 shadow-[0_20px_60px_-25px_rgb(31_111_229/0.45)]",
                vision ? "border-[#6cc4ff]/30" : "border-[#9cc8ff]/15",
              )}
            >
              <span
                className={cn(
                  "w-fit rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide uppercase",
                  vision ? "bg-[#1f6fe5]/12 text-[#6cc4ff]" : "bg-[#050b1a] text-[#9aa8c7]",
                )}
              >
                {agent.tag}
              </span>
              <h3 className="mt-3 text-[15px] font-bold text-white">{agent.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9aa8c7]">{agent.description}</p>
              <a
                href={whatsappHref(
                  `Hola, quiero una demostración del agente ${agent.title} de AI Adoption Platform.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-4 text-sm font-bold",
                  vision ? "text-[#6cc4ff]" : "text-white",
                )}
              >
                Ejecutar agente →
              </a>
            </li>
          );
        })}
      </ul>
    </ProductBlock>
  );
}
