import type { Metadata } from "next";
import { ContactView } from "@/components/contact/ContactView";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Conte sobre seu projeto. Respondemos em até 1 dia útil com os próximos passos. WhatsApp, e-mail e formulário.",
  alternates: { canonical: "/contato" },
};

export default function ContactPage() {
  return <ContactView />;
}
