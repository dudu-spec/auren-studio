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
import { Brain, Clock, Shield, Sparkles } from "@/components/Icons";

const formula = [
  { name: "Bacopa Monnieri", dose: "300 mg" },
  { name: "Citicolina (CDP-Colina)", dose: "250 mg" },
  { name: "N-Acetil L-Tirosina", dose: "300 mg" },
  { name: "L-Teanina (Suntheanine®)", dose: "200 mg" },
  { name: "Rhodiola Rosea", dose: "150 mg" },
  { name: "Alpha-GPC 50%", dose: "150 mg" },
  { name: "Fosfatidilserina", dose: "100 mg" },
  { name: "Cafeína microencapsulada", dose: "100 mg" },
  { name: "Ginkgo Biloba 24%", dose: "120 mg" },
  { name: "Huperzina A", dose: "200 mcg" },
  { name: "Complexo B metilado", dose: "B6 · B9 · B12" },
  { name: "Vitamina D3 + K2", dose: "2000 UI" },
];

const bars = [
  { name: "Bacopa Monnieri", dose: "300 mg", width: "84%" },
  { name: "Citicolina", dose: "250 mg", width: "68%" },
  { name: "L-Teanina", dose: "200 mg", width: "55%" },
  { name: "Rhodiola", dose: "150 mg", width: "42%" },
];

const faqs = [
  {
    q: "Quando eu vou sentir diferença?",
    a: "A cafeína microencapsulada e a L-teanina agem em 30 a 45 minutos. Já a Bacopa e a citicolina trabalham por acúmulo: os efeitos sobre memória e atenção ficam claros entre a segunda e a quarta semana de uso contínuo.",
  },
  {
    q: "Cafeína me deixa ansioso. Serve para mim?",
    a: "A dose é de 100 mg — menos que um café coado — e vem microencapsulada, com liberação gradual. A L-teanina suaviza o estímulo. Ainda assim, se você é sensível à cafeína, comece com uma cápsula pela manhã.",
  },
  {
    q: "Posso tomar com outros medicamentos?",
    a: "Nootrópicos interagem com algumas classes de medicamentos. Se você usa antidepressivos, anticoagulantes ou faz tratamento contínuo, converse com seu médico antes de começar. Gestantes e lactantes não devem usar.",
  },
  {
    q: "E se eu não gostar?",
    a: "Você tem 30 dias para testar. Se não notar diferença, devolvemos o valor integral — sem formulário longo e sem discussão. Basta uma mensagem no WhatsApp.",
  },
];

