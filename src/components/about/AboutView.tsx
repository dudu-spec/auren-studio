"use client";

import Link from "next/link";
import type { Route } from "next";
import { useLang } from "@/lib/i18n";
import { PROCESS } from "@/lib/content";
import { PageHero, Reveal, SectionHeading } from "../ui";
import { CtaBand } from "../CtaBand";
import { ArrowUpRight, ServiceIcon } from "../Icons";

export function AboutView() {
  const { lang, dict } = useLang();
  const a = dict.aboutPage;
  const steps = PROCESS[lang];
  const processTitle =
    lang === "pt"
      ? "Como transformamos ideia em resultado."
      : "How we turn ideas into results.";

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} />

      {/* Manifesto */}
      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {a.manifesto.map((paragraph, i) => (
              <Reveal key={i} delay={i * 80}>
                <p
                  className={`${
                    i === 0
                      ? "font-display text-2xl font-light leading-snug text-cream sm:text-3xl lg:text-4xl"
                      : "mt-8 text-base leading-relaxed text-muted"
                  }`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={160}>
              <Link
                href={"/contato" as Route}
                className="mt-10 inline-flex items-center gap-2 border-b border-gold/50 pb-2 text-[11px] uppercase tracking-[0.22em] text-gold transition-colors hover:text-gold-soft"
              >
                {dict.footer.cta}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 border-l border-t border-line/70">
              {a.numbers.map((number) => (
                <div
                  key={number.label}
                  className="border-b border-r border-line/70 p-6 sm:p-8"
                >
                  <span className="font-display text-4xl font-light text-gold">
                    {number.value}
                  </span>
                  <span className="mt-2 block text-[10px] uppercase tracking-[0.2em] text-muted-2">
                    {number.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-muted-2">
              {dict.common.placeholderNote}
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-line/60 bg-ink-soft py-24 sm:py-28">
        <div className="shell">
          <SectionHeading
            kicker={a.valuesKicker}
            title={a.valuesTitle}
          />
          <div className="mt-14 grid gap-px border border-line/70 bg-line/70 sm:grid-cols-2">
            {a.values.map((value, i) => (
              <Reveal key={value.title} delay={i * 70}>
                <div className="group h-full bg-ink p-8 transition-colors duration-500 hover:bg-surface/60 sm:p-10">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-xl italic text-gold/70">
                      0{i + 1}
                    </span>
                    <span className="h-px w-10 bg-line transition-colors group-hover:bg-gold/50" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-light text-cream">
                    {value.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                    {value.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 sm:py-28">
        <div className="shell">
          <SectionHeading kicker={a.processKicker} title={processTitle} />
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 80}>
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

      {/* Stack */}
      <section className="border-t border-line/60 py-24 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading kicker={a.stackKicker} title={a.stackTitle} />
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <p className="text-base leading-relaxed text-muted">
                {a.stackText}
              </p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-px border border-line/70 bg-line/70 sm:grid-cols-4">
              {a.stack.map((tool, i) => (
                <Reveal key={tool} delay={i * 40}>
                  <div className="bg-ink px-4 py-6 text-center text-[11px] uppercase tracking-[0.18em] text-cream/80 transition-colors hover:bg-surface/60 hover:text-gold">
                    {tool}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
