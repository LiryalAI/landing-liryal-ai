import { TB_PAGE } from "@/content/clinical-vision";

export const ADOPTION_PAGE = {
  href: "/productos/ai-adoption-platform",
  visionHref: TB_PAGE.href,
} as const;

export const ADOPTION_PILLARS = [
  {
    index: "1",
    title: "E-learning aplicado",
    description:
      "Rutas de aprendizaje diseñadas para que cada rol entienda cómo usar IA en su día a día.",
    tone: "rose",
  },
  {
    index: "2",
    title: "AI Mentor",
    description:
      "Mentor de IA con especialistas humanos que guía la adopción en tareas clínicas y de gestión.",
    tone: "sky",
  },
  {
    index: "3",
    title: "Agent Gallery",
    description:
      "Biblioteca de 16 agentes y flujos listos para resolver casos de uso en segundos.",
    tone: "green",
  },
] as const;

export const ADOPTION_ROUTES = [
  {
    tag: "Especialización Liryal",
    title: "Visión computarizada (RXtb)",
    description:
      "Detección de patrones visuales, tórax (RXtb), tomografías e inspección en tiempo real.",
    featured: true,
  },
  {
    tag: "Fundamentos",
    title: "Fundamentos de IA",
    description:
      "Bases de IA generativa, agentes y LLMs para comprender el ecosistema actual.",
  },
  {
    tag: "Técnicas",
    title: "Diseño de prompts",
    description:
      "Técnicas de ingeniería de prompts efectivos, contextuales, seguros y reproducibles.",
  },
  {
    tag: "Análisis",
    title: "Análisis y síntesis",
    description:
      "Cómo utilizar IA para resumir y extraer información de expedientes y reportes.",
  },
  {
    tag: "Comunicación",
    title: "Redacción ejecutiva",
    description:
      "Producir informes clínicos, minutas y propuestas con máxima velocidad y rigor.",
  },
  {
    tag: "Estrategia",
    title: "Decisiones con IA (JEV)",
    description:
      "Estructurar alternativas para decisiones estratégicas bajo el protocolo System One.",
  },
  {
    tag: "Eficiencia",
    title: "Automatización",
    description:
      "Identificar y automatizar flujos repetitivos para liberar horas semanales en el equipo.",
  },
  {
    tag: "Compliance",
    title: "Uso responsable",
    description:
      "Soberanía y anonimización de datos de pacientes y expedientes sensibles.",
  },
  {
    tag: "Calidad",
    title: "Validación de outputs",
    description:
      "Protocolos de revisión médica y técnica con validación Human-in-the-Loop.",
  },
] as const;

export const ADOPTION_MENTOR = [
  {
    title: "Diagnóstico inicial",
    description: "Evaluación del nivel de madurez y uso actual de IA en cada usuario.",
  },
  {
    title: "Recomendaciones por rol",
    description: "Sugerencias personalizadas según las responsabilidades de cada área.",
  },
  {
    title: "Retos semanales",
    description: "Ejercicios concretos para aplicar IA en situaciones reales de trabajo.",
  },
  {
    title: "Revisión de prompts",
    description: "Feedback sobre la efectividad y calidad de resultados obtenidos.",
  },
  {
    title: "Flujos de IA",
    description: "Estructuración de procesos aumentados con inteligencia artificial.",
  },
  {
    title: "Check-ins de avance",
    description: "Métricas de progreso individual y consolidación por departamento.",
  },
  {
    title: "Gamificación",
    description: "Incentivos y reconocimientos para afianzar el hábito operativo.",
  },
  {
    title: "Soporte continuo",
    description: "Asistencia permanente para desbloquear dudas en tiempo real.",
  },
] as const;

export const AGENT_FILTERS = [
  { id: "all", label: "Todos los agentes" },
  { id: "vision", label: "Visión computarizada" },
  { id: "business", label: "Negocio y estrategia" },
  { id: "documents", label: "Documentos e informes" },
  { id: "operations", label: "Operaciones y TI" },
] as const;

export type AgentFilterId = (typeof AGENT_FILTERS)[number]["id"];

export const ADOPTION_AGENTS = [
  {
    category: "vision",
    tag: "Visión médica",
    title: "RXtb Chest-Scan",
    description: "Detección de cavidades y TBC en radiografías en menos de 3 segundos.",
  },
  {
    category: "vision",
    tag: "Visión industrial",
    title: "Quality Inspector",
    description: "Inspección de microfisuras y etiquetas con cámaras ópticas.",
  },
  {
    category: "vision",
    tag: "Visión documental",
    title: "OCR y Diagrams",
    description: "Extracción de tablas complejas y firmas en expedientes físicos.",
  },
  {
    category: "vision",
    tag: "Visión triaje",
    title: "Anomaly Triage",
    description: "Clasificación de prioridad clínica para ordenar colas PACS.",
  },
  {
    category: "business",
    tag: "Investigación",
    title: "Investigación ejecutiva",
    description: "Sintetiza información de múltiples fuentes en segundos.",
  },
  {
    category: "business",
    tag: "Reuniones",
    title: "Briefings de reunión",
    description: "Briefings estructurados con contexto y puntos de acción.",
  },
  {
    category: "business",
    tag: "Comercial",
    title: "Propuestas de valor",
    description: "Copiloto para redactar ofertas y propuestas comerciales.",
  },
  {
    category: "business",
    tag: "Estrategia",
    title: "Mapa de oportunidades",
    description: "Detecta casos de uso de IA prioritarios según el rol y el área.",
  },
  {
    category: "documents",
    tag: "Síntesis",
    title: "Síntesis de documentos",
    description: "Condensa expedientes en resúmenes ejecutivos clave.",
  },
  {
    category: "documents",
    tag: "Presentaciones",
    title: "Narrativa de slides",
    description: "Estructura de presentaciones para comités e inversionistas.",
  },
  {
    category: "documents",
    tag: "Conocimiento",
    title: "RAG protocolos salud",
    description: "Consulta guías clínicas y manuales con lenguaje natural.",
  },
  {
    category: "documents",
    tag: "Minutas",
    title: "Minuta clínica",
    description: "Convierte notas de reunión en una minuta con acuerdos y responsables.",
  },
  {
    category: "operations",
    tag: "Proyectos",
    title: "Control de entregables",
    description: "Seguimiento de hitos, bloqueos y próximas tareas.",
  },
  {
    category: "operations",
    tag: "Flujos TI",
    title: "Automatización ETL",
    description: "Transformación y limpieza de datos y formatos DICOM.",
  },
  {
    category: "operations",
    tag: "Soporte",
    title: "Mesa de servicio",
    description: "Clasifica solicitudes y propone la primera respuesta según el protocolo.",
  },
  {
    category: "operations",
    tag: "Operación",
    title: "Checklist de turno",
    description: "Arma la lista de pendientes operativos al inicio de cada turno.",
  },
] as const;
