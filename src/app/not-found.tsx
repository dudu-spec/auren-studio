"use client";

import { useLang } from "@/lib/i18n";
import { ActionLink, Eyebrow } from "@/components/ui";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  const { dict } = useLang();

  return (
    <SiteShell>
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden px-5 pt-24 pb-16">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full gold-glow" />
        <div className="relative text-center">
          <Eyebrow className="justify-center">404</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-light text-cream sm:text-6xl">
            {dict.notFound.title}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted sm:text-base">
            {dict.notFound.text}
          </p>
          <div className="mt-10">
            <ActionLink href="/" variant="gold">
              {dict.common.backHome}
            </ActionLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
