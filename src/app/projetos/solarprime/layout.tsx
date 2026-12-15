import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProjectShell } from "@/components/projects/ProjectShell";

export const metadata: Metadata = {
  title: {
    absolute: "SolarPrime — Energia solar com calculadora de economia · AUREN",
  },
  description:
    "Landing page de energia solar com calculadora de economia em tempo real, processo em 5 etapas, FAQ e orçamento via WhatsApp. Projeto conceitual desenvolvido pela AUREN.",
  alternates: { canonical: "/projetos/solarprime" },
  openGraph: {
    title: "SolarPrime — Energia solar que se paga sozinha",
    description:
      "Simule sua economia em segundos, veja o payback estimado e peça o orçamento.",
    type: "website",
    url: "/projetos/solarprime",
  },
  twitter: { card: "summary_large_image" },
};

export default function SolarPrimeLayout({ children }: { children: ReactNode }) {
  return (
    <ProjectShell
      name="SolarPrime"
      sector="Energia solar"
      accent="amber"
      nav={[
        { label: "Simulador", href: "#simulador" },
        { label: "Benefícios", href: "#beneficios" },
        { label: "Como funciona", href: "#como-funciona" },
        { label: "Dúvidas", href: "#faq" },
      ]}
      cta={{
        label: "Simular economia",
        message: "Olá! Quero simular energia solar para meu imóvel.",
      }}
    >
      {children}
    </ProjectShell>
  );
}
