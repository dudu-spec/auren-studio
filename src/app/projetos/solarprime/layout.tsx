import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "SolarPrime | Energia Solar Residencial e Comercial - Economize até 95%",
  description: "Instalação de painéis solares com calculadora de economia, financiamento BNDES, garantia 25 anos. Orçamento grátis em 24h. 500+ instalações.",
  openGraph: {
    title: "SolarPrime | Energia Solar Inteligente",
    description: "Economize até 95% na conta de luz. Financiamento BNDES, garantia 25 anos. Orçamento grátis.",
    type: "website",
    images: [{ url: "/og-solarprime.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

export default function SolarPrimeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
