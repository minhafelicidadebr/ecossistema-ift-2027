import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Compass,
  Download,
  ExternalLink,
  Loader2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import type { TenantMode, WhiteLabelPalette } from "@/lib/cidade-studio/brandChameleonEngine";
import type { LocalDiagnosticPayload } from "@/lib/cidade-studio/whiteLabelPdfExporter";

interface LocalDiagnosticSkillPanelProps {
  mode: TenantMode;
  orgName: string;
  city: string;
  state: string;
  palette: WhiteLabelPalette;
  isDark: boolean;
  diagnostic: LocalDiagnosticPayload | null;
  onDiagnosticReady: (payload: LocalDiagnosticPayload) => void;
  onDownloadBrandedPdf: () => Promise<void>;
  downloadingPdf: boolean;
}

function resolveModuleHref(moduleKey: string): string {
  if (moduleKey.startsWith("bem-estar:")) {
    return "/ciencia-do-bem-estar";
  }
  const axisMatch = moduleKey.match(/^eixo-(\d)/);
  if (axisMatch) {
    return `/ciencia-da-felicidade/eixo-${axisMatch[1]}`;
  }
  return "/ciencia-da-felicidade/curso";
}

/**
 * Skill de Diagnóstico Científico Territorial Local
 * Conecta fontes públicas oficiais + 40 módulos reais do ecossistema (Modo Claro e Escuro).
 */
