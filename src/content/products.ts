export type ProductItem = {
  slug: string;
  href: string;
  title: string;
  description: string;
  badge?: string;
};

export const PRODUCTS: ProductItem[] = [
  {
    slug: "reconocimiento-tuberculosis",
    href: "/productos/reconocimiento-tuberculosis",
    title: "Reconocimiento de Tuberculosis con IA",
    description: "Apoyo al diagnóstico médico con modelos de visión computacional.",
    badge: "SaaS",
  },
  {
    slug: "reconocimiento-anemia",
    href: "/productos/reconocimiento-anemia",
    title: "Reconocimiento de Anemia con IA",
    description: "Análisis hematológico asistido por inteligencia artificial.",
    badge: "SaaS",
  },
];
