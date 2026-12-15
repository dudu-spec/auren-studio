import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Link from "next/link";
import { SITE, waLink } from "@/lib/site";
import { ArrowUpRight, Check, Sparkles, Brain, Shield, Truck } from "@/components/Icons";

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
  title: "NeuroBoost | Suplemento Nootrópico Premium para Foco e Memória",
  description: "Potencialize seu cérebro com NeuroBoost: fórmula científica com 12 ativos nootrópicos. Foco laser, memória afiada, energia sustentável. 30 dias de garantia.",
  openGraph: {
    title: "NeuroBoost | Suplemento Nootrópico Premium",
    description: "Foco laser, memória afiada, energia sustentável. 12 ativos científicos. 30 dias de garantia.",
    type: "website",
    images: [{ url: "/og-neuroboost.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

const benefits = [
  { icon: Brain, title: "Foco Laser", desc: "Bacopa Monnieri + Citicolina para atenção sustentada por horas." },
  { icon: Sparkles, title: "Memória Afiada", desc: "Huperzina A + Fosfatidilserina otimizam recall e retenção." },
  { icon: Shield, title: "Energia Limpa", desc: "L-Teanina + Cafeína microencapsulada: alerta sem ansiedade." },
  { icon: Truck, title: "Neuroproteção", desc: "Complexo B metilado + Antioxidantes para saúde cerebral longa." },
];

const ingredients = [
  "Bacopa Monnieri 300mg (50% bacosídeos)",
  "Citicolina (CDP-Colina) 250mg",
  "Huperzina A 200mcg",
  "Fosfatidilserina 100mg",
  "L-Teanina 200mg (Suntheanine®)",
  "Cafeína 100mg (microencapsulada)",
  "Complexo B Metilado (B6, B9, B12)",
  "Rhodiola Rosea 150mg (3% rosavinas)",
  "Ginkgo Biloba 120mg (24% flavonoglicosídeos)",
  "N-Acetil L-Tirosina 300mg",
  "Alpha-GPC 150mg (50%)",
  "Vitamina D3 2000 UI + K2",
];

const faqs = [
  {
    q: "Quando vou sentir os efeitos?",
    a: "A cafeína + L-teanina agem em 30-45 min. Bacopa e Citicolina acumulam benefícios em 2-4 semanas de uso contínuo.",
  },
  {
    q: "Tem efeitos colaterais?",
    a: "Fórmula limpa: sem glúten, lactose, soja, corantes artificiais. A cafeína microencapsulada reduz desconforto gástrico. Consulte seu médico se gestante, lactante ou em tratamento.",
  },
  {
    q: "Como tomar?",
    a: "2 cápsulas pela manhã com água, preferencialmente com alimento. Não exceda 2 cápsulas/dia. Ciclos de 3 meses ON / 1 mês OFF recomendados.",
  },
  {
    q: "E se não funcionar pra mim?",
    a: "Garantia de 30 dias. Se não notar melhora, devolvemos 100% do valor — sem burocracia. Basta entrar em contato pelo WhatsApp.",
  },
];

export default function NeuroBoostPage() {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-ink text-cream font-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-gold focus:text-ink focus:rounded"
        >
          Pular para o conteúdo principal
        </a>

        {/* Navbar simplificada */}
        <header className="fixed top-0 left-0 right-0 z-40 bg-ink/95 backdrop-blur border-b border-line/50">
          <nav className="shell flex h-16 items-center justify-between" aria-label="Navegação principal">
            <Link href="/" className="flex items-center gap-2" aria-label="AUREN - Home">
              <span className="font-display text-xl font-light text-cream">AUREN</span>
              <span className="font-display text-xl font-light text-gold">Studio</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="https://auren-studio-one.vercel.app" className="text-sm text-muted hover:text-gold transition">Voltar ao Studio</Link>
              <a
                href={waLink("Olá, AUREN! Tenho interesse no NeuroBoost e gostaria de mais informações.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-5 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-ink"
              >
                Falar no WhatsApp
              </a>
            </div>
          </nav>
        </header>

        <main id="main-content" className="pt-16">

          {/* Hero */}
          <section className="relative min-h-[90vh] flex items-center overflow-hidden" aria-labelledby="hero-title">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.08),transparent_70%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,#08080a_100%)] pointer-events-none" />

            <div className="shell relative z-10 py-20 lg:py-32">
              <div className="max-w-4xl mx-auto text-center">
                <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em] mb-6">
                  Lançamento 2025 · Edição Limitada
                </span>

                <h1 id="hero-title" className="font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[0.88] tracking-tight text-cream mb-6">
                  NeuroBoost
                  <br />
                  <span className="italic text-gradient-emerald">Performance Cognitiva</span>
                  <br />
                  <span className="text-cream/90">no nível máximo</span>
                </h1>

                <p className="text-lg sm:text-xl text-cream/70 max-w-2xl mx-auto mb-10 leading-relaxed">
                  Fórmula científica com <strong className="text-emerald-300">12 ativos nootrópicos</strong> em doses clínicas.
                  Foco laser, memória afiada, energia sustentável — sem ansiedade, sem crash.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                  <a
                    href="#comprar"
                    className="btn-gold px-8 py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink w-full sm:w-auto"
                  >
                    Garantir Meu NeuroBoost
                    <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
                  </a>
                  <a
                    href="#ingredientes"
                    className="border border-line text-cream hover:border-emerald-400 hover:text-emerald-300 px-8 py-4 text-base font-medium uppercase tracking-[0.14em] rounded-full w-full sm:w-auto transition-colors"
                  >
                    Ver a Fórmula Completa
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
                  <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-emerald-400" /> 30 dias garantia</div>
                  <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-emerald-400" /> Frete grátis BR</div>
                  <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-emerald-400" /> 12 ativos premium</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
              <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </div>
          </section>

          {/* Benefícios */}
          <section id="beneficios" className="py-20 sm:py-28 bg-ink-soft" aria-labelledby="beneficios-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Por que funciona
                </span>
                <h2 id="beneficios-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Quatro pilares para <span className="italic text-gradient-emerald">performance real</span>
                </h2>
                <p className="text-cream/60 text-base">Cada ativo foi escolhido por evidência clínica e sinergia. Nada de "pixie dust" — doses que importam.</p>
              </header>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {benefits.map((b, i) => (
                  <article
                    key={b.title}
                    className="group relative p-6 sm:p-8 rounded-2xl border border-line/50 bg-ink/50 hover:border-emerald-500/30 hover:bg-ink transition-all duration-500"
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 mb-5 group-hover:bg-emerald-500/20 transition-colors">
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

          {/* Ingredientes */}
          <section id="ingredientes" className="py-20 sm:py-28" aria-labelledby="ingredientes-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Transparência total
                </span>
                <h2 id="ingredientes-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  A fórmula — <span className="italic text-gradient-emerald">sem segredos</span>
                </h2>
                <p className="text-cream/60 text-base">Cada cápsula entrega doses clínicas. Sem proprietary blends, sem pixie dust. O que está no rótulo está na cápsula.</p>
              </header>

              <div className="max-w-3xl mx-auto">
                <ul className="space-y-3" role="list" aria-label="Ingredientes ativos">
                  {ingredients.map((ing, i) => (
                    <li key={ing} className="group flex items-center gap-4 p-4 rounded-xl border border-line/50 bg-ink/50 hover:border-emerald-500/30 hover:bg-ink transition-all duration-300">
                      <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium group-hover:bg-emerald-500/20 transition-colors">
                        {i + 1}
                      </span>
                      <span className="text-cream/90 text-base">{ing}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-12 p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
                  <h3 className="font-display text-xl font-light text-emerald-300 mb-3 flex items-center gap-2">
                    <Sparkles className="h-5 w-5" /> Qualidade que você confia
                  </h3>
                  <ul className="grid gap-3 sm:grid-cols-2 text-sm text-cream/70" role="list">
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400" /> Produzido no Brasil (ANVISA)</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400" /> Matérias-primas importadas certificadas</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400" /> Testes de pureza por lote (HPLC)</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400" /> Livre de contaminantes e metais pesados</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Prova Social */}
          <section className="py-20 sm:py-28 bg-ink-soft" aria-labelledby="depoimentos-title">
            <div className="shell">
              <header className="text-center max-w-2xl mx-auto mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Resultados reais
                </span>
                <h2 id="depoimentos-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Quem usa, <span className="italic text-gradient-emerald">recomenda</span>
                </h2>
              </header>

              <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
                {[
                  { name: "Rafael M.", role: "Dev Sênior · São Paulo", text: "Finalmente um nootrópico que entrega. Foco de 4h seguidas no deep work sem aquela ansiedade de café. O sono não é afetado." },
                  { name: "Carla S.", role: "Médica Residente · Belo Horizonte", text: "Plantões de 24h ficaram gerenciáveis. A clareza mental no final do turno é real. Já recomendei pra toda a turma." },
                  { name: "Lucas P.", role: "Founder SaaS · Florianópolis", text: "Testei vários stacks. NeuroBoost é o único com doses clínicas reais e transparência total. Virou item obrigatório no meu stack." },
                ].map((d, i) => (
                  <article key={d.name} className="relative p-6 sm:p-8 rounded-2xl border border-line/50 bg-ink/50">
                    <div className="absolute top-4 right-4 text-emerald-400/20" aria-hidden="true">
                      <Sparkles className="h-12 w-12" />
                    </div>
                    <p className="text-cream/80 leading-relaxed mb-6 relative z-10">"{d.text}"</p>
                    <div className="flex items-center gap-3 relative z-10">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center">
                        <span className="font-display text-lg font-light text-emerald-300">{d.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-cream">{d.name}</p>
                        <p className="text-xs text-muted">{d.role}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="py-20 sm:py-28" aria-labelledby="faq-title">
            <div className="shell max-w-3xl mx-auto">
              <header className="text-center mb-16">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  Dúvidas frequentes
                </span>
                <h2 id="faq-title" className="font-display text-4xl sm:text-5xl font-light text-cream mb-4">
                  Tudo o que você precisa <span className="italic text-gradient-emerald">saber</span>
                </h2>
              </header>

              <dl className="space-y-4" role="list">
                {faqs.map((f, i) => (
                  <div key={i} className="border border-line/50 rounded-xl overflow-hidden">
                    <dt>
                      <button
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-ink"
                        aria-expanded="false"
                      >
                        <span className="font-display text-xl font-light text-cream">{f.q}</span>
                        <Sparkles className="h-5 w-5 text-emerald-400 flex-shrink-0" aria-hidden="true" />
                      </button>
                    </dt>
                    <dd className="px-6 pb-5 text-cream/70 leading-relaxed">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* CTA Final */}
          <section id="comprar" className="py-20 sm:py-28 relative overflow-hidden" aria-labelledby="cta-title">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(16,185,129,0.06),transparent_70%)] pointer-events-none" />
            <div className="shell relative z-10 text-center">
              <h2 id="cta-title" className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-cream mb-6">
                Pronto para <span className="italic text-gradient-emerald">desbloquear</span> seu potencial?
              </h2>
              <p className="text-cream/60 text-lg max-w-xl mx-auto mb-10">
                30 dias de garantia. Frete grátis para todo Brasil. Resultados ou seu dinheiro de volta.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={waLink("Olá, AUREN! Quero comprar o NeuroBoost. Me passam as opções de kit e frete?")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-10 py-4 text-base font-semibold uppercase tracking-[0.14em] text-ink w-full sm:w-auto"
                >
                  Comprar Agora no WhatsApp
                  <ArrowUpRight className="inline-block ml-2 h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="#ingredientes"
                  className="border border-line text-cream hover:border-emerald-400 hover:text-emerald-300 px-10 py-4 text-base font-medium uppercase tracking-[0.14em] rounded-full w-full sm:w-auto transition-colors"
                >
                  Ver Fórmula Completa
                </a>
              </div>

              <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
                <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-emerald-400" /> Pagamento seguro</div>
                <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-emerald-400" /> Envio 24h úteis</div>
                <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-emerald-400" /> Suporte humanizado</div>
              </div>
            </div>
          </section>

        </main>

        {/* Footer simplificado */}
        <footer className="border-t border-line/50 bg-ink-soft py-12" role="contentinfo">
          <div className="shell flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-light text-cream">AUREN</span>
              <span className="font-display text-xl font-light text-gold">Studio</span>
            </div>
            <p className="text-sm text-muted-2 text-center md:text-left">
              © 2025 Auren Studio. NeuroBoost é um projeto de demonstração de portfólio.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="WhatsApp">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.471.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.247-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.42.01-.644.078-.223.068-.482.14-.74.264-.257.124-.55.372-.74.74-.198.373-.43.885-.544 1.136-.104.25-.712.83-1.13 1.472-.42.645-.983 1.376-1.21 1.843-.233.472-.464.854-.772 1.062-.307.207-.788.5-.933.56-.143.06-.517.107-.863.12-.574.021-1.825-.46-2.348-1.165-.522-.704-.81-1.584-.876-1.834-.067-.25-.188-.516-.198-.534l-.624-3.607c-.047-.272-.187-.567-.43-.77-.243-.204-.527-.33-.86-.41-.332-.08-.71-.125-1.07-.125-.363 0-.73.045-1.08.12-.35.075-.72.19-.94.33-.223.137-.456.32-.644.535-.19.215-.38.464-.53.74-.148.274-.23.576-.264.82-.03.254-.02.504-.02.75 0 .25.01.5.02.75.03.276.088.574.264.85.14.3.335.57.57.884.23.3.46.63.77.85.3.2.6.35.94.44.34.09.7.13 1.07.13.36 0 .73-.045 1.08-.12.35-.075.72-.19.94-.33.22-.14.45-.33.64-.53.19-.2.38-.45.53-.74.15-.28.23-.58.26-.88.03-.27.02-.52.02-.77 0-.25-.01-.5-.02-.75z"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition" aria-label="Instagram">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}