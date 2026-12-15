"use client";

import { Cormorant_Garamond, Inter } from "next/font/google";
import Link from "next/link";
import { SITE, waLink } from "@/lib/site";
import { ArrowUpRight, Check, Home, Building, Truck, Shield, Sparkles, MapPin, Calendar, Hammer, FileText } from "@/components/Icons";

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

const services = [
  { icon: Home, title: "Residencial Alto Padrão", desc: "Casas de alto padrão, do projeto à entrega. Arquitetura contemporânea, acabamentos premium, automação residencial." },
  { icon: Building, title: "Comercial & Corporativo", desc: "Escritórios, lojas, galpões logísticos. Obra rápida, normas técnicas, entrega no prazo." },
  { icon: Hammer, title: "Reformas & Retrofits", desc: "Modernização de imóveis, reforço estrutural, adequação NR-10/NR-12, acessibilidade." },
  { icon: FileText, title: "Gestão & Acompanhamento", desc: "Orçamento detalhado, cronograma físico-financeiro, relatórios semanais, app do cliente." },
];

const projects = [
  { name: "Residencial Vale Verde", type: "Residencial 450m²", location: "Alphaville - SP", year: "2024", image: "/portfolio/casaverde-1.jpg" },
  { name: "Edifício Corporate Tower", type: "Comercial 12 andares", location: "Faria Lima - SP", year: "2023", image: "/portfolio/casaverde-2.jpg" },
  { name: "Shopping Jardim Sul", type: "Comercial 5.000m²", location: "Campinas - SP", year: "2022", image: "/portfolio/casaverde-3.jpg" },
  { name: "Residência Horizon", type: "Residencial 600m²", location: "Jundiaí - SP", year: "2024", image: "/portfolio/casaverde-4.jpg" },
];

const values = [
  { icon: Shield, title: "Qualidade Garantida", desc: "Normas ABNT, ISO 9001, PBQP-H Nível A. Garantia 5 anos estrutura, 1 ano acabamentos." },
  { icon: Calendar, title: "Prazo Cumprido", desc: "Cronograma físico-financeiro com marcos claros. Multa contratual por atraso injustificado." },
  { icon: Truck, title: "Logística Própria", desc: "Frota própria, central de concreto, estoque estratégico. Zero dependência de terceiros críticos." },
  { icon: Sparkles, title: "Tecnologia na Obra", desc: "BIM 4D, drones para medição, app do cliente com fotos diárias, relatórios automáticos." },
];

const faqs = [
  { q: "Qual o prazo médio de uma residência 400m²?", a: "8 a 12 meses da fundação à entrega, dependendo da complexidade. Cronograma detalhado apresentado na assinatura." },
  { q: "Como funciona o pagamento?", a: "Entrada 20% na assinatura, parcelas mensais conforme medição (cronograma físico-financeiro). Saldo 10% na entrega das chaves." },
  { q: "Vocês fazem o projeto arquitetônico?", a: "Temos parceria com escritórios de arquitetura premiados. Podemos indicar ou trabalhar com seu arquiteto." },
  { q: "Como acompanho a obra?", a: "App exclusivo do cliente: fotos diárias, relatórios semanais, medições, documentos, chat direto com engenheiro responsável." },
];

