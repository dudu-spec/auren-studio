import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { waLink } from "@/lib/site";
import { ArrowRight, ArrowUpRight, WhatsApp } from "@/components/Icons";

type Accent = "emerald" | "amber" | "indigo" | "copper";

/**
 * Ano fixo: `new Date()` em componente de servidor dispara o erro de
 * "unstable value while prerendering" no Next 16. Atualize quando virar o ano.
 */
const COPYRIGHT_YEAR = 2026;

export type ProjectNavItem = { label: string; href: string };

/**
 * Casca compartilhada das páginas de projeto do portfólio.
 * Não renderiza <html>/<body> — o layout raiz já faz isso.
 * Também não usa o chrome do estúdio: cada projeto tem sua própria
 * navegação, rodapé e cor de destaque (data-accent).
 */
export function ProjectShell({
  name,
  sector,
  accent,
  nav,
  cta,
  children,
}: {
  name: string;
  sector: string;
  accent: Accent;
  nav: ProjectNavItem[];
  cta: { label: string; message: string };
  children: ReactNode;
}) {
  return (
    <div className="project flex min-h-full flex-1 flex-col" data-accent={accent}>
      <a
        href="#projeto"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-cream focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/85 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2"
              aria-label="AUREN — voltar ao estúdio"
            >
              <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden>
                <path
                  d="M20 4 35 34H28.4L20 17.4 11.6 34H5L20 4Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-gold transition-colors group-hover:text-gold-soft"
                />
                <path d="M14.4 27.2h11.2" stroke="currentColor" strokeWidth="1.4" className="text-gold" />
              </svg>
              <span className="font-display text-sm tracking-[0.32em] text-cream">AUREN</span>
            </Link>

            <span className="h-4 w-px shrink-0 bg-line" aria-hidden />

            <div className="flex min-w-0 items-baseline gap-2">
              <span className="truncate font-display text-lg font-light text-cream">{name}</span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-muted-2 md:inline">
                {sector}
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Seções do projeto">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-cream"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/portfolio"
              className="hidden items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-muted-2 transition-colors hover:text-cream sm:flex"
            >
              Portfólio
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={waLink(cta.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] sm:px-5 sm:text-[11px]"
            >
              <WhatsApp className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{cta.label}</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main id="projeto" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <footer className="border-t border-line/60 bg-ink-soft">
        <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div>
            <p className="font-display text-2xl font-light text-cream">{name}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              {sector} · projeto conceitual criado pela AUREN para demonstrar
              direção de arte, conteúdo e front-end.
            </p>
            <p className="mt-5 text-[10px] uppercase tracking-[0.22em] text-muted-2">
              Conteúdo fictício para fins de portfólio
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted-2">Navegar</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-muted transition-colors hover:text-cream">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted-2">AUREN Studio</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href={"/portfolio" as Route}
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  Ver todos os projetos
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-sm text-muted transition-colors hover:text-cream">
                  Falar sobre um projeto assim
                </Link>
              </li>
              <li>
                <a
                  href={waLink(cta.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-cream"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line/60">
          <div className="shell flex flex-col gap-2 py-5 pb-24 text-[10px] uppercase tracking-[0.2em] text-muted-2 sm:flex-row sm:items-center sm:justify-between sm:pb-5">
            <span>© {COPYRIGHT_YEAR} AUREN Studio</span>
            <span>Feito sob medida · sem template</span>
          </div>
        </div>
      </footer>

      {/* CTA fixo no mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line/70 bg-ink/95 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl sm:hidden">
        <a
          href={waLink(cta.message)}
          target="_blank"
          rel="noopener noreferrer"
          className="p-btn flex w-full items-center justify-center gap-2 rounded-full py-3 text-[11px] font-semibold uppercase tracking-[0.16em]"
        >
          <WhatsApp className="h-4 w-4" />
          {cta.label}
        </a>
      </div>
    </div>
  );
}
