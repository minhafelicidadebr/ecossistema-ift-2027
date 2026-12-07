import { useState } from "react";
import { BookOpenCheck, Check, ChevronDown, ChevronUp, Sparkles, Wand2 } from "lucide-react";
import {
  getSuperPromptsByFormat,
  hydrateChampionPrompt,
  STUDIO_MEDIA_FORMATS,
  type ChampionSuperPrompt,
  type StudioMediaFormatId,
} from "@/lib/estudio-educador/studioPromptRepertoire30";

interface StudioCreativePromptComposerProps {
  freePrompt: string;
  onChangeFreePrompt: (val: string) => void;
  selectedSuperPromptId: string | null;
  onApplySuperPrompt: (prompt: ChampionSuperPrompt, hydratedText: string) => void;
  activeModuleTitle: string;
  activeAudienceLabel: string;
  lessonFocus?: string;
}

export function StudioCreativePromptComposer({
  freePrompt,
  onChangeFreePrompt,
  selectedSuperPromptId,
  onApplySuperPrompt,
  activeModuleTitle,
  activeAudienceLabel,
  lessonFocus = "",
}: StudioCreativePromptComposerProps) {
  const [repertoireOpen, setRepertoireOpen] = useState(false);
  const [activeFormat, setActiveFormat] = useState<StudioMediaFormatId>("infographic");

  const visiblePrompts = getSuperPromptsByFormat(activeFormat);

  const handleSelectPrompt = (item: ChampionSuperPrompt) => {
    const hydrated = hydrateChampionPrompt(
      item,
      activeModuleTitle,
      activeAudienceLabel,
      lessonFocus,
    );
    onApplySuperPrompt(item, hydrated);
  };

  return (
    <div
      data-testid="studio-creative-prompt-composer"
      className="border-b border-[#E5DEC9] dark:border-slate-800 bg-[#FAF8F3]/75 dark:bg-[#0D1526] p-4 sm:p-5 space-y-3.5"
    >
      {/* Guided Creative Freedom Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="space-y-0.5 max-w-xl">
          <label
            htmlFor="studio-free-prompt-textarea"
            className="text-xs font-bold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5"
          >
            <Wand2 className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>Prompt Criativo Livre (Liberdade Total + Base Científica PAA v4.0)</span>
          </label>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">
            Escreva exatamente como imagina sua aula, metáfora ou arte — ou clique no repertório
            com <strong>30 Super Prompts prontos</strong> calibrados para{" "}
            <strong className="text-[#0F172A] dark:text-slate-200">{activeModuleTitle}</strong>.
          </p>
        </div>

        <button
          type="button"
          data-testid="toggle-repertoire-30-btn"
          aria-expanded={repertoireOpen}
          onClick={() => setRepertoireOpen((v) => !v)}
          className="min-h-[36px] px-3.5 rounded-xl bg-white dark:bg-[#111B30] border border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E] text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{repertoireOpen ? "Ocultar 30 Super Prompts" : "Escolher entre 30 Super Prompts"}</span>
          {repertoireOpen ? (
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Editable Free Prompt Box */}
      <div className="relative">
        <textarea
          id="studio-free-prompt-textarea"
          data-testid="studio-free-prompt-input"
          value={freePrompt}
          onChange={(e) => onChangeFreePrompt(e.target.value.slice(0, 1200))}
          rows={2}
          placeholder="Ex.: Crie um infográfico alegre comparando o cérebro cansado de notificações com o cérebro em fluxo usando exemplos do cotidiano do 8º ano..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#111B30] border border-[#D4CBB8] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-xs sm:text-sm text-[#0F172A] dark:text-white leading-relaxed resize-y"
        />
        <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
          <span>
            Ancorado no RAG oficial do Instituto Felicidade para Todos · Sem invenção de dados
          </span>
          <span className="font-mono tabular-nums">{freePrompt.length}/1200</span>
        </div>
      </div>

      {/* Expandable 30 Champion Super Prompts Repertoire */}
      {repertoireOpen && (
        <div
          data-testid="studio-repertoire-30"
          className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-4 space-y-3.5"
        >
          {/* Format Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE9DC] dark:border-slate-800 pb-3">
            <div
              role="group"
              aria-label="Filtrar 30 Super Prompts por formato de mídia"
              className="flex flex-wrap gap-1.5"
            >
              {STUDIO_MEDIA_FORMATS.map((fmt) => {
                const isSelected = activeFormat === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    data-testid={`repertoire-format-${fmt.id}`}
                    aria-pressed={isSelected}
                    onClick={() => setActiveFormat(fmt.id)}
                    className={`min-h-[32px] px-3 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#0F766E] text-white border-[#0F766E]"
                        : "bg-[#FAF8F3] dark:bg-[#0B1220] text-slate-700 dark:text-slate-300 border-[#E5DEC9] dark:border-slate-700 hover:border-[#0F766E]"
                    }`}
                  >
                    {fmt.shortLabel}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Clique em qualquer roteiro para preencher e personalizar
            </span>
          </div>

          {/* 6 Champion Prompt Cards for Selected Media Format */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {visiblePrompts.map((item) => {
              const isApplied = selectedSuperPromptId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`repertoire-prompt-${item.id}`}
                  onClick={() => handleSelectPrompt(item)}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                    isApplied
                      ? "bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border-[#0F766E]"
                      : "bg-[#FAF8F3] dark:bg-[#0B1220] border-[#E5DEC9] dark:border-slate-800 hover:border-[#0F766E]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-[#0F172A] dark:text-white leading-snug">
                      {item.title}
                    </p>
                    {isApplied ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0F766E] dark:text-[#2DD4BF] shrink-0">
                        <Check className="w-3 h-3" aria-hidden="true" />
                        Aplicado
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#D96B16] dark:text-amber-400 shrink-0">
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        Usar
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.pedagogicalSummary}
                  </p>
                  <p className="text-[10px] font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                    Neuroaprendizagem: {item.neuroPrinciple}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
