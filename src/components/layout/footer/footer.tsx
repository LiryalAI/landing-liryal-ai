import Link from "next/link";

import { NAV } from "@/components/layout/nav-config";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { COMPANY } from "@/content/company";
import { PRODUCTS } from "@/content/products";
import { SERVICE_NAV } from "@/content/services";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface-dark text-ink-on-dark">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo className="mb-4" />
            <p className="max-w-sm text-sm text-ink-on-dark/65 leading-relaxed">
              {COMPANY.tagline}. Desarrollo a medida, IA en producción y productos
              digitales que impulsan tu negocio.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs font-medium tracking-widest uppercase text-accent-aqua">
              Servicios
            </h3>
            <ul className="flex flex-col gap-2">
              {SERVICE_NAV.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-ink-on-dark/75 transition-colors hover:text-white"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs font-medium tracking-widest uppercase text-accent-aqua">
              Productos
            </h3>
            <ul className="flex flex-col gap-2">
              {PRODUCTS.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="text-sm text-ink-on-dark/75 transition-colors hover:text-white"
                  >
                    {p.title.replace(" con IA", "")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs font-medium tracking-widest uppercase text-accent-aqua">
              Empresa
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href={NAV.about.href}
                  className="text-sm text-ink-on-dark/75 transition-colors hover:text-white"
                >
                  {NAV.about.label}
                </Link>
              </li>
              <li>
                <Link
                  href={NAV.blog.href}
                  className="text-sm text-ink-on-dark/75 transition-colors hover:text-white"
                >
                  {NAV.blog.label}
                </Link>
              </li>
              <li>
                <Link
                  href={NAV.contact.href}
                  className="text-sm text-ink-on-dark/75 transition-colors hover:text-white"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-on-dark/50">
            © {COMPANY.copyrightYear} {COMPANY.name}. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <a
              href={COMPANY.social.linkedin}
              className="text-sm text-ink-on-dark/60 hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href={COMPANY.social.github}
              className="text-sm text-ink-on-dark/60 hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
