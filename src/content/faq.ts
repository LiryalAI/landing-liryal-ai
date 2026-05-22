export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "timeline",
    question: "¿Cuánto tarda un proyecto típico?",
    answer:
      "Un MVP funcional suele estar listo en 3–6 semanas según alcance. Proyectos enterprise pueden extenderse con entregas por fases.",
  },
  {
    id: "stack",
    question: "¿Con qué tecnologías trabajan?",
    answer:
      "Next.js, React, Node.js, Python, bases de datos SQL/NoSQL, cloud (AWS, GCP, Azure) y pipelines de IA (OpenAI, Anthropic, modelos open-source).",
  },
  {
    id: "team",
    question: "¿Trabajan con equipos internos o reemplazan al equipo?",
    answer:
      "Nos integramos con tu equipo: podemos liderar el desarrollo, reforzar capacidades o actuar como squad dedicado según la etapa del proyecto.",
  },
  {
    id: "pricing",
    question: "¿Cómo estructuran los precios?",
    answer:
      "Ofrecemos proyectos a precio fijo, time & material y squads mensuales. Definimos el modelo en el diagnóstico inicial según claridad del alcance.",
  },
  {
    id: "support",
    question: "¿Ofrecen soporte post-lanzamiento?",
    answer:
      "Sí. Incluimos planes de mantenimiento, monitoreo y evolución del producto para que el software siga aportando valor después del go-live.",
  },
];
