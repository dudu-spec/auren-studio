"use client";

import { useLang } from "@/lib/i18n";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      className={`inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] ${className}`}
      role="group"
      aria-label="Language / Idioma"
    >
      {(["pt", "en"] as const).map((code, i) => (
        <span key={code} className="inline-flex items-center">
          {i > 0 && <span className="mx-1 text-line">/</span>}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            className={`px-1.5 py-1.5 transition-colors ${
              lang === code
                ? "text-gold"
                : "text-muted-2 hover:text-cream"
            }`}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}
