"use client";

import Link from "next/link";
import type { Route } from "next";
import { useLang } from "@/lib/i18n";
import { PROCESS } from "@/lib/content";
import { waLink } from "@/lib/site";
import { ActionLink, Eyebrow, Reveal, SectionHeading } from "../ui";
import { ProjectCard } from "../ProjectCard";
import { ArrowUpRight, Check, ServiceIcon } from "../Icons";

export function HomeView() {
  const { lang, dict } = useLang();
  const h = dict.home;
  const services = dict.servicesPage.services;
  const projects = dict.workPage.projects.slice(0, 3);
  const steps = PROCESS[lang];
  const featured = dict.workPage.projects[0];

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(244,241,234,1) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,234,1) 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 75%)",
          }}
        />
        <div className="pointer-events-none absolute -right-32 -top-40 h-[620px] w-[620px] rounded-full gold-glow" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[440px] w-[440px] rounded-full gold-glow opacity-40" />

        <div className="shell relative grid flex-1 items-center gap-16 py-14 lg:grid-cols-[1.12fr_0.88fr] lg:py-20">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>{h.eyebrow}</Eyebrow>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-7 font-display text-[3.1rem] font-light leading-[0.94] tracking-[-0.01em] text-cream sm:text-7xl lg:text-[5.4rem]">
                {h.titleBefore}
                <br />
                <span className="italic text-gradient-gold">
                  {h.titleAccent}
                </span>{" "}
                <span className="text-cream/90">{h.titleAfter}</span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-8 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                {h.lead}
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <ActionLink href="/contato" variant="gold" className="w-full justify-center sm:w-auto">
                  {h.ctaButton ?? dict.common.startProject}
                </ActionLink>
                <ActionLink href="/portfolio" variant="outline" className="w-full justify-center sm:w-auto">
                  {dict.common.viewWork}
                </ActionLink>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <p className="mt-7 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-2">
                <span className="h-px w-8 bg-gold/60" />
                {h.micro}
              </p>
            </Reveal>
          </div>

          {/* Signature panel */}
          <Reveal delay={220} className="hidden lg:block">
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="absolute -inset-10 rounded-full gold-glow opacity-70 blur-2xl" />

              <div className="relative aspect-[4/5] overflow-hidden border border-gold/25 bg-[#0c0c0f]">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(90% 70% at 50% 0%, rgba(200,169,106,0.16), transparent 60%), linear-gradient(180deg, #0e0e11 0%, #08080a 100%)",
                  }}
                />
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(244,241,234,1) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,234,1) 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                  }}
                />

                <div className="absolute left-6 top-6 flex items-center justify-between text-[9px] uppercase tracking-[0.32em] text-muted">
                  <span>
                    {lang === "pt"
                      ? "Sites · Sistemas · Landing"
                      : "Websites · Systems · Landing"}
                  </span>
                </div>
                <div className="absolute inset-x-6 top-12 h-px bg-gold/20" />

                <div className="absolute inset-0 grid place-items-center">
                  <div className="relative grid place-items-center">
                    <span className="absolute h-64 w-64 animate-pulse-soft rounded-full border border-gold/15" />
                    <span className="absolute h-48 w-48 rounded-full border border-gold/25" />
                    <span className="absolute h-32 w-32 rounded-full border border-gold/40" />
                    <span className="font-display text-7xl font-light italic text-gradient-gold">
                      A
                    </span>
                  </div>
                </div>

                <div className="absolute inset-x-6 bottom-6 flex items-center justify-end text-[9px] uppercase tracking-[0.3em] text-muted-2">
                  <span>São Paulo</span>
                </div>

                <span className="absolute left-4 top-4 h-3 w-3 border-l border-t border-gold/50" />
                <span className="absolute right-4 top-4 h-3 w-3 border-r border-t border-gold/50" />
                <span className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-gold/50" />
                <span className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-gold/50" />
              </div>

              {featured && (
                <div className="absolute -left-8 bottom-10 w-[220px] animate-float border border-line bg-ink/90 p-4 backdrop-blur-md">
                  <p className="text-[9px] uppercase tracking-[0.26em] text-gold">
                    {dict.workPage.labels.featured}
                  </p>
                  <p className="mt-2 font-display text-xl text-cream">
                    {featured.name}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-2">
                    {featured.type} · {featured.year}
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="shell relative">
          <dl className="grid grid-cols-2 border-t border-line/70 pt-8 pb-10 sm:grid-cols-4">
            {h.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 80}
                className={`px-2 ${i > 0 ? "sm:border-l sm:border-line/70 sm:pl-8" : ""}`}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-display text-3xl font-light text-gold sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-muted-2">
                    {stat.label}
                  </span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- MARQUEE ---------------- */}
      <div className="marquee-mask overflow-hidden border-y border-line/60 bg-ink-soft py-5">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center"
              aria-hidden={copy === 1}
            >
              {h.marquee.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-8 px-8 text-[11px] uppercase tracking-[0.28em] text-muted"
                >
                  {item}
                  <span className="h-1 w-1 rotate-45 bg-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- SERVICES ---------------- */}
      <section className="relative py-24 sm:py-32">
        <div className="shell">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker={h.servicesKicker}
              title={h.servicesTitle}
              lead={h.servicesLead}
            />
            <Reveal delay={120}>
              <ActionLink href="/servicos" variant="text">
                {dict.common.explore}
              </ActionLink>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden border border-line/70 bg-line/70 md:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 90} className="h-full">
                <article className="group flex h-full flex-col bg-ink p-8 transition-colors duration-500 hover:bg-surface/60 sm:p-10">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center border border-line text-gold transition-colors duration-500 group-hover:border-gold/50">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-sm italic text-muted-2">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-10 font-display text-3xl font-light text-cream">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {service.desc}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {service.bullets.slice(0, 3).map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-cream/80"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={"/servicos" as Route}
                    className="mt-auto flex items-center justify-between border-t border-line/70 pt-6 text-[10px] uppercase tracking-[0.24em] text-muted transition-colors group-hover:text-gold"
                  >
                    {dict.common.explore}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- WORK ---------------- */}
      <section className="relative border-y border-line/60 bg-ink-soft py-24 sm:py-32">
        <div className="shell">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker={h.workKicker}
              title={h.workTitle}
              lead={h.workLead}
            />
            <Reveal delay={120}>
              <ActionLink href="/portfolio" variant="text">
                {dict.common.seeAll}
              </ActionLink>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-x-8 gap-y-14 lg:grid-cols-12">
            {projects[0] && (
              <Reveal className="lg:col-span-6">
                <ProjectCard
                  project={projects[0]}
                  aspect="aspect-[16/11]"
                  large
                />
              </Reveal>
            )}
            {projects[1] && (
              <Reveal delay={100} className="lg:col-span-6">
                <ProjectCard project={projects[1]} aspect="aspect-[16/11]" />
              </Reveal>
            )}
            {projects[2] && (
              <Reveal delay={80} className="lg:col-span-12">
                <ProjectCard project={projects[2]} aspect="aspect-[16/9]" />
              </Reveal>
            )}
          </div>

          <Reveal>
            <p className="mt-10 text-[10px] uppercase tracking-[0.22em] text-muted-2">
              {dict.common.placeholderNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="py-24 sm:py-32">
        <div className="shell">
          <SectionHeading
            kicker={h.processKicker}
            title={h.processTitle}
            lead={h.processLead}
          />

          <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 90}>
                <div className="group border-t border-line pt-7 transition-colors hover:border-gold/60">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-light text-gold/80">
                      {step.number}
                    </span>
                    <ServiceIcon
                      name={step.icon}
                      className="h-6 w-6 text-muted-2 transition-colors group-hover:text-gold"
                    />
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-light text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIAL ---------------- */}
      <section className="relative overflow-hidden border-y border-line/60 bg-ink-soft py-24 sm:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full gold-glow opacity-40" />
        <div className="shell relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="font-display text-7xl leading-none text-gold/40">
              &ldquo;
            </span>
            <blockquote className="-mt-6 font-display text-2xl font-light italic leading-snug text-cream sm:text-3xl lg:text-4xl">
              {h.quoteText}
            </blockquote>
            <div className="mt-8 flex flex-col items-center gap-1">
              <span className="h-px w-10 bg-gold/60" />
              <span className="mt-4 text-[11px] uppercase tracking-[0.28em] text-cream">
                {h.quoteAuthor}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-2">
                {h.quoteRole}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="py-24 sm:py-32">
        <div className="shell">
          <Reveal>
            <div className="relative overflow-hidden border border-gold/20 bg-[#0b0b0e] px-6 py-16 text-center sm:px-16 sm:py-24">
              <div className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full gold-glow" />
              <div className="pointer-events-none absolute -bottom-32 -left-24 h-[320px] w-[320px] rounded-full gold-glow opacity-50" />
              <div className="relative mx-auto max-w-2xl">
                <Eyebrow className="justify-center">{h.ctaKicker}</Eyebrow>
                <h2 className="mt-6 font-display text-4xl font-light leading-[1.02] text-cream sm:text-5xl lg:text-[3.6rem]">
                  {h.ctaTitle}
                </h2>
                <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                  {h.ctaText}
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <ActionLink
                    href={waLink(dict.common.whatsappMessage)}
                    external
                    variant="gold"
                  >
                    {h.ctaButton}
                  </ActionLink>
                  <ActionLink href="/contato" variant="outline">
                    {dict.nav.contact}
                  </ActionLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
