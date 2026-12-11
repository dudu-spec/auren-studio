import type { Metadata } from "next";
import { AboutView } from "@/components/about/AboutView";

export const metadata: Metadata = {
  title: "Estúdio",
  description:
    "Somos um estúdio independente de design e desenvolvimento. Conheça nossos princípios, processo e tecnologia.",
  alternates: { canonical: "/sobre" },
};

export default function AboutPage() {
  return <AboutView />;
}
