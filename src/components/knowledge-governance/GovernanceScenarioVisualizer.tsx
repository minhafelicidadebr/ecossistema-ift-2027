/**
 * Seção 01 · Cenários Aplicados & Predição (Visualização de Dados Editorial)
 *
 * Apresenta 4 cenários fictícios ilustrativos (Empresa NR-1, Escola Pública LGPD,
 * Comunidade/Território FIB Cidades e Ecossistema Multi-SaaS) com:
 * - Gráfico comparativo de indicadores na régua 0–100 (Recharts BarChart);
 * - Projeção de 12 semanas comparando inércia vs. plano recomendado (Recharts AreaChart);
 * - Tabela de grupos demonstrando supressão real de privacidade (k < 5);
 * - Plano de orientação estruturado em 4 camadas.
 */

import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Lock, ShieldCheck } from "lucide-react";
import type { AppliedPredictionScenario } from "@/lib/knowledge/superIntersectionMatrixRag";
import { CANONICAL_4_TIERS, type CanonicalScoreTier } from "@/lib/knowledge/psychometricNormalizer";
import { InfoTriggerButton } from "./ScientificPrincipleModal";
import type { ScientificPrincipleId } from "./scientificPrinciplesData";

interface GovernanceScenarioVisualizerProps {
  readonly scenarios: readonly AppliedPredictionScenario[];
  readonly onOpenPrinciple: (id: ScientificPrincipleId) => void;
}

const TIER_COLORS: Record<CanonicalScoreTier, string> = {
  fraco: "#B91C1C",
  medio: "#B45309",
  bom: "#047857",
  muito_bom: "#1D4ED8",
};

const TIER_LABELS: Record<CanonicalScoreTier, string> = {
  fraco: "Fraco",
  medio: "Médio",
  bom: "Bom",
  muito_bom: "Muito Bom",
};

const SCENARIO_SHORT_TABS: Record<string, string> = {
  empresa_nr1_operacao: "Empresa · NR-1",
  escola_ensino_medio_lgpd: "Escola · LGPD",
  comunidade_fib_cidades_df: "Comunidade · FIB",
  ecossistema_combo_federado: "Combo Multi-SaaS",
};

