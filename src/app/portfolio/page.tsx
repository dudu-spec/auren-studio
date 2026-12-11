import type { Metadata } from "next";
import { PortfolioView } from "@/components/portfolio/PortfolioView";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Projetos conceito que mostram nossa abordagem de design, conteúdo e engenharia. Sites, landing pages e sistemas sob medida.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return <PortfolioView />;
}
