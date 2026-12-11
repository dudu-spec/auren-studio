"use client";

import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { ActionLink, Eyebrow, Reveal } from "./ui";

export function CtaBand() {
  const { dict } = useLang();
  const h = dict.home;

  return (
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
  );
}
