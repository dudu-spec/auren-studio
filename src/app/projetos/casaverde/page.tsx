import { waLink } from "@/lib/site";
import {
  CheckList,
  CtaSection,
  FeatureGrid,
  ProjectButton,
  ProjectHero,
  ProjectSection,
  SectionHead,
  Stats,
  Steps,
} from "@/components/projects/ProjectUI";
import { ProjectFaq } from "@/components/projects/ProjectFaq";
import { LeadForm } from "@/components/projects/LeadForm";
import { ObraArt } from "@/components/projects/ObraArt";
import {
  Building,
  Calendar,
  Check,
  FileText,
  Hammer,
  Home,
  MapPin,
  Shield,
  Sparkles,
  Truck,
} from "@/components/Icons";

const obras = [
  {
    name: "Residência Vale Verde",
    type: "Residencial · 450 m²",
    place: "Alphaville, SP",
    year: "2024",
    note: "Estrutura em concreto armado, automação e paisagismo integrado.",
  },
  {
    name: "Edifício Corporate",
    type: "Comercial · 12 pavimentos",
    place: "Vila Olímpia, SP",
    year: "2023",
    note: "Fachada ventilada, certificação de eficiência e 84 salas entregues.",
  },
  {
    name: "Galpão Logístico Sul",
    type: "Industrial · 5.000 m²",
    place: "Campinas, SP",
    year: "2023",
    note: "Estrutura metálica, piso industrial e docas automatizadas.",
  },
  {
    name: "Reforma Horizon",
    type: "Retrofit residencial · 260 m²",
    place: "Jundiaí, SP",
    year: "2025",
    note: "Reforço estrutural, nova instalação elétrica e hidráulica.",
  },
];

const faqs = [
  {
    q: "Qual é o prazo de uma residência de 400 m²?",
    a: "Entre 10 e 14 meses, da fundação à entrega, dependendo da complexidade do projeto e do ritmo de liberação de recursos. O cronograma físico-financeiro é apresentado e assinado antes do início.",
  },
  {
    q: "Como funciona o pagamento da obra?",
    a: "Uma entrada na assinatura, parcelas mensais vinculadas às medições de serviço e um saldo final na entrega das chaves. Cada medição vem com relatório fotográfico e planilha de avanço.",
  },
  {
    q: "Vocês fazem o projeto arquitetônico?",
    a: "Trabalhamos com escritórios parceiros e também executamos projetos de arquitetos contratados por você. O importante é que o executivo esteja fechado antes do orçamento final.",
  },
  {
    q: "Como acompanho o andamento?",
    a: "Você recebe um relatório semanal com fotos, medições e pendências, além de acesso a uma pasta com todos os documentos da obra. Visitas técnicas são agendadas com o engenheiro responsável.",
  },
];

