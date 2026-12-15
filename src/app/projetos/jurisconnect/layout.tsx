import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "JurisConnect | Marketplace de Advogados Especialistas - Agende Online",
  description: "Encontre advogados por área e região. Agendamento online, avaliações reais, modelo SaaS para escritórios. 1000+ advogados verificados.",
  openGraph: {
    title: "JurisConnect | Advogados Especialistas",
    description: "Filtros por área/região, agendamento online, modelo SaaS. 1000+ advogados.",
    type: "website",
    images: [{ url: "/og-jurisconnect.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

export default function JurisConnectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
