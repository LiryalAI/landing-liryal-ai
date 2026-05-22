import {
  Bot,
  Cloud,
  Code2,
  Layers,
  type LucideIcon,
} from "lucide-react";

export type ServiceItem = {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  featured?: boolean;
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "desarrollo-de-software-a-medida",
    href: "/servicios/desarrollo-de-software-a-medida",
    title: "Desarrollo de software a medida",
    shortTitle: "Desarrollo a medida",
    description:
      "Productos, plataformas y MVPs construidos con arquitectura escalable y entregas iterativas.",
    icon: Code2,
    featured: true,
  },
  {
    slug: "ia-y-automatizacion",
    href: "/servicios/ia-y-automatizacion",
    title: "IA y Automatización",
    shortTitle: "IA y Automatización",
    description:
      "Agentes, modelos y flujos automatizados en producción, no en demos.",
    icon: Bot,
    featured: true,
  },
  {
    slug: "cloud-devops",
    href: "/contacto",
    title: "Cloud & DevOps",
    shortTitle: "Cloud & DevOps",
    description:
      "Infraestructura, CI/CD y observabilidad para equipos que escalan.",
    icon: Cloud,
  },
  {
    slug: "consultoria-digital",
    href: "/contacto",
    title: "Consultoría digital",
    shortTitle: "Consultoría",
    description:
      "Diagnóstico, roadmap tecnológico y acompañamiento de transformación.",
    icon: Layers,
  },
];

export const SERVICE_NAV = SERVICES.filter((s) => s.featured);
