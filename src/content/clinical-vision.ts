export const TB_PAGE = {
  href: "/productos/reconocimiento-tuberculosis",
  adoptionHref: "/productos/ai-adoption-platform",
} as const;

export const TB_METRICS = [
  { value: "500k+", label: "Estudios analizados", tone: "ink" },
  { value: "98.4%", label: "Sensibilidad torácica", tone: "rose" },
  { value: "< 30s", label: "Tiempo de inferencia", tone: "ink" },
  { value: "DICOM 3.0", label: "Integración PACS / RIS", tone: "green" },
] as const;

export const TB_STUDY = [
  { label: "Estudio", value: "PX-9428-LATAM" },
  { label: "Modalidad", value: "CR / Tórax PA" },
  { label: "Matriz", value: "2048 x 2048 (16-bit)" },
] as const;

export const TB_FINDINGS = [
  {
    title: "Cavitación lóbulo superior derecho",
    score: "98.4%",
    tone: "critical",
    lines: [
      "Lesión radiolúcida compatible con cavitación apical (24x18 mm).",
      "Alta sospecha de patología activa infecciosa.",
    ],
  },
  {
    title: "Infiltrado retículo-nodular basal",
    score: "89.1%",
    tone: "warning",
    lines: [
      "Opacidades intersticiales bilaterales de predominio periférico.",
      "Recomendada correlación clínica habitual.",
    ],
  },
  {
    title: "Silueta cardíaca y senos frénicos",
    score: "Conforme",
    tone: "ok",
    lines: [
      "Índice cardiotorácico normal (0.46). Senos costofrénicos libres.",
      "Sin derrame pleural evidente.",
    ],
  },
] as const;

export const TB_CAPABILITIES = [
  {
    tag: "Radiología torácica",
    title: "Liryal Chest Suite (Neumología y RXtb)",
    description:
      "Triaje de tuberculosis activa, consolidaciones neumónicas, nódulos y neumotórax en radiografías convencionales y portátiles.",
    metricLabel: "Sensibilidad clínica certificada",
    metric: "98.4%",
    wide: true,
    tone: "rose",
  },
  {
    tag: "Oncología pulmonar",
    title: "Micro-nódulos pulmonares",
    description:
      "Segmentación volumétrica y seguimiento en TAC/RX en etapas asintomáticas.",
    metricLabel: "Detección > 4 mm",
    metric: "96.8%",
    wide: false,
    tone: "rose",
  },
  {
    tag: "Microscopía digital",
    title: "Liryal Scope (Hematología)",
    description:
      "Recuento celular automatizado para anemia y frotis sanguíneo en tiempo real.",
    metricLabel: "Concordancia frotis",
    metric: "97.5%",
    wide: false,
    tone: "rose",
  },
  {
    tag: "Adopción organizacional",
    title: "AI Adoption Platform y Superpowers",
    description:
      "Ecosistema de aprendizaje acelerado: rutas por rol, mentoría continua y 16 agentes autónomos preentrenados listos para desplegar en tu hospital.",
    metricLabel: "Plataforma integrada",
    metric: "Abrir ecosistema unificado",
    href: TB_PAGE.adoptionHref,
    wide: true,
    tone: "sky",
  },
] as const;

export const TB_FLOW = [
  {
    step: "01 / Adquisición",
    title: "Envío DICOM",
    description: "El equipo de rayos X envía el estudio vía DICOM C-STORE.",
  },
  {
    step: "02 / Inferencia",
    title: "Inferencia < 30s",
    description: "Modelos segmentan opacidades y calculan biomarcadores.",
  },
  {
    step: "03 / Triaje",
    title: "Priorización PACS",
    description: "Casos críticos se ordenan al inicio de la lista de trabajo.",
  },
  {
    step: "04 / Firma",
    title: "Validación médica",
    description: "El especialista firma digitalmente para el expediente clínico.",
  },
] as const;
