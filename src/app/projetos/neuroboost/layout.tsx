import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProjectShell } from "@/components/projects/ProjectShell";

export const metadata: Metadata = {
  title: {
    absolute: "NeuroBoost — Foco limpo, sem crash · landing page por AUREN",
  },
  description:
    "Landing page de suplemento nootrópico: fórmula com 12 ativos, prova de transparência, FAQ e pedido via WhatsApp. Projeto conceitual desenvolvido pela AUREN.",
  alternates: { canonical: "/projetos/neuroboost" },
  openGraph: {
    title: "NeuroBoost — Foco limpo, sem crash",
    description:
      "12 ativos em dose clínica, garantia de 30 dias e pedido pelo WhatsApp.",
    type: "website",
    url: "/projetos/neuroboost",
  },
  twitter: { card: "summary_large_image" },
};

export default function NeuroBoostLayout({ children }: { children: ReactNode }) {
  return (
    <ProjectShell
      name="NeuroBoost"
      sector="Suplementos · Saúde"
      accent="emerald"
      nav={[
        { label: "Benefícios", href: "#beneficios" },
        { label: "Fórmula", href: "#formula" },
        { label: "Como tomar", href: "#como-tomar" },
        { label: "Dúvidas", href: "#faq" },
      ]}
      cta={{
        label: "Quero experimentar",
        message: "Olá! Quero saber mais sobre o NeuroBoost.",
      }}
    >
      {children}
    </ProjectShell>
  );
}