export default function NeuroBoostPage() {
  return (
    <>
      <ProjectHero
        eyebrow="Nootrópico · 12 ativos em dose clínica"
        title={
          <>
            Foco limpo,
            <br />
            <em className="text-[var(--accent)]">sem crash.</em>
          </>
        }
        lead={
          <>
            Atenção sustentada, memória afiada e energia estável —{" "}
            <strong className="font-medium text-cream">sem taquicardia</strong>, sem
            ansiedade e sem aquela queda no meio da tarde.
          </>
        }
        primary={<ProjectButton href="#pedido">Quero experimentar</ProjectButton>}
        secondary={
          <ProjectButton href="#formula" variant="outline">
            Ver a fórmula completa
          </ProjectButton>
        }
        meta={["30 dias de garantia", "Frete grátis no Brasil", "Laudo de pureza por lote"]}
        visual={
          <div className="p-visual p-visual-grid rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted-2">
                Fórmula · lote 024
              </span>
              <span className="p-pill">12 ativos</span>
            </div>

            <div className="mt-7 flex items-end gap-3">
              <span className="p-stat font-display text-6xl font-light leading-none text-cream">
                2
              </span>
              <span className="pb-1.5 text-sm text-muted">cápsulas pela manhã</span>
            </div>

            <div className="mt-7 space-y-3.5">
              {bars.map((bar) => (
                <div key={bar.name}>
                  <div className="flex items-baseline justify-between gap-3 text-[11px]">
                    <span className="text-cream/80">{bar.name}</span>
                    <span className="p-stat text-muted-2">{bar.dose}</span>
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-[var(--accent)]"
                      style={{ width: bar.width, opacity: 0.75 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-line/60 pt-4 text-[9px] uppercase tracking-[0.18em] text-muted-2">
              <span>Sem açúcar</span>
              <span>Sem glúten</span>
              <span>Vegano</span>
            </div>
          </div>
        }
      />

      <ProjectSection id="beneficios" tone="soft">
        <SectionHead
          kicker="Por que funciona"
          title={
            <>
              Quatro efeitos, <em className="text-[var(--accent)]">uma rotina</em>
            </>
          }
          lead="Cada ativo está aqui por evidência clínica e por sinergia com os demais. Nada de dose simbólica só para caber no rótulo."
        />
        <FeatureGrid
          items={[
            {
              icon: Brain,
              title: "Foco sustentado",
              text: "Bacopa e citicolina sustentam a atenção por blocos longos, sem o pico e a queda do café.",
            },
            {
              icon: Sparkles,
              title: "Memória de trabalho",
              text: "Huperzina A e fosfatidilserina apoiam o recall e a retenção do que você acabou de estudar.",
            },
            {
              icon: Shield,
              title: "Energia sem ansiedade",
              text: "Cafeína microencapsulada com L-teanina: alerta calmo, sem tremor e sem taquicardia.",
            },
            {
              icon: Clock,
              title: "Sono preservado",
              text: "Estimulantes de meia-vida curta e uso pela manhã. Sua noite continua sendo sua.",
            },
          ]}
        />
      </ProjectSection>

      <ProjectSection id="formula">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead
              kicker="Transparência total"
              title={
                <>
                  O rótulo é <em className="text-[var(--accent)]">a fórmula</em>
                </>
              }
              lead="Sem blends escondidos: cada ativo aparece com a dose exata. Se está no rótulo, está na cápsula — e o laudo de cada lote fica disponível para consulta."
            />
            <CheckList
              columns={1}
              items={[
                "Fabricado no Brasil com registro na ANVISA",
                "Matérias-primas importadas e certificadas",
                "Teste de pureza por lote (HPLC)",
                "Livre de metais pesados e contaminantes",
              ]}
            />
          </div>

          <div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {formula.map((item, i) => (
                <li
                  key={item.name}
                  className="p-chip flex items-center justify-between gap-3 rounded-xl px-4 py-3.5"
                >
                  <span className="flex items-center gap-3 text-xs text-cream/85">
                    <span className="p-stat w-5 text-[10px] text-muted-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.name}
                  </span>
                  <span className="p-stat shrink-0 text-[10px] uppercase tracking-[0.08em] text-[var(--accent)]">
                    {item.dose}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[11px] leading-relaxed text-muted-2">
              Suplemento alimentar. Não substitui uma alimentação equilibrada e não é
              medicamento. Consulte um profissional de saúde antes de iniciar o uso.
            </p>
          </div>
        </div>
      </ProjectSection>

      <ProjectSection id="como-tomar" tone="soft">
        <SectionHead
          kicker="Como tomar"
          title={
            <>
              Simples de encaixar <em className="text-[var(--accent)]">no dia</em>
            </>
          }
          lead="Duas cápsulas pela manhã, com água, junto do café da manhã. O resto é constância."
        />
        <Steps
          items={[
            {
              title: "Manhã",
              text: "2 cápsulas com água, preferencialmente com alimento. Não exceda 2 cápsulas por dia.",
            },
            {
              title: "Primeiras horas",
              text: "Cafeína e L-teanina agem em 30 a 45 minutos. A percepção é de alerta calmo, não de agitação.",
            },
            {
              title: "Acúmulo",
              text: "Bacopa e citicolina ganham força entre a segunda e a quarta semana de uso contínuo.",
            },
            {
              title: "Ciclos",
              text: "Três meses de uso, um mês de pausa. Reavalie com calma antes de recomeçar.",
            },
          ]}
        />
        <div className="mt-6">
          <Stats
            items={[
              { value: "12", label: "ativos" },
              { value: "2", label: "cápsulas/dia" },
              { value: "0", label: "açúcar adicionado" },
              { value: "30", label: "dias de garantia" },
            ]}
          />
        </div>
      </ProjectSection>

      <ProjectSection id="pedido">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead
              kicker="Pedido"
              title={
                <>
                  Comece com um pote.
                  <br />
                  <em className="text-[var(--accent)]">Ou com três.</em>
                </>
              }
              lead="O kit de três potes cobre o primeiro ciclo completo e sai mais barato por dia de uso. Você escolhe o ritmo."
            />
            <CheckList
              columns={1}
              items={[
                "Pagamento por Pix ou cartão em até 3x",
                "Envio em até 24h úteis, com rastreio",
                "Garantia de 30 dias sem burocracia",
              ]}
            />
            <p className="mt-8 text-[11px] leading-relaxed text-muted-2">
              Prefere tirar dúvidas antes?{" "}
              <a
                href={waLink("Olá! Tenho uma dúvida sobre o NeuroBoost antes de pedir.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] underline decoration-[var(--accent-line)] underline-offset-4"
              >
                Fale com a gente no WhatsApp
              </a>
              .
            </p>
          </div>

          <div className="p-card rounded-2xl p-6 sm:p-8">
            <LeadForm
              intro="Olá! Quero pedir o NeuroBoost."
              submitLabel="Pedir pelo WhatsApp"
              note="Usamos seus dados apenas para responder a este pedido."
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
                  name: "kit",
                  label: "Kit",
                  type: "select",
                  options: [
                    "1 pote · 30 dias",
                    "3 potes · ciclo completo",
                    "6 potes · melhor preço por dia",
                  ],
                },
                {
                  name: "horario",
                  label: "Melhor horário para responder",
                  type: "select",
                  options: ["Manhã", "Tarde", "Noite", "Qualquer horário"],
                },
                {
                  name: "duvida",
                  label: "Alguma dúvida? (opcional)",
                  type: "textarea",
                  placeholder: "Interações, rotina, entrega...",
                },
              ]}
            />
          </div>
        </div>
      </ProjectSection>

      <ProjectSection id="faq" tone="soft">
        <SectionHead
          kicker="Dúvidas frequentes"
          title={
            <>
              Antes de <em className="text-[var(--accent)]">começar</em>
            </>
          }
        />
        <ProjectFaq items={faqs} />
      </ProjectSection>

      <CtaSection
        kicker="Suporte de verdade"
        title={
          <>
            Ficou com <em className="text-[var(--accent)]">alguma dúvida?</em>
          </>
        }
        text="Respondemos no WhatsApp em horário comercial, sem robô e sem script de vendas. Se o produto não fizer sentido para você, a gente diz."
        primary={
          <ProjectButton
            href={waLink("Olá! Quero saber mais sobre o NeuroBoost.")}
            external
          >
            Falar com a equipe
          </ProjectButton>
        }
        secondary={
          <ProjectButton href="#pedido" variant="outline">
            Voltar ao pedido
          </ProjectButton>
        }
        note="Projeto conceitual desenvolvido pela AUREN"
      />
    </>
  );
}
