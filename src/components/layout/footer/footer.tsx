"use client";

import Link from "next/link";

import { useNav } from "@/components/layout/nav-config";
import { useT } from "@/i18n/use-locale";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { COMPANY } from "@/content/company";

export function Footer() {
  const NAV = useNav();
  const t = useT();
  return (
    <footer className="tone-keep relative overflow-hidden border-t border-[#9cc8ff]/10 bg-[#02050c] text-ink-on-dark">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-[#1f6fe5]/15 blur-[120px]" />
      <Container className="relative py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo className="mb-4" />
            <p className="max-w-sm text-sm text-ink-on-dark/65 leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs font-medium tracking-widest uppercase text-accent-aqua">
              {t.footer.services}
            </h3>
            <ul className="flex flex-col gap-2">
              {NAV.services.items.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-ink-on-dark/75 transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs font-medium tracking-widest uppercase text-accent-aqua">
              {t.footer.products}
            </h3>
            <ul className="flex flex-col gap-2">
              {NAV.products.items.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="text-sm text-ink-on-dark/75 transition-colors hover:text-white"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs font-medium tracking-widest uppercase text-accent-aqua">
              {t.footer.company}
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
                  {t.footer.contact}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-on-dark/50">
            © {COMPANY.copyrightYear} {COMPANY.name}. {t.footer.rights}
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
