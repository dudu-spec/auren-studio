import Link from "next/link";
import type { Route } from "next";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { ArrowUpRight, Check } from "@/components/Icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/* ---------------- Botões ---------------- */

export function ProjectButton({
  href,
  children,
  variant = "accent",
  external = false,
  withArrow = true,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "accent" | "outline" | "ghost";
  external?: boolean;
  withArrow?: boolean;
  className?: string;
}) {
  const styles = {
    accent:
      "p-btn rounded-full px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em]",
    outline:
      "rounded-full border border-line/90 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",
    ghost:
      "rounded-full px-1 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-cream",
  }[variant];

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </>
  );

  const classes = `group inline-flex items-center justify-center gap-2 text-center ${styles} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href as Route} className={classes}>
      {content}
    </Link>
  );
}

/* ---------------- Hero ---------------- */

export function ProjectHero({
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  meta,
  visual,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  primary: ReactNode;
  secondary?: ReactNode;
  meta?: string[];
  visual: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] p-glow" aria-hidden />
      <div className="shell relative grid grid-cols-1 items-center gap-14 pt-20 pb-16 sm:pt-24 sm:pb-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pt-28 lg:pb-28">
        <div>
          <p className="p-pill">{eyebrow}</p>

          <h1 className="mt-7 font-display text-[2.75rem] font-light leading-[0.95] tracking-tight text-cream sm:text-6xl lg:text-[4.35rem]">
            {title}
          </h1>

          <div className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]">
            {lead}
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            {primary}
            {secondary}
          </div>

          {meta && meta.length > 0 && (
            <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line/60 pt-6">
              {meta.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted-2">
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative">{visual}</div>
      </div>
    </section>
  );
}

/* ---------------- Seções ---------------- */

export function SectionHead({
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
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <p className={`p-pill ${align === "center" ? "mx-auto" : ""}`}>{kicker}</p>
      <h2 className="mt-6 font-display text-4xl font-light leading-[1.02] tracking-tight text-cream sm:text-5xl">
        {title}
      </h2>
      {lead && (
        <p className="mt-5 text-base leading-relaxed text-muted">{lead}</p>
      )}
    </div>
  );
}

export function ProjectSection({
  id,
  children,
  tone = "ink",
  className = "",
}: {
  id?: string;
  children: ReactNode;
  tone?: "ink" | "soft";
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`border-t border-line/60 ${
        tone === "soft" ? "bg-ink-soft" : ""
      } py-20 sm:py-28 ${className}`}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

/* ---------------- Cards ---------------- */

export function FeatureGrid({
  items,
  columns = 4,
}: {
  items: { icon: Icon; title: string; text: string }[];
  columns?: 2 | 3 | 4;
}) {
  const grid =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`mt-12 grid gap-5 ${grid}`}>
      {items.map(({ icon: Icon, title, text }) => (
        <article key={title} className="p-card group rounded-2xl p-6">
          <span className="p-icon h-11 w-11 rounded-xl">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <h3 className="mt-5 font-display text-2xl font-light text-cream">{title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">{text}</p>
        </article>
      ))}
    </div>
  );
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line/70 bg-line/70 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="bg-ink px-5 py-7 text-center">
          <dt className="sr-only">{item.label}</dt>
          <dd>
            <span className="p-stat block font-display text-4xl font-light text-[var(--accent)]">
              {item.value}
            </span>
            <span className="mt-2 block text-[10px] uppercase tracking-[0.18em] text-muted-2">
              {item.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Steps({
  items,
  className = "",
}: {
  items: { title: string; text: string }[];
  className?: string;
}) {
  return (
    <ol className={`mt-12 grid gap-5 md:grid-cols-2 ${className}`}>
      {items.map((item, i) => (
        <li key={item.title} className="relative flex gap-5 rounded-2xl border border-line/70 p-6">
          <span className="p-stat shrink-0 font-display text-2xl font-light text-[var(--accent)]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-display text-xl font-light text-cream">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function CheckList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`mt-8 grid gap-3 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-cream/85">
          <span className="p-icon mt-0.5 h-5 w-5 shrink-0 rounded-full">
            <Check className="h-3 w-3" aria-hidden />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ---------------- CTA ---------------- */

export function CtaSection({
  kicker,
  title,
  text,
  primary,
  secondary,
  note,
}: {
  kicker: string;
  title: ReactNode;
  text: string;
  primary: ReactNode;
  secondary?: ReactNode;
  note?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-line/60 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 p-glow opacity-80" aria-hidden />
      <div className="shell relative">
        <div className="p-visual mx-auto max-w-4xl rounded-3xl px-6 py-14 text-center sm:px-14 sm:py-16">
          <p className="p-pill mx-auto">{kicker}</p>
          <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-light leading-[1.03] text-cream sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {text}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {primary}
            {secondary}
          </div>
          {note && (
            <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-muted-2">{note}</p>
          )}
        </div>
      </div>
    </section>
  );
}
