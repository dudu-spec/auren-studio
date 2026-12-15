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
import { SolarEstimator } from "@/components/projects/SolarEstimator";
import { Calculator, Clock, Leaf, Shield, Sun, Truck } from "@/components/Icons";

const faqs = [
  {
    q: "Funciona em dias nublados ou chuvosos?",
    a: "Sim. Os painéis geram com luz difusa, e o sistema é dimensionado pela média anual da sua região. À noite ou em dias de baixa geração, você usa os créditos que ficaram acumulados na rede.",
  },
  {
    q: "Preciso de bateria?",
    a: "Não. No sistema on-grid, a rede elétrica funciona como uma bateria virtual: o que você gera e não consome vira crédito. Baterias fazem sentido apenas para backup em casos específicos.",
  },
  {
    q: "Quanto custa de verdade?",
    a: "Um sistema residencial de 3 a 5 kWp fica entre R$ 15 mil e R$ 26 mil, já com projeto, instalação e homologação. Financiado, a parcela costuma ficar abaixo do valor que você paga de luz hoje.",
  },
  {
    q: "E se eu me mudar?",
    a: "O sistema valoriza o imóvel e pode ser transferido junto com a titularidade da unidade. Também é possível levar os painéis, com um custo de reinstalação — a decisão é sua.",
  },
];

