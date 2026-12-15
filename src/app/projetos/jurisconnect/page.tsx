import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Link from "next/link";
import { SITE, waLink } from "@/lib/site";
import { ArrowUpRight, Check, Shield, Clock, Sparkles } from "@/components/Icons";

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

const areas = [
  { name: "Trabalhista", icon: Shield, count: "247 advogados" },
  { name: "Cível & Contratos", icon: Check, count: "189 advogados" },
  { name: "Família & Sucessões", icon: Check, count: "156 advogados" },
  { name: "Tributário", icon: Shield, count: "98 advogados" },
  { name: "Empresarial", icon: Sparkles, count: "134 advogados" },
  { name: "Consumidor", icon: Check, count: "112 advogados" },
];

const benefits = [
  { icon: Sparkles, title: "Busca Inteligente", desc: "Filtros por área, região, faixa de valor e avaliações. Resultados em segundos." },
  { icon: Clock, title: "Agendamento Online", desc: "Escolha data/hora, pague a consulta e receba link da videochamada. Sem burocracia." },
  { icon: Shield, title: "Advogados Verificados", desc: "OAB ativa, antecedentes checados, especialidade comprovada. Transparência total." },
  { icon: Sparkles, title: "SaaS para Escritórios", desc: "Gestão de casos, faturamento, portal do cliente. White-label disponível." },
];

const steps = [
  { n: "01", title: "Busque sua área", desc: "Selecione o tipo de caso, cidade e faixa de investimento. Filtros avançados disponíveis." },
  { n: "02", title: "Compare advogados", desc: "Veja perfil, experiência, avaliações de clientes reais e valor da consulta inicial." },
  { n: "03", title: "Agende e pague", desc: "Escolha data/hora, pague via PIX/cartão. Receba link da reunião por WhatsApp/e-mail." },
  { n: "04", title: "Consulta online", desc: "Videochamada segura, gravação opcional. Advogado analisa documentos e orienta próximos passos." },
];

const faqs = [
  { q: "Como sei se o advogado é qualificado?", a: "Todos passam por verificação de OAB ativa, certificados de especialidade e checagem de antecedentes. Avaliações de clientes reais ficam visíveis no perfil." },
  { q: "Como funciona o pagamento?", a: "Você paga a consulta antecipado via PIX ou cartão (parcelado). O valor fica retido até a realização da reunião. Cancelamento grátis até 2h antes." },
  { q: "Posso contratar o advogado para o caso todo?", a: "Sim. Após a consulta, se quiser contratar, negocia honorários direto com o advogado. A plataforma facilita o contrato e pagamentos recorrentes." },
  { q: "E para escritórios? Como funciona o SaaS?", a: "Plano mensal por usuário. Inclui: gestão de processos, prazos, financeiro, portal do cliente, assinatura digital. White-label com sua marca. Teste grátis 14 dias." },
];