export default function CasaVerdePage() {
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
              <a href={waLink("Olá, AUREN! Tenho interesse em construir com a Casa Verde Construtora.")} target="_blank" rel="noopener noreferrer" className="btn-gold px-5 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-ink">
                Solicitar Orçamento
              </a>
            </div>
          </nav>
        </header>

        <main id="main-content" className="pt-16">

          {/* Hero */}
          <section className="relative min-h-[90vh] flex items-center overflow-hidden" aria-labelledby="hero-title">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(217,119,6,0.08),transparent_70%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,#08080a_100%)] pointer-events-none" />

            <div className="shell relative z-10 py-20 lg:py-32">
              <div className="max-w-4xl mx-auto text-center">
                <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium uppercase tracking-[0.2em] mb-6">
                  25 anos · 1.200+ obras entregues
                </span>

                <h1 id="hero-title" className="font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[0.88] tracking-tight text-cream mb-6">
                  Casa Verde
                  <br />
                  <span className="italic text-gradient-amber">Construtora</span>
                  <br />
                  <span className="text-cream/90">que constrói confiança</span>
                </h1>

                <p className="text-lg sm:text-xl text-cream/70 max-w-2xl mx-auto mb-10 leading-relaxed">
                  25 anos transformando sonhos em <strong className="text-amber-300">concreto e aço</strong>.
                  Residencial alto padrão, comercial e reformas. Gestão transparente, prazo cumprido, qualidade certificada.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                  <a href="#orcamento" className="btn-gold px-8 py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink w-full sm:w-auto">
                    Solicitar Orçamento
                    <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
                  </a>
                  <a href="#obras" className="border border-line text-cream hover:border-amber-400 hover:text-amber-300 px-8 py-4 text-base font-medium uppercase tracking-[0.14em] rounded-full w-full sm:w-auto transition-colors">
                    Ver Obras Entregues
                  </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto mb-16">
                  <div className="text-center p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                    <p className="font-display text-3xl sm:text-4xl font-light text-amber-400">25</p>
                    <p className="text-xs text-muted uppercase tracking-[0.15em]">Anos de Mercado</p>
                  </div>
                  <div className="text-center p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                    <p className="font-display text-3xl sm:text-4xl font-light text-amber-400">1.200+</p>
                    <p className="text-xs text-muted uppercase tracking-[0.15em]">Obras Entregues</p>
                  </div>
                  <div className="text-center p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                    <p className="font-display text-3xl sm:text-4xl font-light text-amber-400">5</p>
                    <p className="text-xs text-muted uppercase tracking-[0.15em]">Anos Garantia Estrutura</p>
                  </div>
                  <div className="text-center p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                    <p className="font-display text-3xl sm:text-4xl font-light text-amber-400">98%</p>
                    <p className="text-xs text-muted uppercase tracking-[0.15em]">Clientes Satisfeitos</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Serviços */}
          <section className="py-20 sm:py-28 bg-ink-soft" aria-labelledby="servicos-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  O que fazemos
                </span>
                <h2 id="servicos-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Especialistas em <span className="italic text-gradient-amber">construção completa</span>
                </h2>
                <p className="text-cream/60 text-base">Do terreno à chave na mão. Gestão integrada, tecnologia BIM, qualidade certificada.</p>
              </header>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
                {services.map((s, i) => (
                  <article key={s.title} className="relative p-6 sm:p-8 rounded-2xl border border-line/50 bg-ink/50 hover:border-amber-500/30 hover:bg-ink transition-all duration-500" style={{ transitionDelay: `${i * 100}ms` }}>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 mb-5 group-hover:bg-amber-500/20 transition-colors">
                        <s.icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-light text-cream mb-3">{s.title}</h3>
                      <p className="text-cream/60 leading-relaxed">{s.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Obras Entregues */}
          <section id="obras" className="py-20 sm:py-28" aria-labelledby="obras-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Portfólio
                </span>
                <h2 id="obras-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Obras que <span className="italic text-gradient-amber">falam por si</span>
                </h2>
                <p className="text-cream/60 text-base">Seleção de projetos recentes. 1.200+ obras em 25 anos de história.</p>
              </header>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto">
                {projects.map((p, i) => (
                  <article key={p.name} className="relative group overflow-hidden rounded-2xl border border-line/50 bg-ink/50">
                    <div className="aspect-video relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-amber-500/5" />
                      <div className="absolute inset-0 flex items-center justify-center text-muted">
                        <div className="text-center p-8">
                          <MapPin className="h-12 w-12 mx-auto mb-3 text-amber-400/50" />
                          <p className="font-display text-lg font-light text-cream mb-1">{p.name}</p>
                          <p className="text-sm text-muted">{p.type} · {p.location}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-light text-cream mb-2">{p.name}</h3>
                      <div className="flex flex-wrap gap-3 text-sm text-muted mb-4">
                        <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400">{p.type}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {p.location}</span>
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {p.year}</span>
                      </div>
                      <button className="btn-gold w-full py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                        Ver Detalhes da Obra
                        <ArrowUpRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="text-center mt-12">
                <a href={waLink("Olá, AUREN! Quero ver mais obras da Casa Verde Construtora.")} target="_blank" rel="noopener noreferrer" className="border border-line text-cream hover:border-amber-400 hover:text-amber-300 px-8 py-4 text-base font-medium uppercase tracking-[0.14em] rounded-full transition-colors inline-block">
                  Ver Todas as 1.200+ Obras
                </a>
              </div>
            </div>
          </section>

          {/* Diferenciais */}
          <section className="py-20 sm:py-28 bg-ink-soft" aria-labelledby="diferenciais-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Por que Casa Verde
                </span>
                <h2 id="diferenciais-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Quatro pilares da <span className="italic text-gradient-amber">construção de confiança</span>
                </h2>
                <p className="text-cream/60 text-base">Não construímos apenas paredes. Construímos relações de longo prazo.</p>
              </header>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
                {values.map((v, i) => (
                  <article key={v.title} className="relative p-6 sm:p-8 rounded-2xl border border-line/50 bg-ink/50 hover:border-amber-500/30 hover:bg-ink transition-all duration-500" style={{ transitionDelay: `${i * 100}ms` }}>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 mb-5 group-hover:bg-amber-500/20 transition-colors">
                        <v.icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-light text-cream mb-3">{v.title}</h3>
                      <p className="text-cream/60 leading-relaxed">{v.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Processo */}
          <section className="py-20 sm:py-28" aria-labelledby="processo-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Como trabalhamos
                </span>
                <h2 id="processo-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Do orçamento à <span className="italic text-gradient-amber">chave na mão</span>
                </h2>
              </header>

              <div className="max-w-5xl mx-auto">
                <ol className="space-y-8" role="list">
                  {[
                    { n: "01", title: "Orçamento & Estudo", desc: "Visita técnica, estudo de viabilidade, orçamento detalhado por etapas, cronograma preliminar." },
                    { n: "02", title: "Projetos & Licenças", desc: "Projetos executivos (arquitetônico, estrutural, instalações), aprovação prefeitura/Corpo de Bombeiros." },
                    { n: "03", title: "Fundação & Estrutura", desc: "Escavação, fundação, pilares, vigas, lajes. Controle tecnológico do concreto (slump, cilindros)." },
                    { n: "04", title: "Vedação & Instalações", desc: "Alvenaria, drywall, elétrica, hidráulica, HVAC, automação. Testes de estanqueidade e continuidade." },
                    { n: "05", title: "Acabamentos & Entrega", desc: "Pisos, revestimentos, pintura, esquadrias, marcenaria. Vistoria final, manual do proprietário, chave na mão." },
                  ].map((s, i) => (
                    <li key={s.n} className="relative flex gap-6 group">
                      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-amber-500/10 text-amber-400 font-display text-xl font-light group-hover:bg-amber-500/20 transition-colors">
                        {s.n}
                      </div>
                      <div className="flex-1 pt-1">
                        <h3 className="font-display text-xl font-light text-cream mb-2">{s.title}</h3>
                        <p className="text-cream/70 leading-relaxed">{s.desc}</p>
                      </div>
                      {i < 4 && (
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
                  Tudo sobre <span className="italic text-gradient-amber">construção conosco</span>
                </h2>
              </header>

              <dl className="space-y-4" role="list">
                {faqs.map((f, i) => (
                  <div key={i} className="border border-line/50 rounded-xl overflow-hidden">
                    <dt>
                      <button className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-ink" aria-expanded="false">
                        <span className="font-display text-xl font-light text-cream">{f.q}</span>
                        <Sparkles className="h-5 w-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                      </button>
                    </dt>
                    <dd className="px-6 pb-5 text-cream/70 leading-relaxed">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* CTA Final */}
          <section id="orcamento" className="py-20 sm:py-28 relative overflow-hidden" aria-labelledby="cta-title">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(217,119,6,0.06),transparent_70%)] pointer-events-none" />
            <div className="shell relative z-10 text-center">
              <h2 id="cta-title" className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-cream mb-6">
                Vamos construir <span className="italic text-gradient-amber">seu projeto</span>?
              </h2>
              <p className="text-cream/60 text-lg max-w-xl mx-auto mb-10">
                Orçamento sem compromisso. Visita técnica grátis. 25 anos de experiência ao seu lado.
              </p>
              <a href={waLink("Olá, AUREN! Quero orçamento para minha obra com a Casa Verde Construtora.")} target="_blank" rel="noopener noreferrer" className="btn-gold px-10 py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink inline-block">
                Solicitar Orçamento Grátis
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
            <p className="text-sm text-muted-2 text-center md:text-left">© 2025 Auren Studio. Casa Verde Construtora é um projeto de demonstração de portfólio.</p>
            <div className="flex items-center gap-4">
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="WhatsApp"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.471.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.247-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.42.01-.644.078-.223.068-.482.14-.74.264-.257.124-.55.372-.74.74-.198.373-.43.885-.544 1.136-.104.25-.712.83-1.13 1.472-.42.645-.983 1.376-1.21 1.843-.233.472-.464.854-.772 1.062-.307.207-.788.5-.933.56-.143.06-.517.107-.863.12-.574.021-1.825-.46-2.348-1.165-.522-.704-.81-1.584-.876-1.834-.067-.25-.188-.516-.198-.534l-.624-3.607c-.047-.272-.187-.567-.43-.77-.243-.204-.527-.33-.86-.41-.332-.08-.71-.125-1.07-.125-.363 0-.73.045-1.08.12-.35.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75z"/></svg></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="Instagram"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919-4.919-1.266-.058-1.644-.07-4.85-.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919-4.919-1.266-.058-1.644-.07-4.85-.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919-4.919-1.266-.058-1.644-.07-4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="Instagram"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919-4.919-1.266-.058-1.644-.07-4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}