"use client";

import Link from "next/link";
import type { Route } from "next";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { SITE, waLink } from "@/lib/site";
import { Logo } from "./Logo";
import { ArrowUpRight, Instagram, LinkedIn, Mail } from "./Icons";

const NAV = [
  { href: "/servicos", key: "services" },
  { href: "/portfolio", key: "work" },
  { href: "/sobre", key: "about" },
  { href: "/contato", key: "contact" },
] as const;

export function Footer() {
  const { dict } = useLang();
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-line/60 bg-ink-soft">
      <div className="pointer-events-none absolute -bottom-48 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full gold-glow opacity-50" />

      <div className="shell relative pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {dict.footer.statement}
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center border border-line text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center border border-line text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <LinkedIn className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label={SITE.email}
                className="grid h-10 w-10 place-items-center border border-line text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.32em] text-muted-2">
              {dict.footer.navTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href as Route}
                    className="inline-block py-1 text-sm text-muted transition-colors hover:text-gold"
                  >
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.32em] text-muted-2">
              {dict.footer.servicesTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {dict.servicesPage.services.map((service) => (
                <li key={service.title}>
                  <Link
                    href={"/servicos" as Route}
                    className="inline-block py-1 text-sm text-muted transition-colors hover:text-gold"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.32em] text-muted-2">
              {dict.footer.contactTitle}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={waLink(dict.common.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-1 text-muted transition-colors hover:text-gold"
                >
                  {SITE.whatsappDisplay}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-block py-1 text-muted transition-colors hover:text-gold"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="text-muted-2">{SITE.location.pt}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 select-none">
          <div className="font-display text-[17vw] leading-[0.82] tracking-[0.1em] text-transparent [-webkit-text-stroke:1px_rgba(200,169,106,0.16)]">
            {SITE.name}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line/60 pt-6 text-[11px] uppercase tracking-[0.18em] text-muted-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.fullName}. {dict.footer.rights}
          </p>
          <p>{dict.footer.made}</p>
        </div>
      </div>
    </footer>
  );
}
