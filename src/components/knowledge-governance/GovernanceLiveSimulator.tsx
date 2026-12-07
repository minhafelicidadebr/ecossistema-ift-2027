/**
 * Seção 03 · Simulador Ao Vivo de Predição, Privacidade (k ≥ 5) & Gamificação Federada
 *
 * Consome diretamente a rota protegida `POST /api/knowledge-governance/simulate` no backend
 * para que gestores e pesquisadores testem combinações reais de nota bruta, tamanho de grupo,
 * faixa etária, setor e aplicativos contratados (APP-01, APP-02, APP-03).
 */

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import type {
  MatrixIndicatorNode,
  MatrixSimulationResponse,
} from "@/lib/knowledge/superIntersectionMatrixRag";
import type {
  EcosystemTargetApp,
  ParticipantAudienceProfile,
} from "@/lib/knowledge/psychometricNormalizer";
import { InfoTriggerButton } from "./ScientificPrincipleModal";
import type { ScientificPrincipleId } from "./scientificPrinciplesData";

interface GovernanceLiveSimulatorProps {
  readonly token: string;
  readonly indicators: readonly MatrixIndicatorNode[];
  readonly onOpenPrinciple: (id: ScientificPrincipleId) => void;
  readonly onUnauthorized: () => void;
}

interface ScaleConfig {
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly defaultValue: number;
  readonly labelPtBr: string;
  readonly hasSecondaryProbability?: boolean;
}

function getScaleConfigForIndicator(node: MatrixIndicatorNode): ScaleConfig {
  switch (node.instrumentId) {
    case "mini_perma_v2":
      return {
        min: 4,
        max: 20,
        step: 1,
        defaultValue: 10,
        labelPtBr: "Soma bruta PERMA+V (4 a 20)",
      };
    case "fib_t_2020":
      return {
        min: 0,
        max: 4,
        step: 0.1,
        defaultValue: 2.1,
        labelPtBr: "Média do Fator FIB-T (0,0 a 4,0)",
      };
    case "fib_cidades_2024":
      return {
        min: 1,
        max: 5,
        step: 0.1,
        defaultValue: node.polarity === "risk_exposure" ? 3.8 : 2.6,
        labelPtBr: "Média FIB Cidades (1,0 a 5,0)",
      };
    case "copsoq_ii_media_76":
      return {
        min: 1,
        max: 5,
        step: 0.1,
        defaultValue: node.polarity === "risk_exposure" ? 3.8 : 2.2,
        labelPtBr: "Média Subescala COPSOQ II (1,0 a 5,0)",
      };
    case "via_efc_24":
      return {
        min: 0,
        max: 4,
        step: 0.1,
        defaultValue: 2.4,
        labelPtBr: "Média Força VIA / EFC (0,0 a 4,0)",
      };
    case "nr1_gro_5x5":
    default:
      return {
        min: 1,
        max: 5,
        step: 1,
        defaultValue: 4,
        labelPtBr: "Severidade NR-1 (1 a 5)",
        hasSecondaryProbability: true,
      };
  }
}

const AUDIENCE_OPTIONS: readonly { id: ParticipantAudienceProfile; label: string }[] = [
  { id: "trabalhador", label: "Colaborador" },
  { id: "lider_rh_sst", label: "Líder / RH / SST" },
  { id: "educador", label: "Educador / Docente" },
  { id: "estudante", label: "Estudante / Jovem" },
  { id: "cidadao_gestor", label: "Cidadão / Gestor Público" },
];

const APP_OPTIONS: readonly { id: EcosystemTargetApp; label: string }[] = [
  { id: "APP-01", label: "APP-01 · Jovens & Escolas" },
  { id: "APP-02", label: "APP-02 · Formação 7 Eixos" },
  { id: "APP-03", label: "APP-03 · NR-1 Corporativo" },
];

