import { useState } from "react";
import { Check, Copy, ExternalLink, Layers, Lightbulb, Sparkles } from "lucide-react";
import {
  AI_ECOSYSTEM_TOOLS,
  type IntegratedAiTool,
} from "@/lib/estudio-educador/educatorPromptEngine";
import { AiToolBrandBanner } from "@/components/estudio-educador/AiToolBrandEmblem";
import { AI_TOOL_BRAND_META } from "@/lib/estudio-educador/aiToolBrandMeta";

function openAlegriaWithPrompt(prompt: string) {
  window.dispatchEvent(new CustomEvent("mf:open-alegria", { detail: { prompt } }));
}

export function AiEcosystemHub() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const flagship = AI_ECOSYSTEM_TOOLS.find((t) => t.isFlagship) ?? AI_ECOSYSTEM_TOOLS[0];
  const complementaryTools = AI_ECOSYSTEM_TOOLS.filter((t) => t.id !== flagship.id);

  const handleCopy = async (tool: IntegratedAiTool) => {
    try {
      await navigator.clipboard.writeText(tool.readyPromptTemplate);
      setCopiedId(tool.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <section
      id="ferramentas-parceiras"
      aria-labelledby="ecossistema-10-ias-heading"
      className="space-y-6"
    >
      <div className="space-y-1.5 border-b border-[#E5DEC9] dark:border-slate-800 pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
          Passo 05 · Ferramentas Criativas de IA · Guia Visual
        </p>
        <h2
          id="ecossistema-10-ias-heading"
          className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight"
        >
          Quer ir além? 10 ferramentas de inteligência artificial para sua escola
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Você já consegue criar slides, podcasts e infográficos diretamente aqui no Estúdio. E,
          quando quiser diagramar cartazes, compor músicas de foco ou fazer enquetes ao vivo com os
          alunos, estas 10 ferramentas se conectam com os nossos prompts em 1 clique.
        </p>
      </div>

      <article
        data-testid="ai-tool-flagship-notebooklm"
        className="rounded-2xl bg-[#0B1220] text-white border border-slate-800 overflow-hidden shadow-lg"
      >
        <AiToolBrandBanner toolId={flagship.id} rank={flagship.rank} />

        <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-[#2DD4BF]">FERRAMENTA PRINCIPAL DE ESTUDO</span>
              <span className="text-slate-400">· {AI_TOOL_BRAND_META[flagship.id].tagline}</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white">
              {flagship.name}
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed">{flagship.schoolRole}</p>

            <div className="pt-1 flex items-start gap-2 text-xs text-amber-200 leading-relaxed">
              <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" aria-hidden="true" />
              <span>
                <strong>Por que ajuda na aula:</strong> {flagship.neuroBenefit}
              </span>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={flagship.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Abrir {AI_TOOL_BRAND_META[flagship.id].shortName}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => handleCopy(flagship)}
                className="min-h-[42px] px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedId === flagship.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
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
                    "AlegrIA, me explique em passos simples como baixar o material de um módulo aqui no Estúdio e transformar em slides e podcast para a minha escola.",
                  )
                }
                className="min-h-[42px] px-3.5 rounded-xl border border-slate-700 hover:border-[#2DD4BF] text-[#2DD4BF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tirar dúvida com AlegrIA</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#111C33] border border-slate-800 p-4 sm:p-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2DD4BF] inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              Como usar em 3 passos (menos de 5 min)
            </p>
            <ol className="space-y-2.5 text-xs text-slate-200 leading-relaxed">
              {flagship.quickSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono font-bold tabular-nums text-amber-300 shrink-0">
                    0{i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </article>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {complementaryTools.map((tool) => {
          const brand = AI_TOOL_BRAND_META[tool.id];
          return (
            <article
              key={tool.id}
              data-testid={`ai-tool-card-${tool.id}`}
              className="rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 overflow-hidden flex flex-col justify-between hover:border-[#0F766E]/60 transition-colors shadow-sm"
            >
              <div>
                <AiToolBrandBanner toolId={tool.id} rank={tool.rank} compact />

                <div className="p-5 space-y-3">
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                      {brand.tagline}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tool.schoolRole}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#EFE9DC] dark:border-slate-800 space-y-1.5 text-xs">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      <strong className="text-[#D96B16] dark:text-amber-400">
                        Por que ajuda na aula:
                      </strong>{" "}
                      {tool.neuroBenefit}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      <strong className="text-[#0F172A] dark:text-slate-200">Quando usar:</strong>{" "}
                      {tool.whenToUse}
                    </p>
                  </div>

                  <ol className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400 leading-snug pt-1">
                    {tool.quickSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="font-mono font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                          {i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[#EFE9DC] dark:border-slate-800 bg-[#FAF8F3]/60 dark:bg-[#0D1526]/60 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(tool)}
                  className="min-h-[36px] px-3 rounded-lg bg-white dark:bg-slate-800 hover:bg-[#0F766E] hover:text-white border border-[#DFD7C8] dark:border-slate-700 text-xs font-semibold text-[#0F172A] dark:text-slate-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedId === tool.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Prompt</span>
                    </>
                  )}
                </button>

                <a
                  href={tool.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] px-2.5 rounded-lg text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1"
                >
                  <span>Abrir site</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
