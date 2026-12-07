import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  Check,
  Copy,
  Download,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  AI_ECOSYSTEM_TOOLS,
  AUDIENCE_META,
  DELIVERABLE_FORMAT_META,
  buildEducatorSuperPrompt,
  buildNotebookLmRagSourceMarkdown,
  getAllEducatorModules,
  type AiToolId,
  type EducatorAudience,
  type EducatorDeliverableFormat,
  type EducatorProgramTrack,
} from "@/lib/estudio-educador/educatorPromptEngine";
import { AiToolBrandIcon } from "@/components/estudio-educador/AiToolBrandEmblem";
import { AI_TOOL_BRAND_META } from "@/lib/estudio-educador/aiToolBrandMeta";

function openAlegriaWithPrompt(prompt: string) {
  window.dispatchEvent(new CustomEvent("mf:open-alegria", { detail: { prompt } }));
}

interface PromptWorkbenchStudioProps {
  syncedModuleKey?: string;
  syncedLessonFocus?: string;
  syncedAudience?: EducatorAudience;
  syncedSchoolName?: string;
  syncedCustomGoal?: string;
}

export function PromptWorkbenchStudio({
  syncedModuleKey,
  syncedLessonFocus = "",
  syncedAudience,
  syncedSchoolName,
  syncedCustomGoal,
}: PromptWorkbenchStudioProps = {}) {
  const allModules = useMemo(() => getAllEducatorModules(), []);
  const [selectedTrack, setSelectedTrack] = useState<EducatorProgramTrack>("bem-estar");

  const trackModules = useMemo(
    () => allModules.filter((m) => m.track === selectedTrack),
    [allModules, selectedTrack],
  );

  const [selectedModuleKey, setSelectedModuleKey] = useState<string>(
    () => syncedModuleKey || allModules[0]?.key || "",
  );
  const [audience, setAudience] = useState<EducatorAudience>(syncedAudience ?? "adolescentes");
  const [format, setFormat] = useState<EducatorDeliverableFormat>("slides_15_notebooklm");
  const [aiToolId, setAiToolId] = useState<AiToolId>("notebooklm");
  const [schoolName, setSchoolName] = useState<string>(syncedSchoolName ?? "");
  const [customGoal, setCustomGoal] = useState<string>(syncedCustomGoal ?? "");
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);
  const [downloadedRag, setDownloadedRag] = useState<boolean>(false);

  useEffect(() => {
    if (!syncedModuleKey) return;
    const found = allModules.find((m) => m.key === syncedModuleKey);
    if (found) {
      setSelectedTrack(found.track);
      setSelectedModuleKey(found.key);
    }
  }, [syncedModuleKey, allModules]);

  useEffect(() => {
    if (syncedAudience) setAudience(syncedAudience);
  }, [syncedAudience]);

  useEffect(() => {
    if (typeof syncedSchoolName === "string") setSchoolName(syncedSchoolName);
  }, [syncedSchoolName]);

  useEffect(() => {
    if (typeof syncedCustomGoal === "string") setCustomGoal(syncedCustomGoal);
  }, [syncedCustomGoal]);

  const activeModule = useMemo(() => {
    const found = trackModules.find((m) => m.key === selectedModuleKey);
    return found ?? trackModules[0] ?? allModules[0];
  }, [trackModules, selectedModuleKey, allModules]);

  const handleTrackChange = (track: EducatorProgramTrack) => {
    setSelectedTrack(track);
    const firstInTrack = allModules.find((m) => m.track === track);
    if (firstInTrack) {
      setSelectedModuleKey(firstInTrack.key);
    }
  };

  const generatedPrompt = useMemo(() => {
    if (!activeModule) return "";
    return buildEducatorSuperPrompt({
      moduleItem: activeModule,
      audience,
      format,
      aiToolId,
      schoolName,
      customGoal,
      lessonFocus: syncedLessonFocus,
    });
  }, [activeModule, audience, format, aiToolId, schoolName, customGoal, syncedLessonFocus]);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 2200);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleDownloadRag = () => {
    if (!activeModule) return;
    const mdContent = buildNotebookLmRagSourceMarkdown(activeModule);
    const blob = new Blob([mdContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `Material-Base-${activeModule.track}-${activeModule.moduleId}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    setDownloadedRag(true);
    window.setTimeout(() => setDownloadedRag(false), 2500);
  };

  const selectedTool =
    AI_ECOSYSTEM_TOOLS.find((t) => t.id === aiToolId) ?? AI_ECOSYSTEM_TOOLS[0];
  const brandMeta = AI_TOOL_BRAND_META[selectedTool.id];

  return (
    <section
      id="roteiros-prontos"
      aria-labelledby="gerador-rag-heading"
      className="space-y-6"
    >
      <div className="space-y-2 border-b border-[#E5DEC9] dark:border-slate-800 pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
          Passo 04 · Prompts Prontos para Levar a Outras Ferramentas
        </p>
        <h2
          id="gerador-rag-heading"
          className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight"
        >
          Copie o prompt pronto ou baixe o material da aula
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Quer criar slides, cartazes, imagens ou músicas em uma ferramenta externa de inteligência
          artificial? Escolha o módulo e o formato abaixo — o prompt já sai montado com linguagem
          clara e fontes científicas verificadas.
        </p>
        <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF] pt-1">
          Incluído automaticamente: Roteiro fácil de aplicar · Visual inspirador · Ciência verificada · Adaptado à sua turma
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-5 space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 block">
              1. Programa Oficial
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                data-testid="workbench-track-bem-estar"
                onClick={() => handleTrackChange("bem-estar")}
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedTrack === "bem-estar"
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "bg-[#FAF8F3] dark:bg-[#0D1526] text-[#0F172A] dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                }`}
              >
                Bem-Estar Jovens (5)
              </button>
              <button
                type="button"
                data-testid="workbench-track-felicidade"
                onClick={() => handleTrackChange("felicidade")}
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedTrack === "felicidade"
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "bg-[#FAF8F3] dark:bg-[#0D1526] text-[#0F172A] dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                }`}
              >
                Formação 7 Eixos (35)
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="workbench-module-select"
              className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 block"
            >
              2. Módulo / Tema da Aula
            </label>
            <select
              id="workbench-module-select"
              data-testid="workbench-module-select"
              value={activeModule?.key ?? ""}
              onChange={(e) => setSelectedModuleKey(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1526] border border-[#D4CBB8] dark:border-slate-700 text-xs sm:text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            >
              {trackModules.map((mod) => (
                <option key={mod.key} value={mod.key}>
                  {mod.numberLabel} — {mod.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="workbench-ai-select"
              className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 block"
            >
              3. Onde você vai colar este prompt
            </label>
            <select
              id="workbench-ai-select"
              data-testid="workbench-ai-select"
              value={aiToolId}
              onChange={(e) => setAiToolId(e.target.value as AiToolId)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1526] border border-[#D4CBB8] dark:border-slate-700 text-xs sm:text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            >
              {AI_ECOSYSTEM_TOOLS.map((tool) => (
                <option key={tool.id} value={tool.id}>
                  {String(tool.rank).padStart(2, "0")}. {tool.name} —{" "}
                  {AI_TOOL_BRAND_META[tool.id].tagline}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="workbench-format-select"
              className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 block"
            >
              4. Formato do Material
            </label>
            <select
              id="workbench-format-select"
              data-testid="workbench-format-select"
              value={format}
              onChange={(e) => setFormat(e.target.value as EducatorDeliverableFormat)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1526] border border-[#D4CBB8] dark:border-slate-700 text-xs sm:text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            >
              {(Object.keys(DELIVERABLE_FORMAT_META) as EducatorDeliverableFormat[]).map((key) => (
                <option key={key} value={key}>
                  {DELIVERABLE_FORMAT_META[key].label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="workbench-audience-select"
              className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 block"
            >
              5. Público da Aula ou Campanha
            </label>
            <select
              id="workbench-audience-select"
              value={audience}
              onChange={(e) => setAudience(e.target.value as EducatorAudience)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1526] border border-[#D4CBB8] dark:border-slate-700 text-xs sm:text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            >
              {(Object.keys(AUDIENCE_META) as EducatorAudience[]).map((key) => (
                <option key={key} value={key}>
                  {AUDIENCE_META[key].label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-1 border-t border-[#EFE9DC] dark:border-slate-800">
            <div className="space-y-1">
              <label
                htmlFor="workbench-school-input"
                className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 block"
              >
                Nome da Escola / Secretaria (opcional)
              </label>
              <input
                id="workbench-school-input"
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="Ex.: Colégio Estadual Horizonte Sul"
                className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1526] border border-[#D4CBB8] dark:border-slate-700 text-xs sm:text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="workbench-goal-input"
                className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 block"
              >
                Objetivo específico (opcional)
              </label>
              <input
                id="workbench-goal-input"
                type="text"
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                placeholder="Ex.: Reduzir ansiedade antes do ENEM em 50 minutos"
                className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1526] border border-[#D4CBB8] dark:border-slate-700 text-xs sm:text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>
          </div>

          {activeModule && (
            <div className="rounded-xl bg-[#FAF8F3] dark:bg-[#0D1526] border border-[#E5DEC9] dark:border-slate-800 p-3.5 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  Base Científica Incluída Automaticamente ({activeModule.verifiedSources.length}{" "}
                  fontes)
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong>Conceitos:</strong> {activeModule.keyConcepts.slice(0, 4).join(" · ")}
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                <strong>Prática em sala:</strong> {activeModule.classroomPractice}
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div
            data-testid="recommended-tool-guide-card"
            className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#DFD7C8] dark:border-slate-700 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <AiToolBrandIcon toolId={selectedTool.id} size="lg" />
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF]">
                    Onde aplicar este prompt
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    · {brandMeta.badgeText}
                  </span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white leading-tight">
                  {selectedTool.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {brandMeta.pasteTip}
                </p>
              </div>
            </div>

            <div className="flex flex-row sm:flex-col items-stretch sm:items-end gap-2 shrink-0">
              <a
                href={selectedTool.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>Abrir {brandMeta.shortName}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="#ferramentas-parceiras"
                className="text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <span>Ver todas as 10 ferramentas de IA</span>
                <ArrowDown className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B1220] border border-slate-800 overflow-hidden flex flex-col">
            <div className="px-4 sm:px-5 py-3.5 bg-[#101A2E] border-b border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Wand2 className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
                <span>Prompt Pronto · {brandMeta.shortName}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="download-rag-md-btn"
                  onClick={handleDownloadRag}
                  className="min-h-[36px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {downloadedRag ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Material (.md) Baixado</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 text-amber-300" />
                      <span>Baixar Material (.md)</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  data-testid="copy-super-prompt-btn"
                  onClick={handleCopyPrompt}
                  className="min-h-[36px] px-3.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedPrompt ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-200" />
                      <span>Prompt Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Prompt</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <pre
              data-testid="generated-super-prompt-preview"
              className="p-4 sm:p-5 text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed max-h-[460px] overflow-y-auto"
            >
              {generatedPrompt}
            </pre>

            <div className="px-4 sm:px-5 py-3.5 bg-[#101A2E] border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-300 inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
                Quer adaptar este prompt para o perfil da sua turma?
              </span>
              <button
                type="button"
                data-testid="refine-prompt-alegria-btn"
                onClick={() =>
                  openAlegriaWithPrompt(
                    `AlegrIA, me ajude a adaptar este planejamento do ${activeModule?.numberLabel} ("${activeModule?.title}") para ${AUDIENCE_META[audience].label} no formato "${DELIVERABLE_FORMAT_META[format].label}" usando ${selectedTool.name}. Sugira 3 ideias simples para engajar a turma na sala.`,
                  )
                }
                className="min-h-[36px] px-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0F172A] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Refinar com AlegrIA</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
