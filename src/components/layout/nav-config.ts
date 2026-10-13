import { PRODUCTS } from "@/content/products";
import { SERVICE_NAV } from "@/content/services";

export const NAV = {
  services: {
    label: "Servicios",
    items: SERVICE_NAV.map((s) => ({
      href: s.href,
      title: s.shortTitle,
      desc: s.description,
    })),
  },
  products: {
    label: "Productos",
    items: PRODUCTS.map((p) => ({
      href: p.href,
      title: p.title.replace(" con IA", "").replace("Reconocimiento de ", "Detección de "),
      desc: p.description,
      badge: p.badge ?? "SaaS",
    })),
  },
  about: { href: "/nosotros", label: "Nosotros" },
  blog: { href: "/blog", label: "Blog" },
  contact: { href: "/contacto", label: "Hablemos" },
} as const;
