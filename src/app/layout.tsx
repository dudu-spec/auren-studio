import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { SkipLink } from "@/components/SkipLink";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "AUREN — Estúdio de sites e sistemas sob medida",
    template: "%s · AUREN",
  },
  description:
    "Criamos sites institucionais, landing pages e sistemas sob medida para pequenas empresas que querem competir no digital. Design premium, performance e resultado.",
  keywords: [
    "criação de sites",
    "desenvolvimento de sites",
    "landing page",
    "sistema sob medida",
    "web app",
    "agência digital",
    "estúdio de design",
  ],
  authors: [{ name: SITE.fullName }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    url: SITE.url,
    siteName: SITE.fullName,
    title: "AUREN — Estúdio de sites e sistemas sob medida",
    description:
      "Sites institucionais, landing pages e sistemas sob medida com design premium e foco em resultado.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AUREN — Estúdio de sites e sistemas sob medida",
    description:
      "Sites institucionais, landing pages e sistemas sob medida com design premium e foco em resultado.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;transition:none!important}`}</style>
        </noscript>
      </head>
      <body className="grain flex min-h-full flex-col bg-ink font-sans text-cream">
        <LanguageProvider>
          <SkipLink />
          <Navbar />
          <main id="conteudo" tabIndex={-1} className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </LanguageProvider>
      </body>
    </html>
  );
}