export default function LocalDiagnosticSkillPanel({
  mode,
  orgName,
  city,
  state,
  palette,
  isDark,
  diagnostic,
  onDiagnosticReady,
  onDownloadBrandedPdf,
  downloadingPdf,
}: LocalDiagnosticSkillPanelProps) {
  const [sectorOrProfile, setSectorOrProfile] = useState(
    mode === "prefeitura"
      ? "Rede Municipal de Educação, Saúde e Comércio Local"
      : "Indústria, Serviços e Lideranças",
  );
  const [schoolsOrTeamsCount, setSchoolsOrTeamsCount] = useState("");
  const [localPainNotes, setLocalPainNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const accentColor = isDark ? palette.primaryBright : palette.textOnLight;

  const handleRunDiagnostic = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!city.trim() || !state.trim() || !orgName.trim()) {
      setErrorMsg(
        "Preencha o nome da instituição, cidade e UF no Estúdio acima antes de gerar o diagnóstico.",
      );
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/city-studio/local-diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          orgName: orgName.trim(),
          city: city.trim(),
          state: state.trim(),
          sectorOrProfile: sectorOrProfile.trim(),
          schoolsOrTeamsCount: schoolsOrTeamsCount.trim(),
          localPainNotes: localPainNotes.trim(),
        }),
      });
      const json = (await response.json()) as {
        ok?: boolean;
        diagnostic?: LocalDiagnosticPayload;
        error?: string;
      };
      if (!response.ok || !json.ok || !json.diagnostic) {
        setErrorMsg(json.error || "Não foi possível gerar o diagnóstico territorial agora.");
        return;
      }
      onDiagnosticReady(json.diagnostic);
    } catch {
      setErrorMsg("Falha de conexão com o servidor. Tente novamente em instantes.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = isDark
    ? "w-full min-h-[42px] px-3.5 rounded-xl bg-[#070B12] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/40"
    : "w-full min-h-[42px] px-3.5 rounded-xl bg-[#FAF9F6] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-500";

  return (
    <section
      id="diagnostico-local"
      data-testid="local-diagnostic-section"
      className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <p
            className="text-xs font-semibold tracking-wide mb-2.5 transition-colors duration-300"
            style={{ color: accentColor }}
          >
            04. Diagnóstico Científico de Bem-Estar Social e Felicidade (IA + Fontes Públicas)
          </p>
          <h2
            className={`text-2xl sm:text-4xl font-bold tracking-tight [text-wrap:balance] ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Diagnóstico de Saúde Mental e Matriz de Intervenção para {city || "seu Município"}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Cruza dados públicos oficiais sobre escolas, trabalho e saúde mental (sem fabricar
            números) e seleciona automaticamente os módulos exatos dentre os 40 módulos reais do
            portal para agir na cidade, no trabalho e nas escolas.
          </p>
        </div>

        <button
          type="button"
          data-testid="download-branded-pdf-btn"
          disabled={downloadingPdf}
          onClick={() => void onDownloadBrandedPdf()}
          className="min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          style={{
            backgroundColor: palette.primary,
            color: palette.primaryInk,
          }}
        >
          {downloadingPdf ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="w-4 h-4" aria-hidden="true" />
          )}
          <span>Baixar Dossiê PDF com sua Marca</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Formulário de entrada territorial */}
        <form
          onSubmit={handleRunDiagnostic}
          className={`lg:col-span-4 rounded-2xl border p-6 space-y-4 transition-colors duration-300 ${
            isDark
              ? "border-white/10 bg-[#0D1422]/90"
              : "border-slate-200/90 bg-white shadow-[0_12px_32px_-22px_rgba(15,23,42,0.14)]"
          }`}
        >
          <div
            className={`flex items-center justify-between text-xs pb-2 border-b ${
              isDark
                ? "text-slate-400 border-white/10"
                : "text-slate-500 border-slate-200/80"
            }`}
          >
            <span className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
              Parâmetros Territoriais
            </span>
            <span>{city ? `${city}/${state}` : "Defina cidade"}</span>
          </div>

          <div>
            <label
              htmlFor="wl-sector"
              className={`block text-xs font-medium mb-1.5 ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              {mode === "prefeitura"
                ? "Foco territorial prioritário"
                : "Setor econômico da empresa"}
            </label>
            <input
              id="wl-sector"
              type="text"
              value={sectorOrProfile}
              onChange={(e) => setSectorOrProfile(e.target.value)}
              maxLength={120}
              placeholder="Ex.: Escolas públicas, servidores e comércio"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="wl-scale"
              className={`block text-xs font-medium mb-1.5 ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              {mode === "prefeitura"
                ? "Nº aproximado de escolas ou servidores (opcional)"
                : "Nº aproximado de colaboradores (opcional)"}
            </label>
            <input
              id="wl-scale"
              type="text"
              value={schoolsOrTeamsCount}
              onChange={(e) => setSchoolsOrTeamsCount(e.target.value)}
              maxLength={60}
              placeholder={
                mode === "prefeitura"
                  ? "Ex.: 48 escolas e 2.400 servidores"
                  : "Ex.: 350 colaboradores em 3 unidades"
              }
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="wl-pain"
              className={`block text-xs font-medium mb-1.5 ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Principal desafio observado hoje (opcional)
            </label>
            <textarea
              id="wl-pain"
              rows={3}
              value={localPainNotes}
              onChange={(e) => setLocalPainNotes(e.target.value)}
              maxLength={480}
              placeholder="Ex.: Aumento de ansiedade no ensino médio, licenças médicas docentes ou adequação à NR-1..."
              className={`${inputClass} py-3 resize-none min-h-0`}
            />
          </div>

          {errorMsg && (
            <p
              role="alert"
              className={`text-xs rounded-lg p-3 border ${
                isDark
                  ? "text-rose-300 bg-rose-950/50 border-rose-500/30"
                  : "text-rose-800 bg-rose-50 border-rose-200"
              }`}
            >
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            data-testid="run-local-diagnostic-btn"
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
            style={{
              backgroundColor: palette.primary,
              color: palette.primaryInk,
            }}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Consultando fontes oficiais...</span>
              </>
            ) : (
              <>
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Executar Diagnóstico Local (IA)</span>
              </>
            )}
          </button>

          <p
            className={`text-[11px] leading-relaxed flex items-start gap-2 ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Rigor científico (PAA v4.0): indicadores não publicados em bases abertas são marcados
              transparentemente para coleta na Fase 1 (Diagnóstico Científico de Bem-Estar
              Municipal).
            </span>
          </p>
        </form>

        {/* Painel de Resultados Grounded */}
        <div className="lg:col-span-8">
          {!diagnostic ? (
            <div
              className={`rounded-2xl border p-8 sm:p-10 text-center space-y-4 ${
                isDark
                  ? "border-white/10 bg-[#0D1422]/75"
                  : "border-slate-200/90 bg-white shadow-[0_12px_32px_-22px_rgba(15,23,42,0.12)]"
              }`}
            >
              <div
                className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center border"
                style={{
                  backgroundColor: isDark ? `${palette.primary}22` : palette.primarySoftBg,
                  borderColor: isDark ? "rgba(255,255,255,0.12)" : `${palette.primary}30`,
                }}
              >
                <MapPin className="w-5 h-5" style={{ color: accentColor }} aria-hidden="true" />
              </div>
              <h3
                className={`text-lg sm:text-xl font-semibold ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                Pronto para mapear {orgName || "sua instituição"} ({city || "Brasil"})
              </h3>
              <p
                className={`text-sm max-w-xl mx-auto leading-relaxed ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                Ao clicar em{" "}
                <strong className={isDark ? "text-slate-200" : "text-slate-900"}>
                  Executar Diagnóstico Local (IA)
                </strong>
                , o sistema cruza fontes públicas oficiais e monta a matriz de 5 módulos
                recomendados para escolas, cidadãos e empresas (NR-1) + PDF pronto com sua marca.
              </p>
            </div>
          ) : (
            <div
              data-testid="local-diagnostic-result"
              className={`rounded-2xl border p-6 sm:p-7 space-y-6 ${
                isDark
                  ? "border-white/10 bg-[#0D1422]/92 backdrop-blur-md"
                  : "border-slate-200/90 bg-white shadow-[0_16px_42px_-24px_rgba(15,23,42,0.14)]"
              }`}
            >
              {/* Cabeçalho do Radar */}
              <div
                className={`flex flex-wrap items-center justify-between gap-3 pb-4 border-b ${
                  isDark ? "border-white/10" : "border-slate-200/80"
                }`}
              >
                <div>
                  <p className="text-xs font-semibold" style={{ color: accentColor }}>
                    Base de Conhecimento Local · {diagnostic.locationLabel}
                  </p>
                  <h3
                    className={`text-lg sm:text-xl font-bold mt-0.5 ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    Síntese Territorial & Plano de Intervenção Direcionada
                  </h3>
                </div>
                <span
                  className={`text-xs font-mono ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {diagnostic.recommendedModules.length} módulos mapeados ·{" "}
                  {diagnostic.groundingSources.length > 0
                    ? `${diagnostic.groundingSources.length} fontes públicas`
                    : "Base verificada PAA v4.0"}
                </span>
              </div>

              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-slate-200" : "text-slate-700"
                }`}
              >
                {diagnostic.executiveSummary}
              </p>

              {/* Dois quadros: Escolas & Trabalho/NR-1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className={`rounded-xl border p-4 space-y-1.5 ${
                    isDark
                      ? "border-white/10 bg-[#080D17]"
                      : "border-slate-200/80 bg-[#FAF9F6]"
                  }`}
                >
                  <h4
                    className={`text-xs font-semibold ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    Escolas, Estudantes & Docentes
                  </h4>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {diagnostic.schoolUrgencyBrief}
                  </p>
                </div>
                <div
                  className={`rounded-xl border p-4 space-y-1.5 ${
                    isDark
                      ? "border-white/10 bg-[#080D17]"
                      : "border-slate-200/80 bg-[#FAF9F6]"
                  }`}
                >
                  <h4
                    className={`text-xs font-semibold ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    Afastamentos & Risco Psicossocial (NR-1)
                  </h4>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {diagnostic.workplaceAbsenteeismNote}
                  </p>
                </div>
              </div>

              {/* Dimensões Prioritárias de Bem-Estar */}
              <div className="space-y-3">
                <h4
                  className={`text-xs font-semibold ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Dimensões Prioritárias de Bem-Estar Social para o Território
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {diagnostic.permaPriorityPillars.map((p) => (
                    <div
                      key={p.pillar}
                      className={`rounded-xl border p-4 space-y-1.5 ${
                        isDark
                          ? "border-white/10 bg-white/[0.02]"
                          : "border-slate-200/80 bg-[#FAF9F6]"
                      }`}
                    >
                      <p className="text-xs font-bold" style={{ color: accentColor }}>
                        {p.pillar}
                      </p>
                      <p
                        className={`text-xs leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {p.whyItMattersLocally}
                      </p>
                      <p
                        className={`text-[11px] pt-1 ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        Ação 1: {p.firstAction}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Matriz de Módulos Reais Recomendados */}
              <div className="space-y-3">
                <h4
                  className={`text-xs font-semibold ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Intervenção Automática nos Apps (Módulos Reais Recomendados)
                </h4>
                <div
                  className={`divide-y rounded-xl border ${
                    isDark
                      ? "divide-white/10 border-white/10 bg-[#080D17]"
                      : "divide-slate-200/80 border-slate-200/80 bg-[#FAF9F6]"
                  }`}
                >
                  {diagnostic.recommendedModules.map((mod) => (
                    <div
                      key={mod.moduleKey}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div
                          className={`text-[11px] ${
                            isDark ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          <span>{mod.trackLabel}</span>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span>{mod.targetAudience}</span>
                        </div>
                        <p
                          className={`text-sm font-semibold ${
                            isDark ? "text-white" : "text-slate-950"
                          }`}
                        >
                          {mod.title}
                        </p>
                        <p
                          className={`text-xs leading-relaxed ${
                            isDark ? "text-slate-400" : "text-slate-600"
                          }`}
                        >
                          {mod.reason}
                        </p>
                      </div>
                      <Link
                        to={resolveModuleHref(mod.moduleKey)}
                        className="inline-flex items-center gap-1 text-xs font-semibold hover:underline whitespace-nowrap shrink-0"
                        style={{ color: accentColor }}
                      >
                        <span>Abrir módulo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Indicadores a Coletar na Fase 1 */}
              {diagnostic.indicatorsToCollectPhase1.length > 0 && (
                <div
                  className={`rounded-xl border p-4 space-y-2 ${
                    isDark
                      ? "border-white/10 bg-white/[0.02]"
                      : "border-slate-200/80 bg-[#FAF9F6]"
                  }`}
                >
                  <h4
                    className={`text-xs font-semibold ${
                      isDark ? "text-slate-200" : "text-slate-900"
                    }`}
                  >
                    Indicadores Locais a Medir na Fase 1 (Diagnóstico Científico Municipal
                    Anonimizado)
                  </h4>
                  <ul
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {diagnostic.indicatorsToCollectPhase1.map((item) => (
                      <li key={item} className="leading-relaxed">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Fontes Públicas Grounding */}
              {diagnostic.groundingSources.length > 0 && (
                <div
                  className={`pt-3 border-t space-y-2 ${
                    isDark ? "border-white/10" : "border-slate-200/80"
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Fontes Públicas Consultadas (Google Search Grounding):
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {diagnostic.groundingSources.map((src) => (
                      <a
                        key={src.uri}
                        href={src.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-xs underline underline-offset-2 ${
                          isDark
                            ? "text-slate-300 hover:text-white"
                            : "text-slate-600 hover:text-slate-950"
                        }`}
                      >
                        <span className="max-w-[240px] truncate">{src.title}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
