"use client";

import { useLang } from "@/lib/i18n";
import { PROCESS } from "@/lib/content";
import { PageHero, Reveal, SectionHeading } from "../ui";
import { FaqAccordion } from "../FaqAccordion";
import { CtaBand } from "../CtaBand";
import { Check, ServiceIcon } from "../Icons";

export function ServicesView() {
  const { lang, dict } = useLang();
  const s = dict.servicesPage;
  const steps = PROCESS[lang];

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lead={s.lead} />

      {/* Detailed services */}
      <section className="py-20 sm:py-28">
        <div className="shell">
          {s.services.map((service, i) => (
            <Reveal key={service.title} delay={i * 60}>
              <article className="grid gap-8 border-t border-line/70 py-14 last:border-b lg:grid-cols-12 lg:gap-10 lg:py-16">
                <div className="lg:col-span-2">
                  <span className="font-display text-5xl font-light text-gold/60">
                    {service.tag}
                  </span>
                </div>

                <div className="lg:col-span-5">
                  <span className="grid h-10 w-10 place-items-center border border-line text-gold">
                    <ServiceIcon name={service.icon} className="h-4.5 w-4.5" />
                  </span>
                  <h2 className="mt-6 font-display text-3xl font-light leading-tight text-cream sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                    {service.desc}
                  </p>
                </div>

                <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 border-b border-line/40 pb-3 text-sm text-cream/80"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-line/60 bg-ink-soft py-24 sm:py-28">
        <div className="shell">
          <SectionHeading kicker={s.processKicker} title={s.processTitle} />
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

      {/* FAQ */}
      <section className="py-24 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              kicker={s.faqKicker}
              title={s.faqTitle}
            />
          </div>
          <FaqAccordion items={s.faq} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
