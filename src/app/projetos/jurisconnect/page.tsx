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
import {
  ArrowRight,
  Building,
  Calculator,
  Check,
  Clock,
  FileText,
  Home,
  Search,
  Shield,
  Sparkles,
  Star,
} from "@/components/Icons";

const areas = [
  { icon: Shield, name: "Trabalhista", count: "247 advogados" },
  { icon: FileText, name: "Cível e contratos", count: "189 advogados" },
  { icon: Home, name: "Família e sucessões", count: "156 advogados" },
  { icon: Calculator, name: "Tributário", count: "98 advogados" },
  { icon: Building, name: "Empresarial", count: "134 advogados" },
  { icon: Check, name: "Direito do consumidor", count: "112 advogados" },
];

const results = [
  { initials: "AR", line: "OAB/SP 000.000", tags: "Trabalhista · 12 anos", rating: "4,9", price: "R$ 180" },
  { initials: "MC", line: "OAB/SP 000.000", tags: "Trabalhista · 9 anos", rating: "4,8", price: "R$ 150" },
  { initials: "JP", line: "OAB/SP 000.000", tags: "Trabalhista · 15 anos", rating: "5,0", price: "R$ 220" },
];

const faqs = [
  {
    q: "Como sei se o advogado é qualificado?",
    a: "Todos os perfis passam por verificação de OAB ativa, checagem de antecedentes e comprovação de especialidade. As avaliações só podem ser escritas por quem efetivamente passou por uma consulta pela plataforma.",
  },
  {
    q: "Como funciona o pagamento da consulta?",
    a: "Você paga no momento do agendamento, por Pix ou cartão. O valor fica retido até a consulta acontecer e é liberado ao advogado depois dela. Cancelamento com reembolso integral até 2 horas antes.",
  },
  {
    q: "Posso contratar o advogado para o caso inteiro?",
    a: "Sim. A consulta inicial serve para entender o caso e combinar honorários. Se você decidir seguir, o contrato e os pagamentos recorrentes também podem ser feitos pela plataforma.",
  },
  {
    q: "Como funciona para escritórios?",
    a: "O JurisConnect SaaS é cobrado por usuário/mês e inclui gestão de processos, prazos, financeiro, portal do cliente e assinatura digital. Tem versão white-label com a sua marca e 14 dias de teste.",
  },
];