export default function SolarPrimePage() {
  return (
    <>
      <ProjectHero
        eyebrow="+500 instalações · garantia de 25 anos"
        title={
          <>
            O sol já paga
            <br />
            <em className="text-[var(--accent)]">a sua conta.</em>
          </>
        }
        lead={
          <>
            Projetamos o sistema certo para o seu consumo, financiamos sem entrada e
            cuidamos de toda a burocracia.{" "}
            <strong className="font-medium text-cream">Você só acompanha a economia.</strong>
          </>
        }
        primary={<ProjectButton href="#simulador">Simular minha economia</ProjectButton>}
        secondary={
          <ProjectButton href="#como-funciona" variant="outline">
            Como funciona
          </ProjectButton>
        }
        meta={["Financiamento em até 72x", "Instalação em até 7 dias", "Homologação incluída"]}
        visual={
          <div className="p-visual p-visual-grid rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted-2">
                Exemplo · residência em SP
              </span>
              <span className="p-pill">5,2 kWp</span>
            </div>

            <div className="mt-7 space-y-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-2">
                  Conta de luz hoje
                </p>
                <p className="p-stat mt-1 font-display text-3xl font-light text-muted line-through decoration-muted-2/60">
                  R$ 620
                </p>
              </div>

              <div className="h-px w-full bg-line/70" aria-hidden />

              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                  Com SolarPrime
                </p>
                <p className="p-stat mt-1 font-display text-5xl font-light text-cream">
                  R$ 49
                  <span className="ml-2 align-middle text-sm text-muted">/mês</span>
                </p>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-[92%] rounded-full bg-[var(--accent)]" />
              </div>

              <p className="text-[11px] leading-relaxed text-muted">
                92% da conta compensada por créditos de geração. O restante é a taxa
                mínima de disponibilidade da concessionária.
              </p>
            </div>
          </div>
        }
      />

      <ProjectSection id="simulador" tone="soft">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead
              kicker="Simulador"
              title={
                <>
                  Veja o número <em className="text-[var(--accent)]">antes de falar com alguém</em>
                </>
              }
              lead="Sem cadastro e sem espera. Ajuste o valor da sua conta e veja potência, economia e payback na hora."
            />
            <CheckList
              columns={1}
              items={[
                "Projeto elétrico e estrutural assinado por engenheiro",
                "Homologação na concessionária por nossa conta",
                "Instalação com equipe própria e limpeza final",
                "App de monitoramento configurado no seu celular",
              ]}
            />
            <p className="mt-8 flex items-start gap-2 text-[11px] leading-relaxed text-muted-2">
              <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />
              Cada 1 kWp instalado evita cerca de 1,4 tonelada de CO₂ por ano. Um
              sistema residencial médio equivale a plantar 90 árvores anualmente.
            </p>
          </div>

          <SolarEstimator />
        </div>
      </ProjectSection>

      <ProjectSection id="beneficios">
        <SectionHead
          kicker="Por que SolarPrime"
          title={
            <>
              Energia barata é só <em className="text-[var(--accent)]">o começo</em>
            </>
          }
          lead="O que diferencia uma instalação é o que acontece depois dela: garantia, suporte e monitoramento."
        />
        <FeatureGrid
          items={[
            {
              icon: Sun,
              title: "Economia real",
              text: "Sistema dimensionado pelo seu histórico de consumo — sem painel a mais, sem painel a menos.",
            },
            {
              icon: Calculator,
              title: "Financiamento sem entrada",
              text: "BNDES, consórcio ou cartão. A parcela costuma ficar abaixo da conta de luz atual.",
            },
            {
              icon: Shield,
              title: "Garantia de 25 anos",
              text: "Painéis Tier 1 com garantia linear de performance. Inversor com 10 anos de cobertura.",
            },
            {
              icon: Clock,
              title: "Monitoramento no app",
              text: "Geração em tempo real, alerta de queda e relatório mensal de economia direto no celular.",
            },
          ]}
        />
      </ProjectSection>

      <ProjectSection id="como-funciona" tone="soft">
        <SectionHead
          kicker="Processo"
          title={
            <>
              Da simulação à <em className="text-[var(--accent)]">energia ligada</em>
            </>
          }
          lead="Cinco etapas, um responsável técnico e prazo combinado por escrito."
        />
        <Steps
          items={[
            {
              title: "Simulação e proposta",
              text: "Analisamos consumo, telhado e rede. Você recebe dimensionamento, investimento e economia estimada.",
            },
            {
              title: "Visita técnica",
              text: "Engenheiro confere estrutura, sombreamento e quadro elétrico antes de fechar o projeto.",
            },
            {
              title: "Projeto e homologação",
              text: "Projeto elétrico, ART e documentação protocolados na concessionária. Você não cuida de nada.",
            },
            {
              title: "Instalação",
              text: "Equipe própria, em até 7 dias após a aprovação. Estrutura, cabeamento e inversor no mesmo dia.",
            },
            {
              title: "Ativação e acompanhamento",
              text: "Sistema ligado, app configurado e acompanhamento nos primeiros meses de geração.",
            },
          ]}
        />
        <div className="mt-8">
          <Stats
            items={[
              { value: "500+", label: "instalações" },
              { value: "25", label: "anos de garantia" },
              { value: "7", label: "dias para instalar" },
              { value: "92%", label: "economia média" },
            ]}
          />
        </div>
        <p className="mt-8 flex items-start gap-2 text-[11px] leading-relaxed text-muted-2">
          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />
          Atendemos residências, comércios e propriedades rurais em São Paulo e
          interior. Para outras regiões, consulte disponibilidade.
        </p>
      </ProjectSection>

      <ProjectSection id="faq">
        <SectionHead
          kicker="Dúvidas frequentes"
          title={
            <>
              O que todo mundo <em className="text-[var(--accent)]">pergunta</em>
            </>
          }
        />
        <ProjectFaq items={faqs} />
      </ProjectSection>

      <CtaSection
        kicker="Próximo passo"
        title={
          <>
            Comece a economizar <em className="text-[var(--accent)]">no próximo ciclo</em>
          </>
        }
        text="Envie o valor da sua conta e a cidade. Devolvemos a estimativa revisada por um engenheiro em até um dia útil — sem compromisso."
        primary={
          <ProjectButton
            href={waLink(
              "Olá! Quero um orçamento de energia solar. Minha conta média é R$ ___ e moro em ___.",
            )}
            external
          >
            Pedir orçamento no WhatsApp
          </ProjectButton>
        }
        secondary={
          <ProjectButton href="#simulador" variant="outline">
            Refazer a simulação
          </ProjectButton>
        }
        note="Projeto conceitual desenvolvido pela AUREN"
      />
    </>
  );
}
