import { useMemo, useState } from "react";
import { Check, Copy, Search, Sparkles } from "lucide-react";
import {
  CURATED_EDUCATOR_PROMPTS,
  type CuratedPromptTemplate,
} from "@/lib/estudio-educador/educatorPromptEngine";
import { AiToolBrandIcon } from "@/components/estudio-educador/AiToolBrandEmblem";
import { inferToolIdFromName } from "@/lib/estudio-educador/aiToolBrandMeta";

type TrackFilter = "todos" | "bem-estar" | "felicidade" | "ambos";

function openAlegriaWithPrompt(prompt: string) {
  window.dispatchEvent(new CustomEvent("mf:open-alegria", { detail: { prompt } }));
}

export function PromptLibraryExplorer() {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("todos");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CURATED_EDUCATOR_PROMPTS.filter((item) => {
      if (trackFilter !== "todos" && item.track !== trackFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.moduleReference.toLowerCase().includes(q) ||
        item.aiToolName.toLowerCase().includes(q) ||
        item.formatLabel.toLowerCase().includes(q)
      );
    });
  }, [trackFilter, searchQuery]);

  const handleCopy = async (item: CuratedPromptTemplate) => {
    try {
      await navigator.clipboard.writeText(item.promptText);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <section
      id="repertorio-prompts"
      aria-labelledby="repertorio-prompts-heading"
      className="space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5DEC9] dark:border-slate-800 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
            Biblioteca Criativa · Copie em 1 Clique
          </p>
          <h2
            id="repertorio-prompts-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight"
          >
            Prompts prontos para aulas, podcasts, reuniões de pais e campanhas
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Modelos testados para copiar em 1 clique e adaptar à sua turma com apoio da Sra.
            AlegrIA.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por ferramenta, módulo ou tema..."
              aria-label="Buscar prompts prontos"
              className="w-full sm:w-64 min-h-[42px] pl-9 pr-3 rounded-xl bg-white dark:bg-[#111B30] border border-[#D4CBB8] dark:border-slate-700 text-xs sm:text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            />
          </div>

          <div className="inline-flex rounded-xl border border-[#DFD7C8] dark:border-slate-700 bg-white dark:bg-[#111B30] p-1 gap-1">
            {(
              [
                { id: "todos", label: "Todos" },
                { id: "bem-estar", label: "Bem-Estar" },
                { id: "felicidade", label: "7 Eixos" },
                { id: "ambos", label: "Campanhas" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTrackFilter(tab.id)}
                className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  trackFilter === tab.id
                    ? "bg-[#0F766E] text-white"
                    : "text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredPrompts.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-8 text-center text-sm text-slate-600 dark:text-slate-300">
          Nenhum prompt encontrado para "{searchQuery}". Limpe o filtro para ver todos os modelos.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredPrompts.map((item) => {
            const toolId = inferToolIdFromName(item.aiToolName);
            return (
              <article
                key={item.id}
                data-testid={`curated-prompt-${item.id}`}
                className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                      <AiToolBrandIcon toolId={toolId} size="sm" />
                      <span>
                        {item.aiToolName} · {item.formatLabel}
                      </span>
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {item.moduleReference}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <pre className="p-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-800 text-[11px] font-mono text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed max-h-44 overflow-y-auto">
                    {item.promptText}
                  </pre>
                </div>

                <div className="pt-2 border-t border-[#EFE9DC] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="min-h-[38px] px-3.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedId === item.id ? (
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

                  <button
                    type="button"
                    onClick={() =>
                      openAlegriaWithPrompt(
                        `AlegrIA, quero adaptar o prompt "${item.title}" (${item.aiToolName}) para a realidade da minha escola. Me faça 2 perguntas rápidas sobre a minha turma e depois me entregue a versão personalizada.`,
                      )
                    }
                    className="min-h-[38px] px-3 rounded-xl border border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E] text-xs font-semibold text-[#0F172A] dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sparkles
                      className="w-3.5 h-3.5 text-[#D96B16] dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <span>Adaptar com AlegrIA</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
