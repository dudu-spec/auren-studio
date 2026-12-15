import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Casa Verde Construtora | Construção Civil Residencial e Comercial - 25 Anos",
  description: "Construtora com 25 anos de experiência. Obras residenciais, comerciais e reformas. Catálogo de obras, blog técnico, área do cliente. Solicite orçamento.",
  openGraph: {
    title: "Casa Verde Construtora | Construção de Qualidade",
    description: "25 anos de experiência. Obras residenciais e comerciais. Catálogo de obras, área do cliente.",
    type: "website",
    images: [{ url: "/og-casaverde.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

export default function CasaVerdeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
