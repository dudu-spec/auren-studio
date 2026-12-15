import type { Metadata } from "next";
import { ServicesView } from "@/components/services/ServicesView";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Sites institucionais, landing pages e sistemas sob medida. Design premium, performance e estratégia para pequenas empresas.",
  alternates: { canonical: "/servicos" },
};

export default function ServicesPage() {
  return <ServicesView />;
}
