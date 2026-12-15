import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProjectShell } from "@/components/projects/ProjectShell";

export const metadata: Metadata = {
  title: {
    absolute: "Casa Verde — Construtora: obras, processo e orçamento · AUREN",
  },
  description:
    "Site institucional de construtora: serviços, portfólio de obras, processo em 5 etapas e pedido de orçamento via WhatsApp. Projeto conceitual desenvolvido pela AUREN.",
  alternates: { canonical: "/projetos/casaverde" },
  openGraph: {
    title: "Casa Verde Construtora — Construir com clareza",
    description:
      "Residencial, comercial e reformas. Processo transparente, obra acompanhada de perto.",
    type: "website",
    url: "/projetos/casaverde",
  },
  twitter: { card: "summary_large_image" },
};

export default function CasaVerdeLayout({ children }: { children: ReactNode }) {
  return (
    <ProjectShell
      name="Casa Verde"
      sector="Construção civil"
      accent="copper"
      nav={[
        { label: "Serviços", href: "#servicos" },
        { label: "Obras", href: "#obras" },
        { label: "Processo", href: "#processo" },
        { label: "Orçamento", href: "#orcamento" },
      ]}
      cta={{
        label: "Pedir orçamento",
        message: "Olá! Quero um orçamento de obra com a Casa Verde Construtora.",
      }}
    >
      {children}
    </ProjectShell>
  );
}
