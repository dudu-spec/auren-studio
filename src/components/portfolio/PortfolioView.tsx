"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { PageHero, Reveal } from "../ui";
import { ProjectCard } from "../ProjectCard";
import { CtaBand } from "../CtaBand";

export function PortfolioView() {
  const { lang, dict } = useLang();
  const w = dict.workPage;
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    setFilter("all");
  }, [lang]);

  const allLabel = lang === "pt" ? "Todos" : "All";
  const filterLabel = lang === "pt" ? "Filtrar por" : "Filter by";
  const types = Array.from(new Set(w.projects.map((p) => p.type)));
  const visible =
    filter === "all"
      ? w.projects
      : w.projects.filter((p) => p.type === filter);

  return (
    <>
      <PageHero eyebrow={w.eyebrow} title={w.title} lead={w.lead} />

      <section className="py-16 sm:py-24">
        <div className="shell">
          <div className="flex flex-col gap-5 border-b border-line/70 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="shrink-0 whitespace-nowrap text-[10px] uppercase tracking-[0.26em] text-muted-2">
              {filterLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {["all", ...types].map((type) => {
                const active = filter === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFilter(type)}
                    aria-pressed={active}
                    className={`border px-4 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? "border-gold bg-gold text-ink"
                        : "border-line text-muted hover:border-gold/60 hover:text-cream"
                    }`}
                  >
                    {type === "all" ? allLabel : type}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-16 lg:grid-cols-2">
            {visible.map((project, i) => {
              const wide = i === 0 && filter === "all";
              return (
                <Reveal
                  key={project.name}
                  delay={(i % 2) * 90}
                  className={wide ? "lg:col-span-2" : ""}
                >
                  <ProjectCard
                    project={project}
                    aspect={wide ? "aspect-[21/9]" : "aspect-[4/3]"}
                    large={wide}
                    clickable={false}
                  />
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <p className="mt-12 text-[10px] uppercase tracking-[0.22em] text-muted-2">
              {dict.common.placeholderNote}
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
