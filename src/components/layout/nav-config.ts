import { useT } from "@/i18n/use-locale";
import { PRODUCTS } from "@/content/products";

export const NAV = {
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

/** Navegación traducida al idioma activo (mismas rutas que NAV). */
export function useNav() {
  const t = useT().nav;
  return {
    products: {
      label: t.products,
      items: NAV.products.items.map((item, i) => {
        const slug = PRODUCTS[i].slug;
        return { ...item, title: t.productItems[slug]?.title ?? item.title, desc: t.productItems[slug]?.desc ?? item.desc };
      }),
    },
    about: { href: NAV.about.href, label: t.about },
    blog: { href: NAV.blog.href, label: t.blog },
    contact: { href: NAV.contact.href, label: t.contact },
  };
}
