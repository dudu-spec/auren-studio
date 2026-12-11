"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { ArrowUpRight, Check, WhatsApp } from "./Icons";

export function ContactForm() {
  const { lang, dict } = useLang();
  const f = dict.contactPage.form;
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const projectType = String(data.get("projectType") ?? "");
    const budget = String(data.get("budget") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const text =
      lang === "pt"
        ? [
            `Olá, AUREN! Meu nome é ${name}${company ? ` e falo pela ${company}` : ""}.`,
            `Tipo de projeto: ${projectType}.`,
            `Orçamento previsto: ${budget}.`,
            "",
            message,
          ].join("\n")
        : [
            `Hi AUREN! My name is ${name}${company ? ` from ${company}` : ""}.`,
            `Project type: ${projectType}.`,
            `Estimated budget: ${budget}.`,
            "",
            message,
          ].join("\n");

    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-[10px] uppercase tracking-[0.24em] text-muted-2"
          >
            {f.name} *
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder={f.namePlaceholder}
            className="field"
          />
        </div>
        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-[10px] uppercase tracking-[0.24em] text-muted-2"
          >
            {f.company}
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder={f.companyPlaceholder}
            className="field"
          />
        </div>
        <div>
          <label
            htmlFor="projectType"
            className="mb-2 block text-[10px] uppercase tracking-[0.24em] text-muted-2"
          >
            {f.projectType} *
          </label>
          <select id="projectType" name="projectType" required className="field">
            {f.projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="budget"
            className="mb-2 block text-[10px] uppercase tracking-[0.24em] text-muted-2"
          >
            {f.budget}
          </label>
          <select id="budget" name="budget" className="field">
            {f.budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-[10px] uppercase tracking-[0.24em] text-muted-2"
        >
          {f.message} *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={f.messagePlaceholder}
          className="field resize-none"
        />
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="btn-gold group inline-flex items-center justify-center gap-3 whitespace-normal px-5 py-4 text-center text-[12px] font-semibold uppercase leading-tight tracking-[0.18em] text-ink transition-transform duration-300 hover:-translate-y-0.5 sm:whitespace-nowrap sm:px-7"
        >
          <WhatsApp className="h-4 w-4" />
          {f.submit}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <p className="max-w-xs text-[11px] leading-relaxed text-muted-2">
          {f.note}
        </p>
      </div>

      {sent && (
        <p className="flex items-center gap-2 border border-gold/30 bg-gold/5 px-4 py-3 text-sm text-gold-soft">
          <Check className="h-4 w-4 shrink-0 text-gold" />
          {f.success}
        </p>
      )}
    </form>
  );
}
