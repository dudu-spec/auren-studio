"use client";

import { Cormorant_Garamond, Inter } from "next/font/google";
import Link from "next/link";
import { SITE, waLink } from "@/lib/site";
import { ArrowUpRight, Check, Sun, Calculator, Shield, Truck, Leaf, Home, Sparkles } from "@/components/Icons";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const benefits = [
  { icon: Sun, title: "Até 95% de Economia", desc: "Zere sua conta de luz. Sistema dimensionado para seu consumo real." },
  { icon: Calculator, title: "Calculadora Online", desc: "Simule sua economia em 2 minutos. Insira CEP + valor da conta." },
  { icon: Sparkles, title: "Instalação em 7 Dias", desc: "Equipe própria, homologação ANEEL, documentação por nossa conta." },
  { icon: Shield, title: "Garantia 25 Anos", desc: "Painéis Tier 1 com 25 anos de performance linear. Inversor 10 anos." },
];

const steps = [
  { n: "01", title: "Simulação Grátis", desc: "Preencha CEP + valor da conta. Receba dimensionamento e economia estimada em 2 min." },
  { n: "02", title: "Visita Técnica", desc: "Engenheiro visita seu imóvel, analisa telhado, rede elétrica e define melhor layout." },
  { n: "03", title: "Proposta & Financiamento", desc: "Orçamento detalhado + opções BNDES, consórcio ou parcelado no cartão. Sem entrada." },
  { n: "04", title: "Instalação & Homologação", desc: "Equipe certificada instala em até 7 dias. Cuidamos da burocracia com a concessionária." },
  { n: "05", title: "Ativação & Monitoramento", desc: "Sistema ligado, app de monitoramento configurado. Você acompanha geração em tempo real." },
];

const faqs = [
  { q: "Funciona em dias nublados/chuvosos?", a: "Sim. Painéis geram com luz difusa. O sistema é dimensionado para sua média anual. À noite você usa créditos acumulados na rede (sistema on-grid)." },
  { q: "Preciso de bateria?", a: "Não no sistema on-grid (mais comum). A rede elétrica funciona como 'bateria virtual'. Baterias são opcionais para backup (off-grid/híbrido)." },
  { q: "Quanto custa?", a: "Residencial 3-5 kWp: R$ 18-30 mil (já com instalação). Com financiamento BNDES, parcela costuma ser menor que a economia na conta." },
  { q: "E se eu me mudar?", a: "Sistema valoriza o imóvel em ~4-6%. Pode transferir titularidade ou levar os painéis (custo de reinstalação)." },
];

