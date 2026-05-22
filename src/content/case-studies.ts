export type CaseStudy = {
  id: string;
  client: string;
  industry: string;
  title: string;
  result: string;
  metric: string;
  href: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "fintech-platform",
    client: "NovaPay",
    industry: "Fintech",
    title: "Plataforma de pagos B2B",
    result: "Reducción del 40% en tiempo de onboarding de comercios.",
    metric: "-40% tiempo onboarding",
    href: "/contacto",
  },
  {
    id: "health-ai",
    client: "MediScan",
    industry: "Salud",
    title: "Motor de diagnóstico asistido",
    result: "Modelo en producción con 94% de precisión en validación clínica.",
    metric: "94% precisión",
    href: "/productos/reconocimiento-tuberculosis",
  },
  {
    id: "retail-automation",
    client: "RetailPro",
    industry: "Retail",
    title: "Automatización de inventario",
    result: "Ahorro de 120 horas mensuales en operaciones manuales.",
    metric: "120h/mes ahorradas",
    href: "/servicios/ia-y-automatizacion",
  },
];
