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
                  : "border border-[#eceae6] bg-white text-[#525a6c] hover:border-[#f3c6d6] hover:text-[#be185d]",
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
                "flex flex-col rounded-[24px] border bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.03)]",
                vision ? "border-[#f3c6d6]" : "border-[#eceae6]",
              )}
            >
              <span
                className={cn(
                  "w-fit rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide uppercase",
                  vision ? "bg-[#fff1f5] text-[#be185d]" : "bg-[#f4f3f1] text-[#525a6c]",
                )}
              >
                {agent.tag}
              </span>
              <h3 className="mt-3 text-[15px] font-bold text-[#0a0f1d]">{agent.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525a6c]">{agent.description}</p>
              <a
                href={whatsappHref(
                  `Hola, quiero una demostración del agente ${agent.title} de AI Adoption Platform.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-4 text-sm font-bold",
                  vision ? "text-[#be185d]" : "text-[#0a0f1d]",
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
