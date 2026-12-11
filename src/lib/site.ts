/**
 * Configuração central do site.
 * Troque aqui nome, WhatsApp, e-mail e redes sociais — o site inteiro usa estes valores.
 */
export const SITE = {
  name: "AUREN",
  fullName: "Auren Studio",
  /** Número no formato internacional, só dígitos: 55 + DDD + número */
  whatsapp: "5511999999999",
  whatsappDisplay: "+55 (11) 99999-9999",
  email: "contato@auren.studio",
  instagram: "https://instagram.com",
  linkedin: "https://linkedin.com",
  location: {
    pt: "São Paulo · atendemos todo o Brasil",
    en: "São Paulo · working across Brazil",
  },
  url: "https://auren.studio",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