export function GovernanceScenarioVisualizer({
  scenarios,
  onOpenPrinciple,
}: GovernanceScenarioVisualizerProps) {
  const [selectedId, setSelectedId] = useState<string>(scenarios[0]?.id ?? "");
  const activeScenario =
    scenarios.find((s) => s.id === selectedId) ?? scenarios[0];

  if (!activeScenario) return null;

  return (
    <section id="cenarios" className="scroll-mt-24 border-t border-stone-200 py-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-amber-800">
            01. Cenários Fictícios &amp; Predição Aplicada
          </p>
          <div className="mt-2 flex items-center gap-3">
            <h2 className="font-['Fraunces',serif] text-2xl font-semibold text-stone-900 sm:text-3xl">
              Como a matriz interpreta grupos reais na prática
            </h2>
            <InfoTriggerButton
              principleId="scenario_prediction"
              onOpen={onOpenPrinciple}
              label="Ver princípio científico da modelagem de cenários"
            />
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
            Explore simulações ilustrativas em empresa, escola, comunidade e assinatura integrada.
            Note como grupos com menos de 5 pessoas são ocultados automaticamente e como cada perfil
            recebe recomendações proporcionais à faixa identificada.
          </p>
        </div>

        {/* Seletor segmentado de cenários */}
        <div
          role="tablist"
          aria-label="Selecionar cenário aplicado"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-stone-200 bg-stone-100/80 p-1"
        >
          {scenarios.map((scenario) => {
            const isSelected = scenario.id === activeScenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(scenario.id)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                  isSelected
                    ? "bg-white text-stone-900 shadow-sm"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {SCENARIO_SHORT_TABS[scenario.id] ?? scenario.titlePtBr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cabeçalho do Cenário Ativo */}
      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-stone-500">
              {activeScenario.categoryLabelPtBr}
            </p>
            <h3 className="mt-1 font-['Fraunces',serif] text-xl font-semibold text-stone-900 sm:text-2xl">
              {activeScenario.titlePtBr}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {activeScenario.contextSummaryPtBr}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-x-6 gap-y-2 border-t border-stone-100 pt-4 text-xs text-stone-600 lg:border-t-0 lg:pt-0 lg:text-right">
            <div>
              <span className="block text-stone-500">Respondentes</span>
              <span className="font-mono text-lg font-semibold tabular-nums text-stone-900">
                N = {activeScenario.totalRespondents}
              </span>
            </div>
            <div>
              <span className="block text-stone-500">Grupos ocultados (k &lt; 5)</span>
              <span className="font-mono text-lg font-semibold tabular-nums text-amber-800">
                {activeScenario.suppressedSubgroupsCount}
              </span>
            </div>
          </div>
        </div>

        {/* Instrumentos utilizados (metadata limpa, sem pills) */}
        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
          <span className="font-medium text-stone-700">Instrumentos combinados:</span>
          {activeScenario.instrumentsUsed.map((inst, idx) => (
            <span key={inst} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{inst}</span>
            </span>
          ))}
        </div>

        {/* Grid principal de Visualização de Dados (2 gráficos lado a lado) */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Gráfico 1: Perfil dos Indicadores na Régua 0-100 */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-stone-900">
                  Retrato Atual por Indicador (Régua Unificada 0–100)
                </h4>
                <p className="mt-0.5 text-xs text-stone-500">
                  Fatores de risco já estão invertidos: barras maiores indicam maior proteção.
                </p>
              </div>
              <InfoTriggerButton
                principleId="polarity_inversion"
                onOpen={onOpenPrinciple}
                label="Entender a inversão de polaridade nos gráficos"
              />
            </div>

            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[...activeScenario.indicatorProfile]}
                  layout="vertical"
                  margin={{ top: 8, right: 24, left: 12, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: "#57534E", fontFamily: "JetBrains Mono, monospace" }}
                  />
                  <YAxis
                    type="category"
                    dataKey="shortAxisLabel"
                    width={92}
                    tick={{ fontSize: 11, fill: "#1C1917" }}
                  />
                  <ReferenceLine x={40} stroke="#B91C1C" strokeDasharray="3 3" strokeOpacity={0.5} />
                  <ReferenceLine x={65} stroke="#047857" strokeDasharray="3 3" strokeOpacity={0.5} />
                  <Tooltip
                    cursor={{ fill: "#F5F5F4" }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const item = payload[0].payload as (typeof activeScenario.indicatorProfile)[number];
                      return (
                        <div className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs shadow-md">
                          <p className="font-semibold text-stone-900">{item.labelPtBr}</p>
                          <p className="mt-1 font-mono tabular-nums text-stone-800">
                            Índice: {item.score0To100}/100 · Faixa {TIER_LABELS[item.tier]}
                          </p>
                          <p className="mt-0.5 text-stone-500">{item.nativeReadingPtBr}</p>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="score0To100" radius={[0, 6, 6, 0]} barSize={20}>
                    {activeScenario.indicatorProfile.map((entry) => (
                      <Cell key={entry.indicatorId} fill={TIER_COLORS[entry.tier]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Legenda explícita com texto + cor (acessibilidade daltônica) */}
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-stone-600">
              {CANONICAL_4_TIERS.map((tier) => (
                <span key={tier.id} className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-xs"
                    style={{ backgroundColor: tier.hexAccent }}
                    aria-hidden="true"
                  />
                  <span>
                    {tier.shortLabelPtBr} ({tier.minScore}–{tier.maxScore})
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Gráfico 2: Projeção Comparativa de 12 Semanas */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-stone-900">
                  Predição Ilustrativa em 12 Semanas
                </h4>
                <p className="mt-0.5 text-xs text-stone-500">
                  Comparativo entre manter a rotina atual e aplicar o plano integrado.
                </p>
              </div>
              <InfoTriggerButton
                principleId="scenario_prediction"
                onOpen={onOpenPrinciple}
                label="Ver metodologia da curva de predição"
              />
            </div>

            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={[...activeScenario.prediction12Weeks]}
                  margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
                >
                  <defs>
                    <linearGradient id="planGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0F766E" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#0F766E" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                  <XAxis
                    dataKey="weekLabel"
                    tick={{ fontSize: 11, fill: "#57534E", fontFamily: "JetBrains Mono, monospace" }}
                  />
                  <YAxis
                    domain={[20, 100]}
                    tick={{ fontSize: 11, fill: "#57534E", fontFamily: "JetBrains Mono, monospace" }}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      return (
                        <div className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs shadow-md">
                          <p className="font-mono font-semibold text-stone-900">{label}</p>
                          <p className="mt-1 text-teal-800">
                            Com plano recomendado:{" "}
                            <span className="font-mono font-semibold tabular-nums">
                              {payload[0]?.value}/100
                            </span>
                          </p>
                          <p className="text-stone-500">
                            Sem intervenção:{" "}
                            <span className="font-mono tabular-nums">{payload[1]?.value}/100</span>
                          </p>
                        </div>
                      );
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="comPlanoRecomendado"
                    name="Com Plano Recomendado"
                    stroke="#0F766E"
                    strokeWidth={2.5}
                    fill="url(#planGradient)"
                  />
                  <Area
                    type="monotone"
                    dataKey="semIntervencao"
                    name="Sem Intervenção"
                    stroke="#78716C"
                    strokeWidth={2}
                    strokeDasharray="5 4"
                    fill="transparent"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-stone-500">
              {activeScenario.predictionMethodNotePtBr}
            </p>
          </div>
        </div>

        {/* Tabela de Privacidade Agregada (k >= 5) */}
        <div className="mt-10 border-t border-stone-200 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <h4 className="text-sm font-semibold text-stone-900">
                  Recorte Agregado com Proteção de Sigilo (k ≥ 5)
                </h4>
              </div>
              <p className="mt-1 text-xs text-stone-600">
                {activeScenario.privacyRuleSummaryPtBr}
              </p>
            </div>
            <InfoTriggerButton
              principleId="privacy_k_anonymity"
              onOpen={onOpenPrinciple}
              label="Ver princípio científico do k-anonimato"
            />
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-stone-200 text-stone-500">
                  <th className="py-2.5 pr-4 font-medium">Subgrupo / Recorte</th>
                  <th className="py-2.5 px-3 text-right font-medium">Respondentes</th>
                  <th className="py-2.5 px-3 text-right font-medium">Índice (0–100)</th>
                  <th className="py-2.5 px-3 font-medium">Classificação</th>
                  <th className="py-2.5 pl-3 font-medium">Leitura para Decisão</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {activeScenario.subgroupsTable.map((row) => (
                  <tr
                    key={row.subgroupNamePtBr}
                    className={row.suppressed ? "bg-amber-50/50" : "hover:bg-stone-50"}
                  >
                    <td className="py-3 pr-4 font-medium text-stone-900">
                      {row.subgroupNamePtBr}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-stone-700">
                      n = {row.sampleSize}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-semibold tabular-nums text-stone-900">
                      {row.suppressed ? (
                        <span className="inline-flex items-center gap-1 text-amber-800">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          Suprimido
                        </span>
                      ) : (
                        `${row.overallScore0To100}/100`
                      )}
                    </td>
                    <td className="py-3 px-3 font-medium text-stone-800">
                      {row.tierLabelPtBr}
                    </td>
                    <td className="py-3 pl-3 text-stone-600">{row.highlightNotePtBr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Síntese e Plano em 4 Camadas */}
        <div className="mt-8 grid gap-8 border-t border-stone-200 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h4 className="text-sm font-semibold text-stone-900">
              Principais leituras deste cenário
            </h4>
            <ul className="mt-3 space-y-3">
              {activeScenario.keyFindingsPtBr.map((finding, idx) => (
                <li key={idx} className="flex gap-3 text-xs leading-relaxed text-stone-700">
                  <span className="font-mono font-semibold tabular-nums text-amber-800">
                    0{idx + 1}
                  </span>
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-stone-900">
                Plano de Recomendação em 4 Camadas
              </h4>
              <InfoTriggerButton
                principleId="nr1_hierarchy"
                onOpen={onOpenPrinciple}
                label="Ver hierarquia de prevenção NR-1 e Oxford DRIVER"
              />
            </div>

            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div className="border-t border-stone-200 pt-3">
                <p className="text-[11px] font-semibold text-teal-800">
                  Camada 1 · Prática Imediata (1–10 min)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-700">
                  {activeScenario.recommendedActions4Layers.immediateMicroPractice}
                </p>
              </div>
              <div className="border-t border-stone-200 pt-3">
                <p className="text-[11px] font-semibold text-amber-800">
                  Camada 2 · Aprofundamento Científico
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-700">
                  {activeScenario.recommendedActions4Layers.scientificContent}
                </p>
              </div>
              <div className="border-t border-stone-200 pt-3">
                <p className="text-[11px] font-semibold text-stone-800">
                  Camada 3 · Trilha no Ecossistema SaaS
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-700">
                  {activeScenario.recommendedActions4Layers.saasTrack}
                </p>
              </div>
              <div className="border-t border-stone-200 pt-3">
                <p className="text-[11px] font-semibold text-red-800">
                  Camada 4 · Ação Coletiva &amp; Governança
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-700">
                  {activeScenario.recommendedActions4Layers.collectiveGovernance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