export default function SolarPrimePage() {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-ink text-cream font-body antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-amber-500 focus:text-ink focus:rounded">
          Pular para o conteúdo principal
        </a>

        <header className="fixed top-0 left-0 right-0 z-40 bg-ink/95 backdrop-blur border-b border-line/50">
          <nav className="shell flex h-16 items-center justify-between" aria-label="Navegação principal">
            <Link href="/" className="flex items-center gap-2" aria-label="AUREN - Home">
              <span className="font-display text-xl font-light text-cream">AUREN</span>
              <span className="font-display text-xl font-light text-gold">Studio</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="https://auren-studio-one.vercel.app" className="text-sm text-muted hover:text-gold transition">Voltar ao Studio</Link>
              <a href={waLink("Olá, AUREN! Quero simular energia solar para minha casa/empresa.")} target="_blank" rel="noopener noreferrer" className="btn-gold px-5 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-ink">
                Simular Grátis
              </a>
            </div>
          </nav>
        </header>

        <main id="main-content" className="pt-16">

          {/* Hero */}
          <section className="relative min-h-[90vh] flex items-center overflow-hidden" aria-labelledby="hero-title">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,158,11,0.08),transparent_70%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,#08080a_100%)] pointer-events-none" />

            <div className="shell relative z-10 py-20 lg:py-32">
              <div className="max-w-4xl mx-auto text-center">
                <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium uppercase tracking-[0.2em] mb-6">
                  +500 instalações · Garantia 25 anos
                </span>

                <h1 id="hero-title" className="font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[0.88] tracking-tight text-cream mb-6">
                  SolarPrime
                  <br />
                  <span className="italic text-gradient-amber">Energia Solar</span>
                  <br />
                  <span className="text-cream/90">que se paga sozinha</span>
                </h1>

                <p className="text-lg sm:text-xl text-cream/70 max-w-2xl mx-auto mb-10 leading-relaxed">
                  Zere sua conta de luz com <strong className="text-amber-300">painéis Tier 1</strong>, financiamento BNDES
                  e instalação própria em até 7 dias. <strong className="text-amber-300">Orçamento grátis em 24h.</strong>
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                  <a href="#simulador" className="btn-gold px-8 py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink w-full sm:w-auto">
                    Simular Minha Economia
                    <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
                  </a>
                  <a href="#como-funciona" className="border border-line text-cream hover:border-amber-400 hover:text-amber-300 px-8 py-4 text-base font-medium uppercase tracking-[0.14em] rounded-full w-full sm:w-auto transition-colors">
                    Como Funciona
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
                  <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-amber-400" /> Garantia 25 anos</div>
                  <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-amber-400" /> Instalação 7 dias</div>
                  <div className="flex items-center gap-2"><Calculator className="h-4 w-4 text-amber-400" /> Simulador online</div>
                  <div className="flex items-center gap-2"><Leaf className="h-4 w-4 text-amber-400" /> Sustentável</div>
                </div>
              </div>
            </div>
          </section>

          {/* Calculadora Simulador */}
          <section id="simulador" className="py-20 sm:py-28 bg-ink-soft" aria-labelledby="simulador-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-12">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Simule agora
                </span>
                <h2 id="simulador-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Quanto você <span className="italic text-gradient-amber">pode economizar</span>?
                </h2>
                <p className="text-cream/60 text-base">Insira seu CEP e valor médio da conta. Receba dimensionamento, investimento e payback estimado.</p>
              </header>

              <form className="max-w-xl mx-auto space-y-6 bg-ink/50 border border-line/50 rounded-2xl p-6 sm:p-8" action="#" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cep" className="block text-sm font-medium text-cream/80 mb-2">CEP <span className="text-amber-400" aria-hidden="true">*</span></label>
                    <input type="text" id="cep" name="cep" placeholder="00000-000" maxLength={9} className="field w-full" inputMode="numeric" required aria-required="true" />
                  </div>
                  <div>
                    <label htmlFor="conta" className="block text-sm font-medium text-cream/80 mb-2">Conta de luz média (R$) <span className="text-amber-400" aria-hidden="true">*</span></label>
                    <input type="number" id="conta" name="conta" placeholder="Ex: 450" min="50" step="10" className="field w-full" required aria-required="true" />
                  </div>
                </div>
                <div>
                  <label htmlFor="tipo" className="block text-sm font-medium text-cream/80 mb-2">Tipo de imóvel</label>
                  <select id="tipo" name="tipo" className="field w-full">
                    <option value="residencial">Residencial</option>
                    <option value="comercial">Comercial / Pequena empresa</option>
                    <option value="industrial">Industrial / Grande empresa</option>
                    <option value="rural">Rural / Agronegócio</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-cream/80 mb-2">Seu nome</label>
                  <input type="text" id="nome" name="nome" placeholder="Como devemos te chamar?" className="field w-full" />
                </div>
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-cream/80 mb-2">WhatsApp com DDD <span className="text-amber-400" aria-hidden="true">*</span></label>
                  <input type="tel" id="whatsapp" name="whatsapp" placeholder="(11) 99999-9999" className="field w-full" required aria-required="true" />
                </div>
                <button type="submit" className="btn-gold w-full py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink">
                  Receber Simulação Grátis no WhatsApp
                  <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
                </button>
                <p className="text-xs text-muted-2 text-center">Seus dados são seguros. Usamos apenas para enviar a simulação. Sem spam.</p>
              </form>
            </div>
          </section>

          {/* Como funciona */}
          <section id="como-funciona" className="py-20 sm:py-28" aria-labelledby="como-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Processo simples
                </span>
                <h2 id="como-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Da simulação à <span className="italic text-gradient-amber">energia ligada</span> em 5 passos
                </h2>
              </header>

              <div className="max-w-5xl mx-auto">
                <ol className="space-y-8" role="list">
                  {steps.map((s, i) => (
                    <li key={s.n} className="relative flex gap-6 group">
                      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-amber-500/10 text-amber-400 font-display text-xl font-light group-hover:bg-amber-500/20 transition-colors">
                        {s.n}
                      </div>
                      <div className="flex-1 pt-1">
                        <h3 className="font-display text-xl font-light text-cream mb-2">{s.title}</h3>
                        <p className="text-cream/70 leading-relaxed">{s.desc}</p>
                      </div>
                      {i < steps.length - 1 && (
                        <div className="absolute left-6 top-12 bottom-0 w-px bg-gradient-to-b from-amber-500/30 to-transparent" aria-hidden="true" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-20 sm:py-28 bg-ink-soft" aria-labelledby="faq-title">
            <div className="shell max-w-3xl mx-auto">
              <header className="text-center mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Dúvidas frequentes
                </span>
                <h2 id="faq-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Tudo sobre <span className="italic text-gradient-amber">energia solar</span>
                </h2>
              </header>

              <dl className="space-y-4" role="list">
                {faqs.map((f, i) => (
                  <div key={i} className="border border-line/50 rounded-xl overflow-hidden">
                    <dt>
                      <button className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-ink" aria-expanded="false">
                        <span className="font-display text-xl font-light text-cream">{f.q}</span>
                        <Sun className="h-5 w-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                      </button>
                    </dt>
                    <dd className="px-6 pb-5 text-cream/70 leading-relaxed">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* CTA Final */}
          <section className="py-20 sm:py-28 relative overflow-hidden" aria-labelledby="cta-title">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(245,158,11,0.06),transparent_70%)] pointer-events-none" />
            <div className="shell relative z-10 text-center">
              <h2 id="cta-title" className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-cream mb-6">
                Comece a <span className="italic text-gradient-amber">economizar hoje</span>
              </h2>
              <p className="text-cream/60 text-lg max-w-xl mx-auto mb-10">
                Simulação grátis, sem compromisso. Equipe entra em contato em até 2h úteis.
              </p>
              <a href="#simulador" className="btn-gold px-10 py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink inline-block">
                Simular Minha Economia
                <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </section>

        </main>

        {/* Footer */}
        <footer className="border-t border-line/50 bg-ink-soft py-12" role="contentinfo">
          <div className="shell flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-light text-cream">AUREN</span>
              <span className="font-display text-xl font-light text-gold">Studio</span>
            </div>
            <p className="text-sm text-muted-2 text-center md:text-left">© 2025 Auren Studio. SolarPrime é um projeto de demonstração de portfólio.</p>
            <div className="flex items-center gap-4">
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="WhatsApp"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.471.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.247-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.42.01-.644.078-.223.068-.482.14-.74.264-.257.124-.55.372-.74.74-.198.373-.43.885-.544 1.136-.104.25-.712.83-1.13 1.472-.42.645-.983 1.376-1.21 1.843-.233.472-.464.854-.772 1.062-.307.207-.788.5-.933.56-.143.06-.517.107-.863.12-.574.021-1.825-.46-2.348-1.165-.522-.704-.81-1.584-.876-1.834-.067-.25-.188-.516-.198-.534l-.624-3.607c-.047-.272-.187-.567-.43-.77-.243-.204-.527-.33-.86-.41-.332-.08-.71-.125-1.07-.125-.363 0-.73.045-1.08.12-.35.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075.72-.19.94-.33.22-.14.45-.33.64-.53.19-.2.38-.45.53-.74.15-.28.23-.58.26-.88.03-.27.02-.52.02-.77 0-.25-.01-.5-.02-.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075.72-.19.94-.33.22-.14.45-.33.64-.53.19-.2.38-.45.53-.74.15-.28.23-.58.26-.88.03-.27.02-.52.02-.77 0-.25-.01-.5-.02-.75z"/></svg></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="Instagram"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919-4.919-1.266-.058-1.644-.07-4.85-.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919-4.919-1.266-.058-1.644-.07-4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}