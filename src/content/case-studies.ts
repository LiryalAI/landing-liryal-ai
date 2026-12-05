export type CaseStudy = {
  id: string;
  industry: string;
  title: string;
  result: string;
  metric: string;
  href: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "health-ai",
    industry: "Radiología",
    title: "Detección de tuberculosis",
    result: "Modelo validado clínicamente con médicos especialistas.",
    metric: "Tuberculosis",
    href: "/productos/reconocimiento-tuberculosis",
  },
  {
    id: "lung-cancer",
    industry: "Radiología",
    title: "Detección de cáncer de pulmón",
    result: "Señala nódulos sospechosos y prioriza los casos urgentes.",
    metric: "Cáncer de pulmón",
    href: "/productos/deteccion-cancer-pulmon",
  },
  {
    id: "anemia",
    industry: "Hematología",
    title: "Detección de anemia",
    result: "Análisis hematológico asistido por IA en tiempo real.",
    metric: "Anemia",
    href: "/productos/reconocimiento-anemia",
  },
];