export function GovernanceLiveSimulator({
  token,
  indicators,
  onOpenPrinciple,
  onUnauthorized,
}: GovernanceLiveSimulatorProps) {
  const defaultNode =
    indicators.find((i) => i.id === "copsoq_exigencias_sobrecarga") ?? indicators[0];
  const [indicatorId, setIndicatorId] = useState<string>(defaultNode?.id ?? "perma_v");
  const activeIndicator =
    indicators.find((i) => i.id === indicatorId) ?? indicators[0];
  const scaleConfig = activeIndicator
    ? getScaleConfigForIndicator(activeIndicator)
    : { min: 1, max: 5, step: 0.1, defaultValue: 3.5, labelPtBr: "Nota bruta" };

  const [rawPrimaryValue, setRawPrimaryValue] = useState<number>(scaleConfig.defaultValue);
  const [rawSecondaryValue, setRawSecondaryValue] = useState<number>(4);
  const [cohortSize, setCohortSize] = useState<number>(18);
  const [participantProfile, setParticipantProfile] =
    useState<ParticipantAudienceProfile>("trabalhador");
  const [participantAge, setParticipantAge] = useState<number>(17);
  const [sector, setSector] = useState<"ensino" | "servicos_empresas">("servicos_empresas");
  const [activeApps, setActiveApps] = useState<EcosystemTargetApp[]>([
    "APP-01",
    "APP-02",
    "APP-03",
  ]);

  const [result, setResult] = useState<MatrixSimulationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleIndicatorChange = (nextId: string) => {
    setIndicatorId(nextId);
    const nextNode = indicators.find((i) => i.id === nextId);
    if (nextNode) {
      setRawPrimaryValue(getScaleConfigForIndicator(nextNode).defaultValue);
    }
  };

  const toggleApp = (appId: EcosystemTargetApp) => {
    setActiveApps((prev) => {
      if (prev.includes(appId)) {
        return prev.length > 1 ? prev.filter((id) => id !== appId) : prev;
      }
      return [...prev, appId];
    });
  };

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      setLoading(true);
      setErrorMsg(null);
      fetch("/api/knowledge-governance/simulate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          indicatorId,
          rawPrimaryValue,
          rawSecondaryValue: scaleConfig.hasSecondaryProbability ? rawSecondaryValue : undefined,
          cohortSize,
          participantProfile,
          participantAge: activeIndicator?.instrumentId === "via_efc_24" ? participantAge : undefined,
          sector: activeIndicator?.instrumentId === "copsoq_ii_media_76" ? sector : undefined,
          activeEntitlements: activeApps,
        }),
      })
        .then(async (res) => {
          if (res.status === 401) {
            onUnauthorized();
            return null;
          }
          const data = (await res.json()) as {
            ok?: boolean;
            simulation?: MatrixSimulationResponse;
            error?: string;
          };
          if (!res.ok || !data.simulation) {
            throw new Error(data.error || "Não foi possível simular este cenário.");
          }
          return data.simulation;
        })
        .then((sim) => {
          if (!cancelled && sim) {
            setResult(sim);
          }
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setErrorMsg(err instanceof Error ? err.message : "Erro ao executar simulação.");
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 160);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [
    token,
    indicatorId,
    rawPrimaryValue,
    rawSecondaryValue,
    cohortSize,
    participantProfile,
    participantAge,
    sector,
    activeApps,
    scaleConfig.hasSecondaryProbability,
    activeIndicator?.instrumentId,
    onUnauthorized,
  ]);

  return (
    <section id="simulador" className="scroll-mt-24 border-t border-stone-200 py-14">
      <div className="max-w-3xl">
        <p className="text-xs font-medium tracking-wide text-amber-800">
          03. Laboratório de Simulação &amp; Ecossistema Integrado
        </p>
        <div className="mt-2 flex items-center gap-3">
          <h2 className="font-['Fraunces',serif] text-2xl font-semibold text-stone-900 sm:text-3xl">
            Teste fórmulas, bloqueio de privacidade e pontuação entre apps
          </h2>
          <InfoTriggerButton
            principleId="federated_saas"
            onOpen={onOpenPrinciple}
            label="Ver princípio científico do roteamento federado entre SaaS"
          />
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
          Altere a pontuação bruta de qualquer instrumento, reduza o tamanho do grupo abaixo de 5
          pessoas para observar o escudo de privacidade entrar em ação e selecione quais aplicativos
          o participante possui ativos.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Painel de Controles (Esquerda) */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-5">
          <div className="space-y-5">
            <div>
              <label
                htmlFor="sim-indicator"
                className="block text-xs font-semibold text-stone-800"
              >
                Instrumento e indicador
              </label>
              <select
                id="sim-indicator"
                value={indicatorId}
                onChange={(e) => handleIndicatorChange(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
              >
                {indicators.map((ind) => (
                  <option key={ind.id} value={ind.id}>
                    {ind.instrumentShortLabel} · {ind.indicatorNamePtBr}
                  </option>
                ))}
              </select>
            </div>

            {/* Slider da Nota Bruta */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-raw" className="font-semibold text-stone-800">
                  {scaleConfig.labelPtBr}
                </label>
                <span className="font-mono font-semibold tabular-nums text-stone-900">
                  {scaleConfig.step < 1 ? rawPrimaryValue.toFixed(1) : rawPrimaryValue}
                </span>
              </div>
              <input
                id="sim-raw"
                type="range"
                min={scaleConfig.min}
                max={scaleConfig.max}
                step={scaleConfig.step}
                value={rawPrimaryValue}
                onChange={(e) => setRawPrimaryValue(Number(e.target.value))}
                className="mt-2 w-full accent-stone-900"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-stone-400">
                <span>{scaleConfig.min}</span>
                <span>{scaleConfig.max}</span>
              </div>
            </div>

            {/* Probabilidade extra para NR-1 5x5 */}
            {scaleConfig.hasSecondaryProbability && (
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="sim-prob" className="font-semibold text-stone-800">
                    Probabilidade NR-1 (1 a 5)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-stone-900">
                    {rawSecondaryValue}
                  </span>
                </div>
                <input
                  id="sim-prob"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={rawSecondaryValue}
                  onChange={(e) => setRawSecondaryValue(Number(e.target.value))}
                  className="mt-2 w-full accent-stone-900"
                />
              </div>
            )}

            {/* Controle de tamanho de grupo para testar k-anonimato */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-cohort" className="font-semibold text-stone-800">
                  Tamanho do grupo avaliado (teste k &lt; 5)
                </label>
                <span
                  className={`font-mono font-semibold tabular-nums ${
                    cohortSize < 5 ? "text-amber-800" : "text-teal-800"
                  }`}
                >
                  n = {cohortSize}
                </span>
              </div>
              <input
                id="sim-cohort"
                type="range"
                min={1}
                max={60}
                step={1}
                value={cohortSize}
                onChange={(e) => setCohortSize(Number(e.target.value))}
                className="mt-2 w-full accent-amber-700"
              />
              <div className="mt-1 flex justify-between text-[10px] text-stone-500">
                <span>1–4: sigilo bloqueia exibição</span>
                <span>≥ 5: agregado liberado</span>
              </div>
            </div>

            {/* Setor COPSOQ ou Idade VIA quando aplicável */}
            {activeIndicator?.instrumentId === "copsoq_ii_media_76" && (
              <div>
                <span className="block text-xs font-semibold text-stone-800">
                  Benchmark setorial (COPSOQ II)
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {[
                    { id: "servicos_empresas" as const, label: "Empresas / Serviços" },
                    { id: "ensino" as const, label: "Setor de Ensino" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSector(opt.id)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                        sector === opt.id
                          ? "border-stone-900 bg-stone-900 text-white"
                          : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeIndicator?.instrumentId === "via_efc_24" && (
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="sim-age" className="font-semibold text-stone-800">
                    Idade do participante (calibragem ≤ 19 anos)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-stone-900">
                    {participantAge} anos
                  </span>
                </div>
                <input
                  id="sim-age"
                  type="range"
                  min={14}
                  max={55}
                  step={1}
                  value={participantAge}
                  onChange={(e) => setParticipantAge(Number(e.target.value))}
                  className="mt-2 w-full accent-stone-900"
                />
              </div>
            )}

            {/* Perfil */}
            <div>
              <label htmlFor="sim-profile" className="block text-xs font-semibold text-stone-800">
                Perfil de atuação
              </label>
              <select
                id="sim-profile"
                value={participantProfile}
                onChange={(e) =>
                  setParticipantProfile(e.target.value as ParticipantAudienceProfile)
                }
                className="mt-1.5 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
              >
                {AUDIENCE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Apps Ativos (Combo) */}
            <div>
              <span className="block text-xs font-semibold text-stone-800">
                Aplicativos contratados pelo participante
              </span>
              <div className="mt-2 space-y-1.5">
                {APP_OPTIONS.map((app) => {
                  const checked = activeApps.includes(app.id);
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => toggleApp(app.id)}
                      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                        checked
                          ? "border-stone-900 bg-stone-900 text-white"
                          : "border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
                      }`}
                    >
                      <span className="font-medium">{app.label}</span>
                      <span className="font-mono text-[11px]">
                        {checked ? "Ativo" : "Inativo"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Painel de Resultados ao Vivo (Direita) */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-7">
          {errorMsg && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {errorMsg}
            </div>
          )}

          {!result ? (
            <div className="flex h-80 items-center justify-center text-xs text-stone-500">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Calculando projeção no servidor...
            </div>
          ) : (
            <div className="space-y-6">
              {/* Cabeçalho de Resultado */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5">
                <div>
                  <p className="text-xs text-stone-500">
                    {result.indicator.instrumentShortLabel} · Leitura original:{" "}
                    <span className="font-mono font-medium text-stone-800">
                      {result.normalization.rawDisplay}
                    </span>
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-3">
                    <span className="font-mono text-3xl font-bold tabular-nums text-stone-900">
                      {result.normalization.canonicalScore0To100}
                      <span className="text-base font-normal text-stone-400">/100</span>
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: result.normalization.tier.hexAccent }}
                    >
                      {result.normalization.tier.labelPtBr}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-600">
                    {result.normalization.nativeClassificationLabel}
                  </p>
                  {result.normalization.developmentalOrSectorNote && (
                    <p className="mt-2 text-xs leading-relaxed text-amber-900">
                      {result.normalization.developmentalOrSectorNote}
                    </p>
                  )}
                </div>

                {loading && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-stone-400">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Atualizando
                  </span>
                )}
              </div>

              {/* Status do Escudo de Privacidade k >= 5 */}
              <div
                className={`rounded-xl border p-4 text-xs ${
                  result.privacyGuard.isSuppressed
                    ? "border-amber-300 bg-amber-50/70 text-amber-950"
                    : "border-emerald-200 bg-emerald-50/50 text-emerald-950"
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {result.privacyGuard.isSuppressed ? (
                    <Lock className="h-4 w-4 text-amber-800" aria-hidden="true" />
                  ) : (
                    <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  )}
                  <span>{result.privacyGuard.statusLabelPtBr}</span>
                </div>
                <p className="mt-1 leading-relaxed opacity-90">
                  {result.privacyGuard.explanationPtBr}
                </p>
              </div>

              {/* Mini Gráfico de Projeção 12 Semanas */}
              <div>
                <p className="text-xs font-semibold text-stone-800">
                  Trajetória projetada para este perfil (12 semanas)
                </p>
                <div className="mt-2 h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={[...result.projected12Weeks]}
                      margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                      <XAxis
                        dataKey="weekLabel"
                        tick={{ fontSize: 10, fill: "#57534E", fontFamily: "JetBrains Mono, monospace" }}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={{ fontSize: 10, fill: "#57534E", fontFamily: "JetBrains Mono, monospace" }}
                      />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="comPlanoRecomendado"
                        name="Com plano"
                        stroke="#0F766E"
                        strokeWidth={2}
                        fill="#CCFBF1"
                        fillOpacity={0.45}
                      />
                      <Area
                        type="monotone"
                        dataKey="semIntervencao"
                        name="Sem ação"
                        stroke="#78716C"
                        strokeDasharray="4 4"
                        fill="transparent"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Ação imediata + Medida coletiva */}
              <div className="grid gap-4 border-t border-stone-200 pt-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold text-teal-800">
                    Prática recomendada agora
                  </p>
                  <p className="mt-1 text-xs font-semibold text-stone-900">
                    {result.prescription.layer1MicroPractice.titlePtBr} (
                    {result.prescription.layer1MicroPractice.durationLabel})
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    {result.prescription.layer1MicroPractice.actionPtBr}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-red-800">
                    Ação coletiva / NR-1 sugerida
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-700">
                    {result.prescription.layer4CollectiveNr1Driver.collectiveInterventionPtBr}
                  </p>
                </div>
              </div>

              {/* Roteamento Federado Multi-SaaS sem Conflito */}
              <div className="border-t border-stone-200 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-stone-900">
                    Distribuição Federada entre Aplicativos (Evento Único)
                  </p>
                  <span className="font-mono text-[11px] text-stone-500">
                    {result.federatedRouting.comboPassportActive
                      ? `Passaporte Combo (${result.federatedRouting.totalActiveApps} apps)`
                      : "App individual ativo"}
                  </span>
                </div>
                <div className="mt-3 divide-y divide-stone-100 rounded-xl border border-stone-200">
                  {result.federatedRouting.appEvaluations.map((ev) => (
                    <div
                      key={ev.appId}
                      className={`flex flex-col gap-1 px-3.5 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between ${
                        ev.entitled ? "bg-white" : "bg-stone-50 text-stone-400"
                      }`}
                    >
                      <div>
                        <span className="font-mono font-semibold text-stone-900">{ev.appId}</span>
                        <span className="mx-1.5 text-stone-300">·</span>
                        <span className={ev.entitled ? "font-medium text-stone-800" : ""}>
                          {ev.appNamePtBr}
                        </span>
                        <p className="mt-0.5 text-[11px] text-stone-500">
                          {ev.localRuleAppliedPtBr}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-teal-800">
                        {ev.entitled ? `+${ev.xpAwarded} pts` : "Isolado"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
