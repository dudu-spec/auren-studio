"use client";

import Link from "next/link";
import type { Route } from "next";
import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { ArrowUpRight } from "./Icons";

/* ---------------- Reveal ---------------- */

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}

/* ---------------- Eyebrow ---------------- */

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.4em] text-gold ${className}`}
    >
      <span className="h-1 w-1 rounded-full bg-gold" />
      {children}
    </span>
  );
}

/* ---------------- Section heading ---------------- */

export function SectionHeading({
  kicker,
  title,
  lead,
  align = "left",
  className = "",
}: {
  kicker: string;
  title: ReactNode;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"} ${className}`}
    >
      <Reveal>
        <Eyebrow
          className={align === "center" ? "justify-center" : ""}
        >
          {kicker}
        </Eyebrow>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] tracking-tight text-cream sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={160}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]">
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------------- Action link ---------------- */

type ActionProps = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "outline" | "text";
  external?: boolean;
  withArrow?: boolean;
  className?: string;
  ariaLabel?: string;
};

export function ActionLink({
  href,
  children,
  variant = "gold",
  external = false,
  withArrow = true,
  className = "",
  ariaLabel,
}: ActionProps) {
  const styles: Record<string, string> = {
    gold: "btn-gold text-ink px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.18em] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(200,169,106,0.7)]",
    outline:
      "border border-line/90 px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.18em] text-cream hover:border-gold hover:text-gold hover:-translate-y-0.5",
    text: "text-[13px] font-medium uppercase tracking-[0.18em] text-gold hover:text-gold-soft",
  };

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  const classes = `group inline-flex items-center gap-3 transition-all duration-300 ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href as Route} aria-label={ariaLabel} className={classes}>
      {content}
    </Link>
  );
}

/* ---------------- Page hero (subpages) ---------------- */

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line/60 pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full gold-glow opacity-70" />
      <div className="shell relative">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-7 max-w-4xl font-display text-5xl font-light leading-[0.98] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            {title}
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={160}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {lead}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
