"use client";

import { useLang } from "@/lib/i18n";

export function SkipLink() {
  const { lang } = useLang();

  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-gold focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-gold"
    >
      {lang === "pt" ? "Pular para o conteúdo" : "Skip to content"}
    </a>
  );
}
