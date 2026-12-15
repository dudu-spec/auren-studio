"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { SITE, waLink } from "@/lib/site";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { Close, Menu, WhatsApp } from "./Icons";

const LINKS = [
  { href: "/", key: "home" },
  { href: "/servicos", key: "services" },
  { href: "/portfolio", key: "work" },
  { href: "/sobre", key: "about" },
  { href: "/contato", key: "contact" },
] as const;

export function Navbar() {
  const { dict } = useLang();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const dialog = dialogRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Ao fechar, devolve o foco para o botão que abriu o menu.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      return;
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      menuBtnRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-line/70 bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-20 items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-9 lg:flex">
            {LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href as Route}
                  className={`relative text-[11px] font-medium uppercase tracking-[0.24em] transition-colors ${
                    active ? "text-gold" : "text-muted hover:text-cream"
                  }`}
                >
                  {dict.nav[link.key]}
                  <span
                    className={`absolute -bottom-2 left-0 h-px w-full bg-gold transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <LanguageToggle />
            <a
              href={waLink(dict.common.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              <WhatsApp className="h-4 w-4" />
              {dict.nav.contact}
            </a>
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label={dict.common.menu}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center border border-line text-cream transition-colors hover:border-gold hover:text-gold lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal={open || undefined}
        aria-label={dict.common.menu}
        className={`fixed inset-0 z-[80] flex flex-col bg-ink transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="pointer-events-none absolute -top-32 right-[-20%] h-[380px] w-[380px] rounded-full gold-glow" />
        <div className="shell relative flex h-20 shrink-0 items-center justify-between">
          <Logo />
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label={dict.common.close}
            className="grid h-11 w-11 place-items-center border border-line text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <Close className="h-5 w-5" />
          </button>
        </div>

        <div className="shell flex flex-1 flex-col justify-between overflow-y-auto py-8">
          <nav className="flex flex-col">
            {LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href as Route}
                onClick={() => setOpen(false)}
                className="group flex items-baseline justify-between border-b border-line/60 py-4"
              >
                <span className="font-display text-3xl font-light text-cream transition-colors group-hover:text-gold">
                  {dict.nav[link.key]}
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-2">
                  0{i + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-10 space-y-6">
            <LanguageToggle />
            <a
              href={waLink(dict.common.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex w-full items-center justify-center gap-2 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink"
            >
              <WhatsApp className="h-4 w-4" />
              {dict.common.talkToUs}
            </a>
            <div className="space-y-2 text-sm text-muted">
              <p>{SITE.email}</p>
              <p>{SITE.whatsappDisplay}</p>
              <p className="text-muted-2">{SITE.location.pt}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
