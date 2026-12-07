/**
 * Página Restrita de Governança Científica, Apresentação Metodológica & Predição de Cenários
 * Rotas: `/governanca-matriz` e `/matriz-inteligencia`
 *
 * - Acesso protegido exclusivamente por senha verificada no backend (`/api/knowledge-governance/auth`);
 * - Token Bearer mantido apenas em memória React (zero persistência em localStorage/sessionStorage);
 * - Narrativa editorial de fácil compreensão apoiada por visualizações de dados (Recharts),
 *   cenários fictícios com supressão real de privacidade (k ≥ 5), simulador ao vivo e janelas
 *   instrucionais gráficas acionadas por botões discretos "i".
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ChevronDown,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LogOut,
  Search,
} from "lucide-react";
import type {
  AppliedPredictionScenario,
  MatrixIndicatorNode,
} from "@/lib/knowledge/superIntersectionMatrixRag";
import type {
  AssessmentPluginDescriptor,
  CanonicalTierSpec,
} from "@/lib/knowledge/psychometricNormalizer";
import type {
  BenchmarkMethodologySpec,
  ScientificReferenceRecord,
} from "@/lib/knowledge/scientificBibliographyRegistry";
import {
  InfoTriggerButton,
  ScientificPrincipleModal,
} from "@/components/knowledge-governance/ScientificPrincipleModal";
import type { ScientificPrincipleId } from "@/components/knowledge-governance/scientificPrinciplesData";
import { GovernanceScenarioVisualizer } from "@/components/knowledge-governance/GovernanceScenarioVisualizer";
import { GovernanceMatrixExplorer } from "@/components/knowledge-governance/GovernanceMatrixExplorer";
import { GovernanceLiveSimulator } from "@/components/knowledge-governance/GovernanceLiveSimulator";

interface GovernancePayload {
  readonly tiers: readonly CanonicalTierSpec[];
  readonly plugins: readonly AssessmentPluginDescriptor[];
  readonly methodologies: readonly BenchmarkMethodologySpec[];
  readonly matrix: readonly MatrixIndicatorNode[];
  readonly scenarios: readonly AppliedPredictionScenario[];
  readonly bibliography: readonly ScientificReferenceRecord[];
  readonly indexedTotal: number;
}

const METHOD_FLOW_STEPS: readonly {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly principleId: ScientificPrincipleId;
}[] = [
  {
    number: "01",
    title: "Escuta anônima e sigilo k ≥ 5",
    description:
      "Cada pesquisa protege quem responde. Qualquer turma, equipe ou recorte com menos de 5 pessoas é ocultado automaticamente no servidor.",
    principleId: "privacy_k_anonymity",
  },
  {
    number: "02",
    title: "Régua comum de 0 a 100 e 4 faixas",
    description:
      "Questionários com escalas diferentes (como PERMA+V, FIB-T, COPSOQ II, VIA e NR-1) são convertidos com transparência para Fraco, Médio, Bom e Muito Bom.",
    principleId: "scale_4_tiers",
  },
  {
    number: "03",
    title: "Ambiente primeiro, hábito em seguida",
    description:
      "Quando o diagnóstico aponta risco ocupacional ou sobrecarga, a recomendação prioriza corrigir a organização do trabalho antes de sugerir práticas individuais.",
    principleId: "nr1_hierarchy",
  },
  {
    number: "04",
    title: "Ecossistema integrado sem conflito",
    description:
      "Práticas no PERMA Lab, Artigos Científicos e TED Talks atualizam de forma independente o progresso em cada aplicativo contratado, sem misturar bancos.",
    principleId: "federated_saas",
  },
];

export default function KnowledgeGovernancePage() {
  // Token Bearer mantido estritamente em memória React
  const [token, setToken] = useState<string | null>(null);
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [payload, setPayload] = useState<GovernancePayload | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [activePrinciple, setActivePrinciple] = useState<ScientificPrincipleId | null>(null);
  const [bibSearch, setBibSearch] = useState("");
  const [showTechnicalAppendix, setShowTechnicalAppendix] = useState(false);
  const [exportingFormat, setExportingFormat] = useState<"markdown" | "json" | null>(null);

  const handleUnauthorized = useCallback(() => {
    setToken(null);
    setPayload(null);
    setAuthError("Sua sessão expirou. Informe a senha novamente para continuar.");
  }, []);

  const loadGovernanceCorpus = useCallback(
    async (activeToken: string) => {
      setLoadingData(true);
      setDataError(null);
      try {
        const headers = { Authorization: `Bearer ${activeToken}` };
        const [overviewRes, matrixRes, scenariosRes, bibRes] = await Promise.all([
          fetch("/api/knowledge-governance/overview", { headers }),
          fetch("/api/knowledge-governance/matrix", { headers }),
          fetch("/api/knowledge-governance/scenarios", { headers }),
          fetch("/api/knowledge-governance/bibliography", { headers }),
        ]);

        if (
          overviewRes.status === 401 ||
          matrixRes.status === 401 ||
          scenariosRes.status === 401 ||
          bibRes.status === 401
        ) {
          handleUnauthorized();
          return;
        }

        const [overview, matrix, scenarios, bib] = await Promise.all([
          overviewRes.json(),
          matrixRes.json(),
          scenariosRes.json(),
          bibRes.json(),
        ]);

        setPayload({
          tiers: overview.tiers ?? [],
          plugins: overview.plugins ?? [],
          methodologies: overview.methodologies ?? [],
          matrix: matrix.items ?? [],
          scenarios: scenarios.scenarios ?? [],
          bibliography: bib.references ?? [],
          indexedTotal: overview.corpusStats?.totals?.indexedTotal ?? 0,
        });
      } catch {
        setDataError("Não foi possível carregar a base de governança do servidor.");
      } finally {
        setLoadingData(false);
      }
    },
    [handleUnauthorized],
  );

  useEffect(() => {
    if (token) {
      void loadGovernanceCorpus(token);
    }
  }, [token, loadGovernanceCorpus]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/knowledge-governance/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || "Não foi possível validar a senha.");
        return;
      }
      setPasscode("");
      setToken(data.token);
    } catch {
      setAuthError("Falha de conexão com o servidor de autenticação.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleExport = async (format: "markdown" | "json") => {
    if (!token) return;
    setExportingFormat(format);
    try {
      const res = await fetch(`/api/knowledge-governance/export/${format}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download =
        format === "markdown"
          ? "RAG_Super_Matriz_Interseccao_NR1_Bem_Estar.md"
          : "RAG_Super_Matriz_Interseccao_NR1_Bem_Estar.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setExportingFormat(null);
    }
  };

  const filteredBibliography = useMemo(() => {
    if (!payload) return [];
    const q = bibSearch.trim().toLowerCase();
    if (!q) return payload.bibliography;
    return payload.bibliography.filter(
      (ref) =>
        ref.authors.toLowerCase().includes(q) ||
        ref.title.toLowerCase().includes(q) ||
        ref.code.toLowerCase().includes(q) ||
        ref.empiricalFindingPtBr.toLowerCase().includes(q) ||
        ref.venue.toLowerCase().includes(q),
    );
  }, [payload, bibSearch]);

  // ─── Tela de Acesso Restrito por Senha ────────────────────────────────────
  if (!token) {
    return (
      <div className="min-h-screen bg-[#FAFAF8] text-stone-900">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-6 py-8">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 transition-colors hover:text-stone-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Voltar à página principal</span>
            </Link>
            <span className="text-xs text-stone-500">
              Ambiente de Governança &amp; Pesquisa
            </span>
          </div>

          <main className="mx-auto my-12 w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-800">
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-5 text-xs font-medium tracking-wide text-amber-800">
              Acesso Restrito · Comitê &amp; Pesquisadores
            </p>
            <h1 className="mt-1.5 font-['Fraunces',serif] text-2xl font-semibold leading-snug text-stone-900">
              Governança Científica &amp; Matriz de Inteligência
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
              Painel metodológico de apresentação, predição de cenários e auditoria da base de
              conhecimento do ecossistema Felicidade para Todos.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="governance-passcode"
                  className="block text-xs font-semibold text-stone-800"
                >
                  Senha de acesso
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="governance-passcode"
                    type={showPasscode ? "text" : "password"}
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    required
                    autoFocus
                    placeholder="Digite a senha institucional"
                    className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-3.5 pr-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((prev) => !prev)}
                    aria-label={showPasscode ? "Ocultar senha" : "Mostrar senha"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700"
                  >
                    {showPasscode ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {authError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading || passcode.trim().length === 0}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 disabled:opacity-50"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Verificando acesso...</span>
                  </>
                ) : (
                  <span>Entrar no Estúdio Metodológico</span>
                )}
              </button>
            </form>

            <p className="mt-6 border-t border-stone-100 pt-4 text-xs leading-relaxed text-stone-500">
              A verificação ocorre no servidor com sessão temporária em memória. Nenhuma credencial
              fica armazenada no navegador.
            </p>
          </main>

          <footer className="text-center text-xs text-stone-400">
            Felicidade para Todos · Base Canônica de Conhecimento &amp; NR-1
          </footer>
        </div>
      </div>
    );
  }

  // ─── Estúdio Autenticado ──────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-stone-900">
      {/* Top Bar Contract: exatamente 3 zonas (Wordmark · 4 links · 1 CTA primário) */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-[#FAFAF8]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <Link
            to="/"
            className="whitespace-nowrap shrink-0 font-['Fraunces',serif] text-lg font-semibold tracking-tight text-stone-900"
          >
            Governança Científica
          </Link>

          <nav
            aria-label="Seções do estudo metodológico"
            className="hidden items-center gap-7 text-sm font-medium text-stone-600 md:flex"
          >
            <a href="#metodo" className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-900">
              Método
            </a>
            <a href="#cenarios" className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-900">
              Cenários
            </a>
            <a href="#matriz" className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-900">
              Matriz
            </a>
            <a href="#simulador" className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-900">
              Simulador
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => void handleExport("markdown")}
              disabled={exportingFormat !== null}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-stone-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-800 disabled:opacity-50"
            >
              {exportingFormat === "markdown" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Exportar RAG</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setToken(null);
                setPayload(null);
              }}
              title="Encerrar sessão"
              aria-label="Encerrar sessão"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 transition-colors hover:border-stone-400 hover:text-stone-900"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20">
        {loadingData || !payload ? (
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-sm text-stone-500">
            {dataError ? (
              <p className="text-red-700">{dataError}</p>
            ) : (
              <>
                <Loader2 className="h-5 w-5 animate-spin text-stone-700" />
                <span>Carregando base de conhecimento e cenários do servidor...</span>
              </>
            )}
          </div>
        ) : (
          <>
            {/* Hero Editorial & Narrativa Clara do Método */}
            <section id="metodo" className="scroll-mt-24 py-14 sm:py-16">
              <div className="max-w-3xl">
                <p className="text-xs font-medium tracking-wide text-amber-800">
                  Apresentação Metodológica · Gestão do Conhecimento &amp; NR-1
                </p>
                <h1 className="mt-3 text-balance font-['Fraunces',serif] text-3xl font-semibold leading-tight text-stone-900 sm:text-5xl">
                  Da escuta de pessoas à orientação prática sustentada por ciência
                </h1>
                <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-[17px]">
                  Esta área apresenta, em linguagem direta e verificável, como o ecossistema
                  Felicidade para Todos organiza questionários de bem-estar e saúde psicossocial,
                  protege o sigilo de cada respondente e transforma dados agregados em recomendações
                  concretas para escolas, empresas e cidades.
                </p>

                {/* Métricas-chave em tipografia limpa, sem pills */}
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-stone-600">
                  <span className="font-mono font-semibold tabular-nums text-stone-900">
                    {payload.plugins.length} instrumentos integrados
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-semibold tabular-nums text-stone-900">
                    4 faixas padronizadas
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-semibold tabular-nums text-stone-900">
                    Sigilo k ≥ 5
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-semibold tabular-nums text-stone-900">
                    {payload.bibliography.length} fontes científicas auditadas
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-stone-500">
                    {payload.indexedTotal} registros ativos no backend RAG
                  </span>
                </div>
              </div>

              {/* 4 Passos Visuais do Método com Botões Discretos "i" */}
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {METHOD_FLOW_STEPS.map((step) => (
                  <article
                    key={step.number}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold tabular-nums text-amber-800">
                          {step.number}
                        </span>
                        <InfoTriggerButton
                          principleId={step.principleId}
                          onOpen={setActivePrinciple}
                          label={`Ver princípio científico: ${step.title}`}
                        />
                      </div>
                      <h2 className="mt-3 text-sm font-semibold leading-snug text-stone-900">
                        {step.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600">
                        {step.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Tabela Limpa dos 6 Instrumentos Integrados */}
              <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
                  <div>
                    <h2 className="text-sm font-semibold text-stone-900">
                      Instrumentos de Pesquisa e Aferição Registrados
                    </h2>
                    <p className="mt-0.5 text-xs text-stone-500">
                      Arquitetura extensível: novos questionários entram como plugins mantendo a
                      mesma régua de 4 faixas.
                    </p>
                  </div>
                  <InfoTriggerButton
                    principleId="scale_4_tiers"
                    onOpen={setActivePrinciple}
                    label="Ver como os 6 instrumentos são harmonizados"
                  />
                </div>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-stone-200 text-stone-500">
                        <th className="py-2.5 pr-4 font-medium">Instrumento</th>
                        <th className="py-2.5 px-3 text-right font-medium">Itens</th>
                        <th className="py-2.5 px-3 font-medium">Escala Original</th>
                        <th className="py-2.5 px-3 font-medium">Apps Conectados</th>
                        <th className="py-2.5 pl-3 font-medium">Situação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {payload.plugins.map((plugin) => (
                        <tr key={plugin.id} className="hover:bg-stone-50">
                          <td className="py-3 pr-4">
                            <p className="font-semibold text-stone-900">{plugin.shortNamePtBr}</p>
                            <p className="text-[11px] text-stone-500">{plugin.namePtBr}</p>
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-stone-700">
                            {plugin.itemCount}
                          </td>
                          <td className="py-3 px-3 text-stone-600">{plugin.nativeScaleLabel}</td>
                          <td className="py-3 px-3 font-mono text-[11px] text-stone-700">
                            {plugin.targetApps.join(" · ")}
                          </td>
                          <td className="py-3 pl-3 text-stone-700">
                            {plugin.statusInEcosystem === "ativo"
                              ? "Ativo em produção"
                              : plugin.statusInEcosystem === "homologado_piloto"
                                ? "Homologado em piloto"
                                : "Pronto para ativação"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Seção 01 · Cenários Aplicados & Predição */}
            <GovernanceScenarioVisualizer
              scenarios={payload.scenarios}
              onOpenPrinciple={setActivePrinciple}
            />

            {/* Seção 02 · Super Matriz 4 Níveis */}
            <GovernanceMatrixExplorer
              items={payload.matrix}
              onOpenPrinciple={setActivePrinciple}
            />

            {/* Seção 03 · Simulador Ao Vivo */}
            <GovernanceLiveSimulator
              token={token}
              indicators={payload.matrix}
              onOpenPrinciple={setActivePrinciple}
              onUnauthorized={handleUnauthorized}
            />

            {/* Seção 04 · Bibliografia Científica Auditada & Apêndice Metodológico */}
            <section className="border-t border-stone-200 py-14">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-wide text-amber-800">
                    04. Lastro Científico &amp; Auditoria Documental
                  </p>
                  <h2 className="mt-2 font-['Fraunces',serif] text-2xl font-semibold text-stone-900 sm:text-3xl">
                    Bibliografia auditada que referenda cada indicação
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    Todas as práticas e medidas coletivas da matriz estão vinculadas a estudos
                    revisados por pares, manuais psicométricos validados ou normas oficiais do MTE.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={bibSearch}
                      onChange={(e) => setBibSearch(e.target.value)}
                      placeholder="Filtrar autor, ano ou tema..."
                      aria-label="Filtrar referências bibliográficas"
                      className="w-56 rounded-lg border border-stone-200 bg-white py-2 pl-8 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleExport("json")}
                    disabled={exportingFormat !== null}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-800 transition-colors hover:border-stone-900"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>JSON Canônico</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-stone-200 bg-white">
                <div className="divide-y divide-stone-100">
                  {filteredBibliography.map((ref) => (
                    <article key={ref.id} className="p-5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
                        <span className="font-mono font-semibold text-amber-800">{ref.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-stone-700">{ref.evidenceTier}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ref.sourceDocumentLabel}</span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-semibold text-stone-900">
                        {ref.authors} ({ref.year}). {ref.title}.
                      </h3>
                      <p className="mt-0.5 text-xs text-stone-500">{ref.venue}</p>
                      <div className="mt-3 grid gap-4 text-xs leading-relaxed sm:grid-cols-2">
                        <p className="text-stone-700">
                          <strong className="font-semibold text-stone-900">Achado central:</strong>{" "}
                          {ref.empiricalFindingPtBr}
                        </p>
                        <p className="text-stone-600">
                          <strong className="font-semibold text-stone-800">Uso e limite ético:</strong>{" "}
                          {ref.guardrailPtBr}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Apêndice Metodológico Discreto no Final (termos técnicos reservados aqui) */}
              <div className="mt-8 rounded-2xl border border-stone-200 bg-white">
                <button
                  type="button"
                  onClick={() => setShowTechnicalAppendix((prev) => !prev)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <div>
                    <p className="text-xs font-semibold text-stone-900">
                      Notas Técnicas de Metodologia e Fundamentos de Pesquisa (9 Pilares)
                    </p>
                    <p className="mt-0.5 text-xs text-stone-500">
                      Detalhamento de psicometria, estatística de privacidade, ciência da aprendizagem
                      e arquitetura de recuperação de conhecimento para comitês avaliadores.
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-stone-500 transition-transform ${
                      showTechnicalAppendix ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showTechnicalAppendix && (
                  <div className="border-t border-stone-200 px-6 py-6">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {payload.methodologies.map((m) => (
                        <div key={m.id} className="border-t border-stone-100 pt-3">
                          <span className="font-mono text-xs font-semibold tabular-nums text-amber-800">
                            0{m.order}
                          </span>
                          <h3 className="mt-1 text-xs font-semibold text-stone-900">
                            {m.namePtBr}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                            {m.scientificPrinciplePtBr}
                          </p>
                          <p className="mt-1.5 text-[11px] text-stone-500">
                            Referências-chave: {m.keyAuthors}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      {/* Modal Instrucional Gráfico ("i") */}
      <ScientificPrincipleModal
        principleId={activePrinciple}
        onClose={() => setActivePrinciple(null)}
      />
    </div>
  );
}