export default function JurisConnectPage() {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-ink text-cream font-body antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-500 focus:text-ink focus:rounded">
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
              <a href={waLink("Olá, AUREN! Tenho interesse no JurisConnect para meu escritório.")} target="_blank" rel="noopener noreferrer" className="btn-gold px-5 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-ink">
                Testar Grátis 14 Dias
              </a>
            </div>
          </nav>
        </header>

        <main id="main-content" className="pt-16">

          {/* Hero */}
          <section className="relative min-h-[90vh] flex items-center overflow-hidden" aria-labelledby="hero-title">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(99,102,241,0.08),transparent_70%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,#08080a_100%)] pointer-events-none" />

            <div className="shell relative z-10 py-20 lg:py-32">
              <div className="max-w-4xl mx-auto text-center">
                <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium uppercase tracking-[0.2em] mb-6">
                  Legaltech · 1000+ advogados verificados
                </span>

                <h1 id="hero-title" className="font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[0.88] tracking-tight text-cream mb-6">
                  JurisConnect
                  <br />
                  <span className="italic text-gradient-indigo">Advocacia</span>
                  <br />
                  <span className="text-cream/90">ao seu alcance</span>
                </h1>

                <p className="text-lg sm:text-xl text-cream/70 max-w-2xl mx-auto mb-10 leading-relaxed">
                  Encontre o advogado certo com <strong className="text-indigo-300">filtros inteligentes</strong>,
                  agende online e pague seguro. <strong className="text-indigo-300">1000+ advogados</strong> verificados.
                  SaaS completo para escritórios.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                  <a href="#busca" className="btn-gold px-8 py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink w-full sm:w-auto">
                    Buscar Advogado
                    <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
                  </a>
                  <a href="#escritorios" className="border border-line text-cream hover:border-indigo-400 hover:text-indigo-300 px-8 py-4 text-base font-medium uppercase tracking-[0.14em] rounded-full w-full sm:w-auto transition-colors">
                    SaaS para Escritórios
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
                  <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-indigo-400" /> OAB verificada</div>
                  <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-indigo-400" /> Agendamento 24/7</div>
                  <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-indigo-400" /> SaaS white-label</div>
                  <div className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Avaliações reais</div>
                </div>
              </div>
            </div>
          </section>

          {/* Busca */}
          <section id="busca" className="py-20 sm:py-28 bg-ink-soft" aria-labelledby="busca-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-12">
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Encontre seu advogado
                </span>
                <h2 id="busca-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Busca inteligente por <span className="italic text-gradient-indigo">área, região e orçamento</span>
                </h2>
                <p className="text-cream/60 text-base">Filtros precisos. Resultados em segundos. Perfis completos com avaliações.</p>
              </header>

              <form action={waLink("Olá, AUREN! Busco advogado na área de ")} method="GET" target="_blank" rel="noopener noreferrer" className="max-w-3xl mx-auto space-y-6 bg-ink/50 border border-line/50 rounded-2xl p-6 sm:p-8">
                <input type="hidden" name="text" value="Olá, AUREN! Busco advogado na área de " />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="area" className="block text-sm font-medium text-cream/80 mb-2">Área do Direito <span className="text-indigo-400" aria-hidden="true">*</span></label>
                    <select id="area" name="area" className="field w-full" required aria-required="true">
                      <option value="">Selecione a área</option>
                      <option value="Trabalhista">Trabalhista</option>
                      <option value="Cível & Contratos">Cível & Contratos</option>
                      <option value="Família & Sucessões">Família & Sucessões</option>
                      <option value="Tributário">Tributário</option>
                      <option value="Empresarial">Empresarial</option>
                      <option value="Consumidor">Consumidor</option>
                      <option value="Penal">Penal</option>
                      <option value="Previdenciário">Previdenciário</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cidade" className="block text-sm font-medium text-cream/80 mb-2">Cidade / Região <span className="text-indigo-400" aria-hidden="true">*</span></label>
                    <input type="text" id="cidade" name="cidade" placeholder="Ex: São Paulo, SP" className="field w-full" required aria-required="true" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="orcamento" className="block text-sm font-medium text-cream/80 mb-2">Faixa de investimento (consulta inicial)</label>
                    <select id="orcamento" name="orcamento" className="field w-full">
                      <option value="">Qualquer valor</option>
                      <option value="ate100">Até R$ 100</option>
                      <option value="100-300">R$ 100 - R$ 300</option>
                      <option value="300-600">R$ 300 - R$ 600</option>
                      <option value="acima600">Acima de R$ 600</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="modalidade" className="block text-sm font-medium text-cream/80 mb-2">Modalidade</label>
                    <select id="modalidade" name="modalidade" className="field w-full">
                      <option value="online">Online (videochamada)</option>
                      <option value="presencial">Presencial</option>
                      <option value="ambas">Tanto faz</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-cream/80 mb-2">Seu nome</label>
                  <input type="text" id="nome" name="nome" placeholder="Como devemos te chamar?" className="field w-full" />
                </div>
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-cream/80 mb-2">WhatsApp com DDD <span className="text-indigo-400" aria-hidden="true">*</span></label>
                  <input type="tel" id="whatsapp" name="whatsapp" placeholder="(11) 99999-9999" className="field w-full" required aria-required="true" />
                </div>
                <button type="submit" className="btn-gold w-full py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink">
                  Buscar Advogados no WhatsApp
                  <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
                </button>
                <p className="text-xs text-muted-2 text-center">Busca gratuita. Resultados mostram apenas advogados com OAB ativa e verificada.</p>
              </form>
            </div>
          </section>

          {/* Áreas de atuação */}
          <section id="areas" className="py-20 sm:py-28" aria-labelledby="areas-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Especialidades
                </span>
                <h2 id="areas-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Principais áreas com <span className="italic text-gradient-indigo">advogados disponíveis</span>
                </h2>
              </header>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
                {areas.map((a, i) => (
                  <Link key={a.name} href="#busca" className="group relative p-6 sm:p-8 rounded-2xl border border-line/50 bg-ink/50 hover:border-indigo-500/30 hover:bg-ink transition-all duration-500">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 mb-5 group-hover:bg-indigo-500/20 transition-colors">
                        <a.icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-light text-cream mb-2">{a.name}</h3>
                      <p className="text-cream/60 text-sm">{a.count}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Benefícios */}
          <section className="py-20 sm:py-28 bg-ink-soft" aria-labelledby="beneficios-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Por que JurisConnect
                </span>
                <h2 id="beneficios-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Quatro pilares para <span className="italic text-gradient-indigo">acesso à justiça</span>
                </h2>
                <p className="text-cream/60 text-base">Tecnologia a serviço do direito. Transparência, agilidade e segurança.</p>
              </header>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
                {benefits.map((b, i) => (
                  <article key={b.title} className="relative p-6 sm:p-8 rounded-2xl border border-line/50 bg-ink/50 hover:border-indigo-500/30 hover:bg-ink transition-all duration-500" style={{ transitionDelay: `${i * 100}ms` }}>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 mb-5 group-hover:bg-indigo-500/20 transition-colors">
                        <b.icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-2xl font-light text-cream mb-3">{b.title}</h3>
                      <p className="text-cream/60 leading-relaxed">{b.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Como funciona */}
          <section className="py-20 sm:py-28" aria-labelledby="como-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Processo simples
                </span>
                <h2 id="como-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Do problema à <span className="italic text-gradient-indigo">solução</span> em 4 passos
                </h2>
              </header>

              <div className="max-w-5xl mx-auto">
                <ol className="space-y-8" role="list">
                  {steps.map((s, i) => (
                    <li key={s.n} className="relative flex gap-6 group">
                      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400 font-display text-xl font-light group-hover:bg-indigo-500/20 transition-colors">
                        {s.n}
                      </div>
                      <div className="flex-1 pt-1">
                        <h3 className="font-display text-xl font-light text-cream mb-2">{s.title}</h3>
                        <p className="text-cream/70 leading-relaxed">{s.desc}</p>
                      </div>
                      {i < steps.length - 1 && (
                        <div className="absolute left-6 top-12 bottom-0 w-px bg-gradient-to-b from-indigo-500/30 to-transparent" aria-hidden="true" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* SaaS para Escritórios */}
          <section id="escritorios" className="py-20 sm:py-28 relative overflow-hidden" aria-labelledby="saas-title">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(99,102,241,0.06),transparent_70%)] pointer-events-none" />
            <div className="shell relative z-10">
              <div className="grid gap-12 lg:grid-cols-2 items-center">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                    Para escritórios
                  </span>
                  <h2 id="saas-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-6">
                    JurisConnect <span className="italic text-gradient-indigo">SaaS</span>
                    <br />
                    <span className="text-cream/90">Gestão completa do seu escritório</span>
                  </h2>
                  <p className="text-cream/60 text-lg mb-8">
                    Gestão de processos, prazos, financeiro, portal do cliente e assinatura digital.
                    White-label com sua marca. Teste grátis 14 dias.
                  </p>
                  <ul className="space-y-4 mb-8" role="list">
                    {[
                      "Gestão de processos e prazos (CNJ/TJ)",
                      "Financeiro: honorários, repasses, comissões",
                      "Portal do cliente com área logada",
                      "Assinatura digital integrada (ICP-Brasil)",
                      "Relatórios gerenciais e BI",
                      "White-label: sua marca, seu domínio",
                    ].map((f, i) => (
                      <li key={i} className="flex items-center gap-3 text-cream/80">
                        <Check className="h-5 w-5 text-indigo-400 flex-shrink-0" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={waLink("Olá, AUREN! Quero testar o JurisConnect SaaS para meu escritório.")} target="_blank" rel="noopener noreferrer" className="btn-gold px-8 py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink inline-block">
                    Testar 14 Dias Grátis
                    <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
                <div className="relative aspect-video rounded-2xl border border-indigo-500/20 bg-ink/50 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-muted">
                    <div className="text-center p-8">
                      <Sparkles className="h-16 w-16 mx-auto mb-4 text-indigo-400/50" />
                      <p className="font-display text-xl font-light text-cream mb-2">Dashboard do Escritório</p>
                      <p className="text-cream/50">Preview interativo disponível no trial</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-20 sm:py-28 bg-ink-soft" aria-labelledby="faq-title">
            <div className="shell max-w-3xl mx-auto">
              <header className="text-center mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Dúvidas frequentes
                </span>
                <h2 id="faq-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Tudo sobre o <span className="italic text-gradient-indigo">JurisConnect</span>
                </h2>
              </header>

              <dl className="space-y-4" role="list">
                {faqs.map((f, i) => (
                  <details key={i} className="border border-line/50 rounded-xl overflow-hidden group">
                    <summary className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer list-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-ink ::-webkit-details-marker {display: none;}">
                      <span className="font-display text-xl font-light text-cream">{f.q}</span>
                      <Sparkles className="h-5 w-5 text-indigo-400 flex-shrink-0 group-open:rotate-180 transition-transform duration-300" aria-hidden="true" />
                    </summary>
                    <dd className="px-6 pb-5 text-cream/70 leading-relaxed">{f.a}</dd>
                  </details>
                ))}
              </dl>
            </div>
          </section>

          {/* CTA Final */}
          <section className="py-20 sm:py-28 relative overflow-hidden" aria-labelledby="cta-title">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(99,102,241,0.06),transparent_70%)] pointer-events-none" />
            <div className="shell relative z-10 text-center">
              <h2 id="cta-title" className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-cream mb-6">
                Encontre seu advogado <span className="italic text-gradient-indigo">hoje mesmo</span>
              </h2>
              <p className="text-cream/60 text-lg max-w-xl mx-auto mb-10">
                Busca grátis, advogados verificados, agendamento online. Comece agora.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#busca" className="btn-gold px-10 py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink w-full sm:w-auto">
                  Buscar Advogado
                  <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
                </a>
                <a href="#escritorios" className="border border-line text-cream hover:border-indigo-400 hover:text-indigo-300 px-10 py-4 text-base font-medium uppercase tracking-[0.14em] rounded-full w-full sm:w-auto transition-colors">
                  SaaS para Escritórios
                </a>
              </div>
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
            <p className="text-sm text-muted-2 text-center md:text-left">© 2025 Auren Studio. JurisConnect é um projeto de demonstração de portfólio.</p>
            <div className="flex items-center gap-4">
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="WhatsApp"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.471.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.247-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.42.01-.644.078-.223.068-.482.14-.74.264-.257.124-.55.372-.74.74-.198.373-.43.885-.544 1.136-.104.25-.712.83-1.13 1.472-.42.645-.983 1.376-1.21 1.843-.233.472-.464.854-.772 1.062-.307.207-.788.5-.933.56-.143.06-.517.107-.863.12-.574.021-1.825-.46-2.348-1.165-.522-.704-.81-1.584-.876-1.834-.067-.25-.188-.516-.198-.534l-.624-3.607c-.047-.272-.187-.567-.43-.77-.243-.204-.527-.33-.86-.41-.332-.08-.71-.125-1.07-.125-.363 0-.73.045-1.08.12-.35.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75z"/></svg></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="Instagram"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919-4.919-1.266-.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919-4.919-1.266-.058-1.644.07-4.85.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="Instagram"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.149-3.225-1.664-4.771-4.919-4.919-1.266-.058-1.644.07-4.85.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}