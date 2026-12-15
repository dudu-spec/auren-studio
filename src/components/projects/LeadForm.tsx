"use client";

import { useId, useState } from "react";
import { waLink } from "@/lib/site";
import { ArrowUpRight, Check, WhatsApp } from "@/components/Icons";

export type LeadField = {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "number" | "select" | "textarea";
  options?: string[];
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  min?: string;
  max?: string;
  step?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  wide?: boolean;
  defaultValue?: string;
};

/**
 * Formulário de captação que monta a mensagem e abre o WhatsApp.
 * Funciona sem backend: validação nativa + mensagem pré-preenchida.
 */
export function LeadForm({
  fields,
  intro,
  submitLabel,
  note,
  successTitle = "Quase lá!",
  successText = "Abrimos o WhatsApp em outra aba com sua mensagem pronta. Se a aba não abrir, use o botão abaixo.",
  className = "",
}: {
  fields: LeadField[];
  intro: string;
  submitLabel: string;
  note?: string;
  successTitle?: string;
  successText?: string;
  className?: string;
}) {
  const uid = useId();
  const [link, setLink] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const lines = [intro];

    for (const field of fields) {
      const raw = String(data.get(field.name) ?? "").trim();
      if (raw) lines.push(`${field.label}: ${raw}`);
    }

    const url = waLink(lines.join("\n"));
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className={`grid gap-5 sm:grid-cols-2 ${className}`} noValidate={false}>
      {fields.map((field) => {
        const id = `${uid}-${field.name}`;
        const describedBy = field.required ? undefined : undefined;
        const shared = {
          id,
          name: field.name,
          required: field.required,
          autoComplete: field.autoComplete,
          "aria-required": field.required || undefined,
          "aria-describedby": describedBy,
          className: "field",
        } as const;

        return (
          <div key={field.name} className={field.wide || field.type === "textarea" ? "sm:col-span-2" : ""}>
            <label
              htmlFor={id}
              className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-muted-2"
            >
              {field.label}
              {field.required && (
                <span className="ml-1 text-[var(--accent)]" aria-hidden>
                  *
                </span>
              )}
            </label>

            {field.type === "select" ? (
              <select {...shared}>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea
                {...shared}
                rows={4}
                placeholder={field.placeholder}
                className="field resize-none"
              />
            ) : (
              <input
                {...shared}
                type={field.type ?? "text"}
                inputMode={field.inputMode}
                placeholder={field.placeholder}
                min={field.min}
                max={field.max}
                step={field.step}
                defaultValue={field.defaultValue}
              />
            )}
          </div>
        );
      })}

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="p-btn flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em]"
        >
          <WhatsApp className="h-4 w-4" aria-hidden />
          {submitLabel}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </button>

        {note && (
          <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-2">{note}</p>
        )}
      </div>

      <div aria-live="polite" className="sm:col-span-2">
        {link && (
          <div className="flex flex-col gap-3 rounded-xl border border-[var(--accent-line)] bg-[var(--accent-soft)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />
              <div>
                <p className="text-sm font-medium text-cream">{successTitle}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">{successText}</p>
              </div>
            </div>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--accent-line)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
            >
              Abrir WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