export default function CasaVerdePage() {
  return (
    <>
      <ProjectHero
        eyebrow="Desde 1999 · 1.200 obras entregues"
        title={
          <>
            Construir com
            <br />
            <em className="text-[var(--accent)]">clareza.</em>
          </>
        }
        lead={
          <>
            Orçamento detalhado, cronograma na mesa e acompanhamento semanal —{" "}
            <strong className="font-medium text-cream">antes da primeira pá de concreto</strong>.
            Do terreno à entrega das chaves, com um responsável técnico de nome.
          </>
        }
        primary={<ProjectButton href="#orcamento">Pedir orçamento</ProjectButton>}
        secondary={
          <ProjectButton href="#obras" variant="outline">
            Ver obras entregues
          </ProjectButton>
        }
        meta={["25 anos de operação", "Garantia de 5 anos na estrutura", "Relatório semanal de obra"]}
        visual={
          <div className="p-visual p-visual-grid rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted-2">
                Obra em andamento
              </span>
              <span className="p-pill">68% concluído</span>
            </div>

            <p className="mt-6 font-display text-2xl font-light text-cream">
              Residência Vale Verde
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-2">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              Alphaville, SP · 450 m²
            </p>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-[68%] rounded-full bg-[var(--accent)]" />
            </div>

            <ul className="mt-5 space-y-2.5">
              {[
                { label: "Fundação e estrutura", done: true },
                { label: "Alvenaria e instalações", done: true },
                { label: "Acabamentos", done: false },
                { label: "Limpeza e entrega", done: false },
              ].map((fase) => (
                <li key={fase.label} className="flex items-center gap-3 text-[12px]">
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                      fase.done
                        ? "border-[var(--accent-line)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-line text-muted-2"
                    }`}
                  >
                    {fase.done ? (
                      <Check className="h-3 w-3" aria-hidden />
                    ) : (
                      <span className="h-1 w-1 rounded-full bg-current" aria-hidden />
                    )}
                  </span>
                  <span className={fase.done ? "text-cream/85" : "text-muted-2"}>{fase.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-between border-t border-line/60 pt-4">
              <span className="text-[9px] uppercase tracking-[0.18em] text-muted-2">
                Entrega prevista
              </span>
              <span className="text-[11px] text-cream">novembro de 2026</span>
            </div>
          </div>
        }
      />

      <ProjectSection id="servicos" tone="soft">
        <SectionHead
          kicker="O que fazemos"
          title={
            <>
              Obra completa, <em className="text-[var(--accent)]">uma responsabilidade</em>
            </>
          }
          lead="Do estudo de viabilidade à entrega das chaves. Sem repassar etapas para terceiros que você não conhece."
        />
        <FeatureGrid
          items={[
            {
              icon: Home,
              title: "Residencial",
              text: "Casas e edifícios de alto padrão, com projeto executivo fechado antes do orçamento.",
            },
            {
              icon: Building,
              title: "Comercial",
              text: "Lojas, escritórios e galpões com prazo contratual e compatibilização técnica.",
            },
            {
              icon: Hammer,
              title: "Reformas e retrofit",
              text: "Reforço estrutural, atualização de instalações e adequação às normas vigentes.",
            },
            {
              icon: FileText,
              title: "Gestão de obra",
              text: "Orçamento aberto, medições mensais e relatório fotográfico semanal para você decidir.",
            },
          ]}
        />
      </ProjectSection>

      <ProjectSection id="obras">
        <SectionHead
          kicker="Portfólio"
          title={
            <>
              Obras que falam <em className="text-[var(--accent)]">por si</em>
            </>
          }
          lead="Uma seleção de projetos residenciais, comerciais e industriais entregues nos últimos anos."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {obras.map((obra, i) => (
            <article key={obra.name} className="p-card group overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line/60">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(120% 120% at 80% 0%, var(--accent-soft), rgba(10,10,13,0.96) 62%)",
                  }}
                  aria-hidden
                />
                <div
                  className="absolute inset-0 opacity-[0.14]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                  aria-hidden
                />
                <div className="absolute inset-0 pb-14 pt-3" aria-hidden>
                  <ObraArt variant={i} className="h-full w-full" />
                </div>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/75 to-transparent"
                  aria-hidden
                />
                <span
                  className="p-stat absolute bottom-4 left-5 font-display text-6xl font-light text-cream/10"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute right-4 top-4 rounded-full border border-line/80 bg-ink/70 px-3 py-1 text-[9px] uppercase tracking-[0.16em] text-muted">
                  Conceito
                </span>
                <div className="absolute inset-x-5 bottom-4">
                  <p className="font-display text-2xl font-light text-cream">{obra.name}</p>
                  <p className="mt-1 text-[11px] text-muted">{obra.type}</p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4 p-5">
                <p className="max-w-xs text-[12px] leading-relaxed text-muted">{obra.note}</p>
                <div className="shrink-0 text-right">
                  <p className="flex items-center justify-end gap-1 text-[11px] text-muted">
                    <MapPin className="h-3 w-3" aria-hidden />
                    {obra.place}
                  </p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-muted-2">
                    <Calendar className="h-3 w-3" aria-hidden />
                    {obra.year}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-[11px] leading-relaxed text-muted-2">
          Imagens ilustrativas em edição. O portfólio fotográfico completo é enviado no
          primeiro contato.
        </p>
      </ProjectSection>

      <ProjectSection tone="soft">
        <SectionHead
          kicker="Por que Casa Verde"
          title={
            <>
              Quatro compromissos <em className="text-[var(--accent)]">assinados</em>
            </>
          }
          lead="Não vendemos promessa: o que está aqui também está no contrato."
        />
        <FeatureGrid
          items={[
            {
              icon: Shield,
              title: "Qualidade verificada",
              text: "Controle tecnológico do concreto, ensaios por lote e garantia de 5 anos na estrutura.",
            },
            {
              icon: Calendar,
              title: "Prazo com multa",
              text: "Cronograma físico-financeiro com marcos e multa contratual em caso de atraso injustificado.",
            },
            {
              icon: Truck,
              title: "Logística própria",
              text: "Frota e central de compras próprias reduzem dependência de terceiros críticos.",
            },
            {
              icon: Sparkles,
              title: "Obra transparente",
              text: "Relatório semanal com fotos, medições e pendências — sem precisar cobrar informação.",
            },
          ]}
        />
      </ProjectSection>

      <ProjectSection id="processo">
        <SectionHead
          kicker="Processo"
          title={
            <>
              Do orçamento à <em className="text-[var(--accent)]">chave na mão</em>
            </>
          }
          lead="Cinco etapas com entregáveis claros em cada uma delas."
        />
        <Steps
          items={[
            {
              title: "Estudo e orçamento",
              text: "Visita técnica, análise de viabilidade e orçamento aberto por etapa, com cronograma preliminar.",
            },
            {
              title: "Projetos e licenças",
              text: "Executivos de arquitetura, estrutura e instalações, com aprovação em prefeitura e bombeiros.",
            },
            {
              title: "Fundação e estrutura",
              text: "Escavação, fundação, pilares, vigas e lajes, com controle tecnológico do concreto.",
            },
            {
              title: "Vedação e instalações",
              text: "Alvenaria, elétrica, hidráulica, climatização e automação, com testes de estanqueidade.",
            },
            {
              title: "Acabamento e entrega",
              text: "Revestimentos, esquadrias, pintura, vistoria final e manual do proprietário.",
            },
          ]}
        />
        <div className="mt-8">
          <Stats
            items={[
              { value: "25", label: "anos de operação" },
              { value: "1.200", label: "obras entregues" },
              { value: "5", label: "anos de garantia" },
              { value: "98%", label: "no prazo" },
            ]}
          />
        </div>
      </ProjectSection>

      <ProjectSection id="orcamento" tone="soft">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead
              kicker="Orçamento"
              title={
                <>
                  Conte o que você
                  <br />
                  <em className="text-[var(--accent)]">quer construir</em>
                </>
              }
              lead="Respondemos em até um dia útil com as perguntas que faltam e o caminho para a visita técnica gratuita."
            />
            <CheckList
              columns={1}
              items={[
                "Visita técnica sem custo e sem compromisso",
                "Orçamento aberto por etapa, sem taxa escondida",
                "Cronograma com marcos e responsável técnico",
                "Atendimento em São Paulo e região",
              ]}
            />
          </div>

          <div className="p-card rounded-2xl p-6 sm:p-8">
            <LeadForm
              intro="Olá! Quero um orçamento com a Casa Verde Construtora."
              submitLabel="Pedir orçamento no WhatsApp"
              note="Seus dados são usados apenas para responder este orçamento."
              fields={[
                {
                  name: "nome",
                  label: "Seu nome",
                  required: true,
                  autoComplete: "name",
                  placeholder: "Como podemos te chamar?",
                },
                {
                  name: "whatsapp",
                  label: "WhatsApp com DDD",
                  type: "tel",
                  inputMode: "tel",
                  required: true,
                  autoComplete: "tel",
                  placeholder: "(11) 99999-9999",
                },
                {
                  name: "tipo",
                  label: "Tipo de obra",
                  type: "select",
                  options: [
                    "Casa / residência",
                    "Edifício residencial",
                    "Comercial / corporativo",
                    "Galpão / industrial",
                    "Reforma / retrofit",
                  ],
                },
                {
                  name: "cidade",
                  label: "Cidade da obra",
                  required: true,
                  placeholder: "Ex.: São Paulo, SP",
                },
                {
                  name: "area",
                  label: "Área aproximada (m²)",
                  type: "number",
                  inputMode: "numeric",
                  min: "20",
                  placeholder: "Ex.: 320",
                },
                {
                  name: "prazo",
                  label: "Quando pretende começar",
                  type: "select",
                  options: ["Nos próximos 3 meses", "Em 3 a 6 meses", "Em 6 a 12 meses", "Ainda estudando"],
                },
                {
                  name: "detalhes",
                  label: "Detalhes do projeto (opcional)",
                  type: "textarea",
                  placeholder: "Terreno, projeto já existente, referências...",
                },
              ]}
            />
          </div>
        </div>
      </ProjectSection>

      <ProjectSection id="faq">
        <SectionHead
          kicker="Dúvidas frequentes"
          title={
            <>
              Tudo sobre <em className="text-[var(--accent)]">construir com a gente</em>
            </>
          }
        />
        <ProjectFaq items={faqs} />
      </ProjectSection>

      <CtaSection
        kicker="Próximo passo"
        title={
          <>
            Vamos construir <em className="text-[var(--accent)]">o seu projeto?</em>
          </>
        }
        text="Uma conversa de 20 minutos costuma ser suficiente para saber se faz sentido trabalhar juntos. Sem compromisso e sem script de vendas."
        primary={
          <ProjectButton
            href={waLink("Olá! Quero conversar sobre uma obra com a Casa Verde Construtora.")}
            external
          >
            Falar com a equipe
          </ProjectButton>
        }
        secondary={
          <ProjectButton href="#orcamento" variant="outline">
            Preencher orçamento
          </ProjectButton>
        }
        note="Projeto conceitual desenvolvido pela AUREN"
      />
    </>
  );
}
