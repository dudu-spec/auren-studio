"use client";

import { useLang } from "@/lib/i18n";
import { SITE, waLink } from "@/lib/site";
import { PageHero, Reveal } from "../ui";
import { ContactForm } from "../ContactForm";
import { Clock, Mail, MapPin, WhatsApp } from "../Icons";

export function ContactView() {
  const { lang, dict } = useLang();
  const c = dict.contactPage;

  const channels = [
    {
      icon: Mail,
      label: c.emailLabel,
      value: SITE.email,
      href: `mailto:${SITE.email}`,
    },
    {
      icon: WhatsApp,
      label: c.whatsappLabel,
      value: SITE.whatsappDisplay,
      href: waLink(dict.common.whatsappMessage),
    },
    {
      icon: MapPin,
      label: c.locationLabel,
      value: SITE.location[lang],
      href: undefined,
    },
    {
      icon: Clock,
      label: c.hoursLabel,
      value: c.hours,
      href: undefined,
    },
  ];

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

      <section className="py-16 sm:py-24">
        <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <div className="border border-line/70 bg-surface/30 p-6 sm:p-10">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="lg:sticky lg:top-28">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
                {c.directKicker}
              </p>
              <h2 className="mt-4 font-display text-3xl font-light text-cream">
                {c.directTitle}
              </h2>

              <div className="mt-8">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  const inner = (
                    <div className="flex items-start gap-4 border-t border-line/70 py-5">
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center border border-line text-gold">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.24em] text-muted-2">
                          {channel.label}
                        </p>
                        <p className="mt-1 text-sm text-cream">
                          {channel.value}
                        </p>
                      </div>
                    </div>
                  );

                  return channel.href ? (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={
                        channel.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      className="block transition-opacity hover:opacity-80"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={channel.label}>{inner}</div>
                  );
                })}
              </div>

              <div className="mt-6 border border-gold/20 bg-gold/[0.04] p-5">
                <p className="text-[9px] uppercase tracking-[0.24em] text-muted-2">
                  {c.responseLabel}
                </p>
                <p className="mt-1 font-display text-xl text-gold">
                  {c.response}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
