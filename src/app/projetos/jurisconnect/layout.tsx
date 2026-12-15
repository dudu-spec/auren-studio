import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProjectShell } from "@/components/projects/ProjectShell";

export const metadata: Metadata = {
  title: {
    absolute: "JurisConnect — Marketplace de advogados com busca por área · AUREN",
  },
  description:
    "Landing page de legaltech: busca por área e região, perfis verificados, agendamento online e SaaS para escritórios. Projeto conceitual desenvolvido pela AUREN.",
  alternates: { canonical: "/projetos/jurisconnect" },
  openGraph: {
    title: "JurisConnect — Advocacia ao seu alcance",
    description:
      "Busque por área, compare perfis verificados e agende a consulta online.",
    type: "website",
    url: "/projetos/jurisconnect",
  },
  twitter: { card: "summary_large_image" },
};

export default function JurisConnectLayout({ children }: { children: ReactNode }) {
  return (
    <ProjectShell
      name="JurisConnect"
      sector="Legaltech"
      accent="indigo"
      nav={[
        { label: "Buscar advogado", href: "#busca" },
        { label: "Áreas", href: "#areas" },
        { label: "Para escritórios", href: "#escritorios" },
        { label: "Dúvidas", href: "#faq" },
      ]}
      cta={{
        label: "Buscar advogado",
        message: "Olá! Preciso de um advogado e quero entender como funciona o JurisConnect.",
      }}
    >
      {children}
    </ProjectShell>
  );
}
