"use client";

import { useId, useState, type CSSProperties } from "react";
import { waLink } from "@/lib/site";
import { ArrowUpRight, WhatsApp } from "@/components/Icons";

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

const TARIFA = 0.95; // R$/kWh (média residencial)
const GERACAO = 4.2; // kWh por kWp por dia (média Brasil)
const CUSTO_KWP = 4200; // R$ por kWp instalado
const AUTOCONSUMO = 0.92; // fração da conta compensada

type Result = {
  consumo: number;
  kwp: number;
  investimento: number;
  economiaMes: number;
  economiaAno: number;
  payback: number;
  restante: number;
};

function estimate(bill: number): Result | null {
  if (!Number.isFinite(bill) || bill < 50) return null;

  const consumo = bill / TARIFA;
  const kwp = Math.max(1.2, Math.round((consumo / (30 * GERACAO)) * 10) / 10);
  const investimento = Math.round((kwp * CUSTO_KWP) / 100) * 100;
  const economiaMes = Math.round(bill * AUTOCONSUMO);
  const economiaAno = economiaMes * 12;

  return {
    consumo: Math.round(consumo),
    kwp,
    investimento,
    economiaMes,
    economiaAno,
    payback: Math.round((investimento / economiaAno) * 10) / 10,
    restante: bill - economiaMes,
  };
}

export function SolarEstimator() {
  const uid = useId();
  const [billInput, setBillInput] = useState("450");
  const [tipo, setTipo] = useState("Residencial");
  const [cidade, setCidade] = useState("");

  const bill = Number(billInput);
  const result = estimate(bill);
  const message = result
    ? [
        "Olá! Fiz a simulação no site da SolarPrime.",
        `Tipo de imóvel: ${tipo}`,
        cidade ? `Cidade: ${cidade}` : "",
        `Conta média: ${brl.format(bill)}`,
        `Estimativa: ${result.kwp} kWp · economia de ${brl.format(result.economiaMes)}/mês · payback em ${result.payback} anos.`,
        "Quero receber o orçamento oficial.",
      ]
        .filter(Boolean)
        .join("\n")
    : "";

  return (
    <div className="p-card rounded-2xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor={`${uid}-bill`}
            className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-muted-2"
          >
            Valor médio da conta de luz
          </label>
          <div className="flex items-baseline gap-3">
            <span className="font-display text-xl text-muted-2">R$</span>
            <input
              id={`${uid}-bill`}
              type="number"
              inputMode="numeric"
              min={50}
              max={20000}
              step={10}
              value={billInput}
              onChange={(event) => setBillInput(event.target.value)}
              className="field-money"
            />
          </div>
          <input
            type="range"
            min={80}
            max={3000}
            step={10}
            value={Math.min(Math.max(bill || 450, 80), 3000)}
            onChange={(event) => setBillInput(event.target.value)}
            aria-label="Ajustar valor da conta de luz"
            className="range mt-4"
            style={
              {
                "--fill": `${Math.min(
                  100,
                  Math.max(0, (((bill || 450) - 80) / (3000 - 80)) * 100),
                )}%`,
              } as CSSProperties
            }
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-tipo`}
            className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-muted-2"
          >
            Tipo de imóvel
          </label>
          <select
            id={`${uid}-tipo`}
            value={tipo}
            onChange={(event) => setTipo(event.target.value)}
            className="field"
          >
            <option>Residencial</option>
            <option>Comercial</option>
            <option>Rural</option>
            <option>Industrial</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${uid}-cidade`}
            className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-muted-2"
          >
            Cidade (opcional)
          </label>
          <input
            id={`${uid}-cidade`}
            type="text"
            value={cidade}
            onChange={(event) => setCidade(event.target.value)}
            placeholder="Ex.: Campinas, SP"
            autoComplete="address-level2"
            className="field"
          />
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-[var(--accent-line)] bg-[var(--accent-soft)] p-5">
        {result ? (
          <>
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted-2">
              Estimativa para {brl.format(bill)}/mês
            </p>

            <div className="mt-3 grid grid-cols-3 gap-3">
              <output htmlFor={`${uid}-bill`} className="block">
                <span className="p-stat block font-display text-2xl font-light text-cream sm:text-3xl">
                  {result.kwp.toLocaleString("pt-BR")}
                </span>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.16em] text-muted-2">
                  kWp instalados
                </span>
              </output>
              <output htmlFor={`${uid}-bill`} className="block">
                <span className="p-stat block font-display text-2xl font-light text-[var(--accent)] sm:text-3xl">
                  {brl.format(result.economiaMes)}
                </span>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.16em] text-muted-2">
                  economia/mês
                </span>
              </output>
              <output htmlFor={`${uid}-bill`} className="block">
                <span className="p-stat block font-display text-2xl font-light text-cream sm:text-3xl">
                  {result.payback.toString().replace(".", ",")}
                </span>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.16em] text-muted-2">
                  anos de payback
                </span>
              </output>
            </div>

            <div className="mt-5 space-y-2.5">
              <div>
                <div className="flex items-baseline justify-between text-[11px] text-muted">
                  <span>Conta hoje</span>
                  <span className="p-stat">{brl.format(bill)}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-muted-2/60" style={{ width: "100%" }} />
                </div>
              </div>
              <div>
                <div className="flex items-baseline justify-between text-[11px] text-muted">
                  <span>Com SolarPrime</span>
                  <span className="p-stat text-[var(--accent)]">{brl.format(result.restante)}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: `${Math.max(4, (result.restante / bill) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 text-[10px] leading-relaxed text-muted-2">
              Investimento estimado: {brl.format(result.investimento)} · economia de{" "}
              {brl.format(result.economiaAno)} por ano · consumo de {result.consumo} kWh/mês.
            </p>
          </>
        ) : (
          <p className="text-sm text-muted">
            Informe um valor de conta a partir de R$ 50 para ver a estimativa.
          </p>
        )}
      </div>

      <a
        href={waLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="p-btn mt-5 flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em]"
      >
        <WhatsApp className="h-4 w-4" aria-hidden />
        Receber orçamento no WhatsApp
        <ArrowUpRight className="h-4 w-4" aria-hidden />
      </a>

      <p className="mt-3 text-center text-[10px] leading-relaxed text-muted-2">
        Estimativa com tarifa de R$ 0,95/kWh e geração de 4,2 kWh/kWp por dia.
        O valor final depende da visita técnica.
      </p>
    </div>
  );
}