export default function JurisConnectPage() {
  return (
    <>
      <ProjectHero
        eyebrow="Legaltech · 1.000+ advogados verificados"
        title={
          <>
            Encontre quem entende
            <br />
            <em className="text-[var(--accent)]">do seu caso.</em>
          </>
        }
        lead={
          <>
            Filtre por área, cidade e orçamento. Veja OAB, experiência e avaliações
            reais antes de escolher.{" "}
            <strong className="font-medium text-cream">A consulta acontece online.</strong>
          </>
        }
        primary={<ProjectButton href="#busca">Buscar advogado</ProjectButton>}
        secondary={
          <ProjectButton href="#escritorios" variant="outline">
            Sou escritório
          </ProjectButton>
        }
        meta={["OAB verificada", "Agendamento online", "Avaliações de clientes"]}
        visual={
          <div className="p-visual p-visual-grid rounded-3xl p-5 sm:p-6">
            <div className="flex items-center gap-2 rounded-full border border-line/70 bg-ink/70 px-4 py-2.5 text-[11px] text-muted">
              <Search className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden />
              Trabalhista · São Paulo, SP
              <span className="ml-auto rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Buscar
              </span>
            </div>

            <ul className="mt-3 space-y-2.5">
              {results.map((item) => (
                <li
                  key={item.initials}
                  className="flex items-center gap-3 rounded-xl border border-line/70 bg-ink/60 p-3"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-[10px] font-semibold tracking-[0.08em] text-[var(--accent)]">
                    {item.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-medium text-cream">Advogado verificado</span>
                      <Shield className="h-3 w-3 text-[var(--accent)]" aria-hidden />
                    </div>
                    <p className="truncate text-[10px] text-muted-2">
                      {item.line} · {item.tags}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="flex items-center justify-end gap-1 text-[10px] text-[var(--accent)]">
                      <Star className="h-3 w-3" aria-hidden />
                      {item.rating}
                    </span>
                    <span className="p-stat text-[10px] text-muted">{item.price}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3">
              <span className="text-[9px] uppercase tracking-[0.18em] text-muted-2">
                Agenda para hoje
              </span>
              <span className="p-pill">12 horários livres</span>
            </div>
          </div>
        }
      />

      <ProjectSection id="busca" tone="soft">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead
              kicker="Busca gratuita"
              title={
                <>
                  Descreva o caso.
                  <br />
                  <em className="text-[var(--accent)]">A gente filtra o resto.</em>
                </>
              }
              lead="Sem cadastro para buscar. Você só informa o contato quando decide falar com alguém."
            />
            <CheckList
              columns={1}
              items={[
                "Perfis com OAB ativa e antecedentes checados",
                "Valor da consulta visível antes de agendar",
                "Reembolso integral até 2h antes do horário",
                "Atendimento online em todo o Brasil",
              ]}
            />
            <p className="mt-8 flex items-start gap-2 text-[11px] leading-relaxed text-muted-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />
              Precisa de orientação urgente? Informe no campo de detalhes — sinalizamos
              profissionais com agenda no mesmo dia.
            </p>
          </div>

          <div className="p-card rounded-2xl p-6 sm:p-8">
            <LeadForm
              intro="Olá! Quero buscar um advogado pelo JurisConnect."
              submitLabel="Ver advogados disponíveis"
              note="A busca é gratuita. Você só paga se decidir agendar a consulta."
              fields={[
                {
                  name: "area",
                  label: "Área do direito",
                  type: "select",
                  required: true,
                  options: [
                    "Trabalhista",
                    "Cível e contratos",
                    "Família e sucessões",
                    "Tributário",
                    "Empresarial",
                    "Direito do consumidor",
                    "Penal",
                    "Previdenciário",
                  ],
                },
                {
                  name: "cidade",
                  label: "Cidade / região",
                  required: true,
                  autoComplete: "address-level2",
                  placeholder: "Ex.: São Paulo, SP",
                },
                {
                  name: "modalidade",
                  label: "Modalidade",
                  type: "select",
                  options: ["Online", "Presencial", "Tanto faz"],
                },
                {
                  name: "orcamento",
                  label: "Orçamento para a consulta",
                  type: "select",
                  options: [
                    "Até R$ 150",
                    "R$ 150 a R$ 300",
                    "R$ 300 a R$ 600",
                    "Acima de R$ 600",
                  ],
                },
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
                  name: "resumo",
                  label: "Resumo do caso (opcional)",
                  type: "textarea",
                  placeholder: "Conte em uma frase o que aconteceu.",
                },
              ]}
            />
          </div>
        </div>
      </ProjectSection>

      <ProjectSection id="areas">
        <SectionHead
          kicker="Especialidades"
          title={
            <>
              Áreas com <em className="text-[var(--accent)]">advogados disponíveis</em>
            </>
          }
          lead="Cada área tem filtros próprios de experiência e faixa de honorários."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <a
              key={area.name}
              href="#busca"
              className="p-card group flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="p-icon h-11 w-11 shrink-0 rounded-xl">
                <area.icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-xl font-light text-cream">
                  {area.name}
                </span>
                <span className="block text-[11px] text-muted-2">{area.count}</span>
              </span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line/80 text-muted-2 transition-all duration-300 group-hover:border-[var(--accent-line)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </a>
          ))}
        </div>
      </ProjectSection>

      <ProjectSection tone="soft">
        <SectionHead
          kicker="Como funciona"
          title={
            <>
              Do problema à <em className="text-[var(--accent)]">solução</em>
            </>
          }
          lead="Quatro passos entre você e uma orientação jurídica de verdade."
        />
        <Steps
          items={[
            {
              title: "Descreva o caso",
              text: "Escolha a área, a cidade e o orçamento que cabe no seu bolso. Leva menos de dois minutos.",
            },
            {
              title: "Compare perfis",
              text: "Experiência, especialidade, avaliações de clientes e valor da consulta — tudo visível antes de decidir.",
            },
            {
              title: "Agende e pague",
              text: "Escolha data e horário, pague com segurança e receba o link da videochamada por WhatsApp e e-mail.",
            },
            {
              title: "Fale com o advogado",
              text: "Consulta online, com documentos compartilhados na tela e orientação clara sobre os próximos passos.",
            },
          ]}
        />
        <div className="mt-8">
          <Stats
            items={[
              { value: "1.000+", label: "advogados" },
              { value: "4,8", label: "nota média" },
              { value: "24/7", label: "agendamento" },
              { value: "2h", label: "reembolso até" },
            ]}
          />
        </div>
      </ProjectSection>

      <ProjectSection id="escritorios">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHead
              kicker="JurisConnect SaaS"
              title={
                <>
                  Para escritórios que querem
                  <br />
                  <em className="text-[var(--accent)]">parar de improvisar</em>
                </>
              }
              lead="Processos, prazos, financeiro e portal do cliente em um só lugar. Com a sua marca, se quiser."
            />
            <CheckList
              items={[
                "Gestão de processos e prazos por tribunal",
                "Financeiro com honorários, repasses e comissões",
                "Portal do cliente com área logada",
                "Assinatura digital integrada",
                "Relatórios gerenciais e indicadores",
                "White-label com seu domínio",
              ]}
            />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ProjectButton
                href={waLink("Olá! Quero testar o JurisConnect SaaS por 14 dias.")}
                external
              >
                Testar 14 dias grátis
              </ProjectButton>
              <ProjectButton href="#busca" variant="outline">
                Ver busca de advogados
              </ProjectButton>
            </div>
          </div>

          <div className="p-visual p-visual-grid rounded-3xl p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted-2">
                Painel do escritório
              </span>
              <span className="p-pill">
                <Sparkles className="h-3 w-3" aria-hidden />
                Tempo real
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { value: "38", label: "processos ativos" },
                { value: "06", label: "prazos na semana" },
                { value: "R$ 84k", label: "honorários no mês" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-line/70 bg-ink/60 p-3">
                  <span className="p-stat block font-display text-xl font-light text-cream">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-[9px] uppercase tracking-[0.12em] text-muted-2">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-line/70 bg-ink/60 p-4">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-muted-2">
                <span>Faturamento</span>
                <span className="text-[var(--accent)]">+18%</span>
              </div>
              <div className="mt-4 flex h-24 items-end gap-1.5" aria-hidden>
                {[38, 46, 41, 58, 52, 67, 61, 74, 70, 86, 79, 94].map((height, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t-sm bg-[var(--accent)]"
                    style={{ height: `${height}%`, opacity: 0.25 + i * 0.06 }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {["Petição inicial · revisão", "Audiência · 14h30", "Contrato · assinatura pendente"].map(
                (item, i) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-lg border border-line/70 bg-ink/60 px-3 py-2.5 text-[11px] text-muted"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden />
                    {item}
                    <span className="ml-auto text-[9px] uppercase tracking-[0.14em] text-muted-2">
                      {i === 1 ? "hoje" : "amanhã"}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </ProjectSection>

      <ProjectSection id="faq" tone="soft">
        <SectionHead
          kicker="Dúvidas frequentes"
          title={
            <>
              Antes de <em className="text-[var(--accent)]">agendar</em>
            </>
          }
        />
        <ProjectFaq items={faqs} />
      </ProjectSection>

      <CtaSection
        kicker="Comece agora"
        title={
          <>
            Seu caso merece <em className="text-[var(--accent)]">alguém que entende</em>
          </>
        }
        text="A busca é gratuita e leva dois minutos. Se ainda tiver dúvida sobre a plataforma, fale com a gente antes de agendar."
        primary={<ProjectButton href="#busca">Buscar advogado</ProjectButton>}
        secondary={
          <ProjectButton
            href={waLink("Olá! Tenho uma dúvida sobre o JurisConnect.")}
            variant="outline"
            external
          >
            Falar com a equipe
          </ProjectButton>
        }
        note="Projeto conceitual desenvolvido pela AUREN"
      />
    </>
  );
}
