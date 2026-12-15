import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SkipLink } from "./SkipLink";
import { WhatsAppFloat } from "./WhatsAppFloat";

/**
 * Chrome do site institucional (navbar, footer, WhatsApp flutuante).
 * Fica fora do layout raiz para que as páginas de projeto possam ter
 * sua própria casca, sem dois headers empilhados.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
