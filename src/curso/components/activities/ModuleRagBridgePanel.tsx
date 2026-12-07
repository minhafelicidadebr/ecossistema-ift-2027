import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Brain,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import {
  getCausalStageLabelPtBr,
  getModuleRagEnrichment,
} from "@/lib/knowledge";

export type RagBridgeVariant =
  | "quiz"
  | "debate"
  | "simulator"
  | "poetry"
  | "codesign"
  | "trail"
  | "videolab";

interface ModuleRagBridgePanelProps {
  moduleId: string;
  variant: RagBridgeVariant;
  defaultOpen?: boolean;
}

const VARIANT_SUBTITLE: Record<RagBridgeVariant, string> = {
  quiz: "Ancoragem N1/N2 para calibração metacognitiva e reparação de erros",
  debate: "Evidências auditadas e travas PAA para sustentar argumentos",
  simulator: "Fundamentação causal e limites metodológicos para decisões PERMA+V",
  poetry: "Ponte entre memória afetiva (codificação dual) e literatura científica",
  codesign: "Protocolos validados e micro-práticas de transferência real",
  trail: "Micro-práticas PERMA+V e ações de transferência (A01–A08) do eixo",
  videolab: "Evidências N1/N2 e plataformas acadêmicas que ampliam as TEDs (N4)",
};

function triggerAlegriaNeuroPrompt(prompt: string) {
  window.dispatchEvent(
    new CustomEvent("alegria:ask-context", { detail: { prompt } })
  );
  window.dispatchEvent(new CustomEvent("alegria:focus-chat"));
}

const ModuleRagBridgePanel = ({
  moduleId,
  variant,
  defaultOpen = false,
}: ModuleRagBridgePanelProps) => {
  const [expanded, setExpanded] = useState(defaultOpen);
  const enrichment = useMemo(
    () => getModuleRagEnrichment(moduleId),
    [moduleId]
  );

  const topEvidences = enrichment.evidences.slice(0, 3);
  const topResources = enrichment.academicResources.slice(0, 2);
  const showTransferPractice = variant === "trail" || variant === "codesign";

  return (
    <section
      aria-label="Acervo científico curado e neuroaprendizagem"
      className="border-t border-border bg-muted/20 px-5 py-4 space-y-3"
    >
      {/* Top row: metadata + expand toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F766E] dark:text-[#2DD4BF] flex items-center gap-1.5">
            <Brain className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Acervo Científico · Pilar 0{enrichment.axisNumber} ·{" "}
              {enrichment.evidences.length} evidências ·{" "}
              {enrichment.academicResources.length} fontes abertas
            </span>
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {VARIANT_SUBTITLE[variant]}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="min-h-[34px] px-3 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
          <span>{expanded ? "Ocultar acervo científico" : "Ver evidências & cursos"}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Methodological Guardrail */}
      <div className="rounded-lg border border-amber-500/25 bg-amber-500/[0.06] px-3 py-2 flex items-start gap-2 text-xs text-foreground/90 leading-relaxed">
        <AlertTriangle
          className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <span>
          <strong className="font-semibold text-foreground">Nota metodológica:</strong>{" "}
          {enrichment.paaModuleGuardrail}
        </span>
      </div>

      {/* Neuroaprendizagem AlegrIA quick starters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground inline-flex items-center gap-1 mr-1">
          <Sparkles className="h-3 w-3 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
          AlegrIA Neuro:
        </span>
        {enrichment.neuroPromptStarters.map((starter) => (
          <button
            key={starter.id}
            type="button"
            onClick={() => triggerAlegriaNeuroPrompt(starter.prompt)}
            className="min-h-[32px] px-2.5 rounded-lg border border-border bg-card hover:border-[#0F766E]/40 hover:bg-muted/60 text-xs font-medium text-foreground transition-colors whitespace-nowrap cursor-pointer"
          >
            {starter.modeLabel}
          </button>
        ))}
      </div>

      {/* Expandable RAG Drawer */}
      {expanded && (
        <div className="pt-3 border-t border-border/80 space-y-4">
          {showTransferPractice && enrichment.recommendedPractice && (
            <div className="rounded-xl border border-border bg-card p-3.5 space-y-1.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0F766E] dark:text-[#2DD4BF]">
                Micro-prática Recomendada · Pilar {enrichment.recommendedPractice.pillar} ·{" "}
                {enrichment.recommendedPractice.durationMinutes} min
              </p>
              <h5 className="font-heading font-bold text-sm text-foreground">
                {enrichment.recommendedPractice.title}
              </h5>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {enrichment.recommendedPractice.instructionPtBr}
              </p>
              {enrichment.recommendedTransferAction && (
                <p className="text-[11px] text-foreground/80 pt-1 border-t border-border/60">
                  <strong className="font-semibold">
                    Ação {enrichment.recommendedTransferAction.code}:
                  </strong>{" "}
                  {enrichment.recommendedTransferAction.titlePtBr} —{" "}
                  {enrichment.recommendedTransferAction.howToTestPtBr}
                </p>
              )}
            </div>
          )}

          {/* Top Tier-1 / N1-N2 Evidences */}
          {topEvidences.length > 0 && (
            <div className="space-y-2">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Artigos mais citados e evidências auditadas (N1/N2)
              </p>
              <div className="grid gap-2">
                {topEvidences.map((ev) => (
                  <article
                    key={ev.id}
                    className="rounded-xl border border-border bg-card p-3 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
                      <span>
                        <strong className="text-[#0F766E] dark:text-[#2DD4BF]">
                          {ev.code}
                        </strong>{" "}
                        · {ev.evidenceLevel} · {ev.year} ·{" "}
                        {getCausalStageLabelPtBr(ev.causalStage)}
                      </span>
                      <a
                        href={ev.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-sans font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                      >
                        DOI / Fonte
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                    <p className="font-heading font-bold text-xs text-foreground leading-snug">
                      {ev.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {ev.authors} — {ev.venue}
                    </p>
                    <p className="text-xs text-foreground/85 leading-relaxed">
                      {ev.findingPtBr}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Open Academic Platforms */}
          {topResources.length > 0 && (
            <div className="space-y-2">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                Plataformas acadêmicas e repositórios abertos
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {topResources.map((res) => (
                  <a
                    key={res.id}
                    href={res.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-border bg-card hover:border-[#0F766E]/40 p-3 space-y-1 transition-colors block"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
                      <span>
                        <strong className="text-[#0F766E] dark:text-[#2DD4BF]">
                          {res.code}
                        </strong>{" "}
                        · {res.institution}
                      </span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                    </div>
                    <p className="font-heading font-bold text-xs text-foreground leading-snug">
                      {res.titlePtBr}
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      {res.summaryPtBr}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default ModuleRagBridgePanel;
