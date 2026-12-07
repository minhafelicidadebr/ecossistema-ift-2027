import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  FlaskConical,
  MessageCircle,
  Play,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  CANONICAL_EVIDENCE_RECORDS,
  CURATED_TED_CATALOG,
  DRIVER_DOMAINS_AUTHORIAL,
  EVIDENCE_LEVEL_LABELS,
  LEGAL_RIGHTS_ANCHORS,
  TRANSFER_ACTIONS_A01_A08,
  YOUTH_MICRO_PRACTICES,
  type CanonicalEvidenceRecord,
  type CuratedTedTalk,
  type EvidenceLevel,
} from "@/lib/knowledge";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { TED_PERMA_CATALOG, type TedPermaTalk } from "@/data/tedPermaCatalog";
import TedCoverImage from "@/components/youth-academy/TedCoverImage";

const TED_MEDIA_BY_CODE = new Map<string, TedPermaTalk>(
  TED_PERMA_CATALOG.map((talk) => [talk.code, talk]),
);

interface AxisKnowledgeEcosystemPanelProps {
  axisNumber: number;
  accentHex: string;
  accentLightHex: string;
}

type EcosystemTab = "evidencias" | "teds" | "praticas" | "governanca";

const AXIS_PAA_GUARDRAIL: Record<
  number,
  { title: string; rule: string; highlight: string }
> = {
  1: {
    title: "Nota Científica · Neurociência & Psicologia Positiva",
    rule: "Mindfulness gera ganhos funcionais reais, sem promessa de mudança estrutural cerebral em 8 semanas (Kral, Davidson et al., 2022). Broaden-and-Build segue válida sem razão rígida 3:1 (Brown, Sokal & Friedman, 2013), e o 50/40/10 é heurística populacional (Brown & Rohrer, 2020).",
    highlight: "N1–N2 Auditado",
  },
  2: {
    title: "Nota Científica · Ecologia, Clima & Natureza",
    rule: "A meta de ~120 min/semana em natureza (White et al., 2019) é associação observacional populacional (N2/N3), não prescrição clínica. Conexões com ODS 13/15 exigem articulação comunitária e políticas públicas.",
    highlight: "Natureza & ODS",
  },
  3: {
    title: "Nota Científica · Economia do Bem-Estar & Escada Causal",
    rule: "A satisfação e o bem-estar emocional continuam crescendo além de US$ 75 mil/ano na maioria das pessoas (Killingsworth, Kahneman & Mellers, 2023 · PNAS). Toda métrica organizacional separa Execução, Mudança Observada, Efeito Atribuído e Simulação P&L.",
    highlight: "PNAS 2023 · P&L",
  },
  4: {
    title: "Nota Científica · Educação Positiva & Proteção Infantojuvenil",
    rule: "Intervenções SEL possuem evidência robusta em meta-análise (Cipriano et al., 2023 · N1), mas não substituem atendimento clínico ou psicoterapia. Dados de menores seguem LGPD Art. 14.",
    highlight: "SEL · LGPD Art. 14",
  },
  5: {
    title: "Nota Científica · Marcos Jurídicos & Políticas Públicas",
    rule: "A PEC 19/2010 ('PEC da Felicidade') foi ARQUIVADA em 2014 e nunca se tornou emenda constitucional. A Resolução ONU 65/309 (2011) é soft law não vinculante, enquanto a CF/88 ancora dignidade e direitos sociais (Art. 1º, III e Art. 6º).",
    highlight: "D01–D04 Auditado",
  },
  6: {
    title: "Nota Científica · Trabalho Saudável, DRIVER & NR-1",
    rule: "Síntese autoral dos 6 domínios DRIVER (Oxford / WWM 2025 · CC BY-NC-ND 4.0) integrada à gestão de riscos psicossociais da NR-1. Intervenções individuais isoladas têm efeito nulo ou baixo sem redesenho organizacional (Fleming, 2024; Fan & Schor, 2025).",
    highlight: "DRIVER · NR-1",
  },
  7: {
    title: "Nota Científica · Florescimento Integral & Comunidade",
    rule: "Evidências globais (World Happiness Report 2025 — Caring & Sharing) e medidas multidimensionais (VanderWeele, 2017) mostram que vínculos de confiança e prosocialidade explicam variações substanciais no bem-estar coletivo.",
    highlight: "WHR 2025 · FIB",
  },
};

const LEVEL_SHORT_LABEL: Record<EvidenceLevel, string> = {
  N1: "N1 · Meta-análise / RCT",
  N2: "N2 · Longitudinal / Global",
  N3: "N3 · Observacional / Piloto",
  N4: "N4 · Divulgação Curada",
};

const LEGAL_STATUS_LABEL: Record<string, string> = {
  "soft-law-un": "Soft Law ONU",
  "archived-bill-2014": "Arquivada (2014)",
  "legal-doctrine-2026": "Doutrina 2026",
  "human-rights-declaration": "Direitos Humanos",
};

const AxisKnowledgeEcosystemPanel = ({
  axisNumber,
  accentHex,
  accentLightHex,
}: AxisKnowledgeEcosystemPanelProps) => {
  const [activeTab, setActiveTab] = useState<EcosystemTab>("evidencias");
  const [activeTedId, setActiveTedId] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<"all" | "N1" | "N2" | "N3">("all");

  const axisEvidences = useMemo<readonly CanonicalEvidenceRecord[]>(
    () => CANONICAL_EVIDENCE_RECORDS.filter((r) => r.axisNumbers.includes(axisNumber)),
    [axisNumber],
  );

  const filteredEvidences = useMemo(
    () =>
      levelFilter === "all"
        ? axisEvidences
        : axisEvidences.filter((r) => r.evidenceLevel === levelFilter),
    [axisEvidences, levelFilter],
  );

  const axisTeds = useMemo<readonly CuratedTedTalk[]>(
    () => CURATED_TED_CATALOG.filter((t) => t.axisNumbers.includes(axisNumber)),
    [axisNumber],
  );

  const axisPractices = useMemo(
    () => YOUTH_MICRO_PRACTICES.filter((p) => p.axisNumbers.includes(axisNumber)),
    [axisNumber],
  );

  const axisLegalNorms = useMemo(
    () => LEGAL_RIGHTS_ANCHORS.filter((l) => l.axisNumbers.includes(axisNumber)),
    [axisNumber],
  );

  const axisDriverDomains = useMemo(
    () => DRIVER_DOMAINS_AUTHORIAL.filter((d) => d.axisNumbers.includes(axisNumber)),
    [axisNumber],
  );

  const axisTransferActions = useMemo(
    () => TRANSFER_ACTIONS_A01_A08.filter((a) => a.axisNumbers.includes(axisNumber)),
    [axisNumber],
  );

  const hasGovernanceTab =
    axisLegalNorms.length > 0 ||
    axisDriverDomains.length > 0 ||
    axisTransferActions.length > 0;

  const governanceTabLabel = useMemo(() => {
    if (axisNumber === 5) return "Marcos Jurídicos D01–D04";
    if (axisNumber === 6) return "DRIVER & Ações NR-1";
    return "Ações de Transferência A01–A08";
  }, [axisNumber]);

  const guardrail = AXIS_PAA_GUARDRAIL[axisNumber] ?? AXIS_PAA_GUARDRAIL[1];

  const tabs: { id: EcosystemTab; label: string; count: number }[] = [
    { id: "evidencias", label: "Evidências PAA", count: axisEvidences.length },
    { id: "teds", label: "TED Talks · N4", count: axisTeds.length },
    { id: "praticas", label: "Micro-Práticas", count: axisPractices.length },
  ];

  if (hasGovernanceTab) {
    tabs.push({
      id: "governanca",
      label: governanceTabLabel,
      count:
        axisLegalNorms.length + axisDriverDomains.length + axisTransferActions.length,
    });
  }

  return (
    <section
      aria-labelledby={`axis-${axisNumber}-knowledge-title`}
      className="py-16 border-t border-border bg-muted/25 dark:bg-muted/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header + PAA summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p
              className="font-mono text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: accentHex }}
            >
              Acervo Científico Verificado · Eixo 0{axisNumber}
            </p>
            <h2
              id={`axis-${axisNumber}-knowledge-title`}
              className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground leading-tight"
            >
              Evidências canônicas, palestras TED em PT-BR e micro-práticas aplicadas
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Curadoria verificada com classificação explícita de nível de evidência (N1 a N4),
              links oficiais e travas contra neuromitos ou sobre-interpretação causal.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              openGlobalAlegriaChat(
                `AlegrIA, faça uma síntese das principais evidências PAA e práticas recomendadas para o Eixo ${axisNumber}.`,
              )
            }
            className="min-h-[42px] px-4 rounded-xl border border-border bg-card hover:bg-muted/60 text-xs font-semibold text-foreground inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            Explorar Eixo 0{axisNumber} com AlegrIA
          </button>
        </div>

        {/* Axis PAA v2.0 Guardrail Callout */}
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${accentHex}18`, color: accentHex }}
          >
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <h3 className="text-sm font-semibold text-foreground">
                {guardrail.title}
              </h3>
              <span className="font-mono text-[11px] text-muted-foreground">
                · {guardrail.highlight}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {guardrail.rule}
            </p>
          </div>
        </div>

        {/* Interactive Segmented Tab Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={`Acervo científico do Eixo ${axisNumber}`}
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-card border border-border"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-80">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {activeTab === "evidencias" && (
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-card border border-border">
              {(["all", "N1", "N2", "N3"] as const).map((lvl) => {
                const isSelected = levelFilter === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setLevelFilter(lvl)}
                    className={`min-h-[36px] px-3 rounded-lg font-mono text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {lvl === "all" ? "Todos" : lvl}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* TAB 1: CANONICAL EVIDENCES */}
        {activeTab === "evidencias" && (
          <div className="grid md:grid-cols-2 gap-5">
            {filteredEvidences.map((rec) => (
              <article
                key={rec.id}
                className="rounded-2xl border border-border bg-card p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-muted-foreground">
                    <span className="font-semibold" style={{ color: accentHex }}>
                      {rec.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span title={EVIDENCE_LEVEL_LABELS[rec.evidenceLevel]}>
                      {LEVEL_SHORT_LABEL[rec.evidenceLevel]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{rec.year}</span>
                  </div>

                  <h3 className="font-editorial text-lg font-semibold text-foreground leading-snug">
                    {rec.title}
                  </h3>

                  <p className="text-xs font-medium text-muted-foreground">
                    {rec.authors} — {rec.venue}
                  </p>

                  <p className="text-sm text-foreground/90 leading-relaxed">
                    {rec.findingPtBr}
                  </p>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="font-semibold text-foreground">Uso e limite:</strong>{" "}
                    {rec.usageAndLimitPtBr}
                  </p>

                  {rec.paaCautionNote && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-3 flex items-start gap-2.5 text-xs text-foreground leading-relaxed">
                      <AlertTriangle
                        className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{rec.paaCautionNote}</span>
                    </div>
                  )}
                </div>

                <div className="pt-3.5 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    PERMA+V: {rec.permaPillars.join(" · ")}
                  </span>
                  <a
                    href={rec.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                  >
                    Fonte oficial
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}

            {filteredEvidences.length === 0 && (
              <div className="md:col-span-2 rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                Nenhum registro encontrado para o filtro selecionado neste eixo.
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CURATED TED TALKS (N4) WITH 16:9 OFFICIAL COVERS & REPAIRED PT-BR / TEDx EMBED */}
        {activeTab === "teds" && (
          <div className="grid md:grid-cols-2 gap-5">
            {axisTeds.map((ted) => {
              const isPlaying = activeTedId === ted.id;
              const mediaTalk = TED_MEDIA_BY_CODE.get(ted.id);
              const providerLabel =
                ted.videoProvider === "youtube" ? "TEDx / YouTube" : "TED.com";

              return (
                <article
                  key={ted.id}
                  className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {isPlaying ? (
                      <div className="aspect-video w-full bg-slate-950 border-b border-border">
                        <iframe
                          src={ted.embedUrlPtBr}
                          title={`${ted.titlePtBr} — ${ted.speaker} (${providerLabel})`}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      </div>
                    ) : mediaTalk ? (
                      <button
                        type="button"
                        onClick={() => setActiveTedId(ted.id)}
                        aria-label={`Assistir ${ted.titlePtBr} com ${ted.speaker}`}
                        className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <TedCoverImage
                          talk={mediaTalk}
                          accentHex={accentHex}
                          isSelected={false}
                          size="card"
                        />
                      </button>
                    ) : null}

                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-muted-foreground">
                        <span className="font-semibold" style={{ color: accentHex }}>
                          {ted.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>N4 · {providerLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{ted.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ted.primaryOds}</span>
                      </div>

                      <div>
                        <h3 className="font-editorial text-lg font-semibold text-foreground leading-snug">
                          {ted.titlePtBr}
                        </h3>
                        <p className="text-xs font-medium text-muted-foreground mt-1">
                          {ted.speaker} · {ted.fibDomain}
                        </p>
                      </div>

                      <p className="text-sm text-foreground/90 leading-relaxed">
                        {ted.centralThesisPtBr}
                      </p>

                      <div className="rounded-xl bg-muted/50 border border-border p-3 text-xs text-muted-foreground leading-relaxed">
                        <strong className="font-semibold text-foreground">
                          Pergunta de reflexão:
                        </strong>{" "}
                        {ted.reflectionPromptPtBr}
                      </div>

                      {ted.paaCautionNote && (
                        <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-3 flex items-start gap-2.5 text-xs text-foreground leading-relaxed">
                          <AlertTriangle
                            className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{ted.paaCautionNote}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-border flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveTedId(isPlaying ? null : ted.id)}
                      className="min-h-[38px] px-3.5 rounded-lg bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-opacity hover:opacity-90"
                    >
                      {isPlaying ? (
                        <>
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          Fechar player
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          Assistir com legenda PT-BR
                        </>
                      )}
                    </button>

                    <a
                      href={ted.directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Abrir no {providerLabel}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* TAB 3: MICRO-PRACTICES (1–10 MIN) */}
        {activeTab === "praticas" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {axisPractices.map((practice) => (
              <article
                key={practice.id}
                className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                    <span className="font-semibold" style={{ color: accentHex }}>
                      Pilar {practice.pillar} · {practice.pillarMetaphor}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums shrink-0">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {practice.durationLabel}
                    </span>
                  </div>

                  <h3 className="font-editorial text-lg font-semibold text-foreground leading-snug">
                    {practice.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {practice.instructionPtBr}
                  </p>

                  {practice.paaNote && (
                    <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                      Nota PAA: {practice.paaNote}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-border space-y-2.5">
                  <p className="text-[11px] text-muted-foreground inline-flex items-start gap-1.5">
                    <FlaskConical className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                    <span>{practice.evidenceAnchor}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openGlobalAlegriaChat(
                        `AlegrIA, me guie passo a passo na micro-prática "${practice.title}" (Pilar ${practice.pillar}) aplicada ao Eixo ${axisNumber}.`,
                      )
                    }
                    className="min-h-[38px] w-full rounded-lg border border-border hover:bg-muted/60 text-xs font-semibold text-foreground inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" style={{ color: accentLightHex }} aria-hidden="true" />
                    Praticar com mentoria AlegrIA
                  </button>
                </div>
              </article>
            ))}

            {axisPractices.length === 0 && (
              <div className="sm:col-span-2 lg:col-span-3 rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                Explore todas as 36 micro-práticas diárias no Laboratório Prático da Formação.
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CONTEXTUAL GOVERNANCE (D01-D04 / DRIVER CC BY-NC-ND / A01-A08) */}
        {activeTab === "governanca" && hasGovernanceTab && (
          <div className="space-y-6">
            {axisLegalNorms.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  <Scale className="h-4 w-4" style={{ color: accentHex }} aria-hidden="true" />
                  <span>Marcos Jurídicos e Institucionais Auditados (D01–D04)</span>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  {axisLegalNorms.map((norm) => (
                    <article
                      key={norm.id}
                      className="rounded-2xl border border-border bg-card p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-muted-foreground">
                        <span className="font-semibold" style={{ color: accentHex }}>
                          {norm.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{LEGAL_STATUS_LABEL[norm.legalStatus] ?? norm.legalStatus}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{norm.year}</span>
                      </div>
                      <h3 className="font-editorial text-lg font-semibold text-foreground">
                        {norm.titlePtBr}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {norm.summaryPtBr}
                      </p>
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-3 text-xs text-foreground leading-relaxed">
                        <strong className="font-semibold">Regra PAA obrigatória:</strong>{" "}
                        {norm.mandatoryPaaRulePtBr}
                      </div>
                      <a
                        href={norm.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                      >
                        Consultar documento oficial
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {axisDriverDomains.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  <Briefcase className="h-4 w-4" style={{ color: accentHex }} aria-hidden="true" />
                  <span>
                    Síntese Autoral DRIVER (Oxford / WWM 2025 · CC BY-NC-ND 4.0) & Ponte NR-1
                  </span>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {axisDriverDomains.map((dom) => (
                    <article
                      key={dom.id}
                      className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2.5">
                        <p className="font-mono text-[11px] font-semibold text-muted-foreground">
                          <span style={{ color: accentHex }}>{dom.code}</span> ·{" "}
                          {dom.originalDomainEn}
                        </p>
                        <h3 className="font-editorial text-lg font-semibold text-foreground">
                          {dom.namePtBr}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {dom.authorialSummaryPtBr}
                        </p>
                        <p className="text-xs text-foreground/90 leading-relaxed">
                          <strong className="font-semibold">Ponte NR-1:</strong>{" "}
                          {dom.nr1BridgePtBr}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-border flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-mono text-muted-foreground">
                          PERMA: {dom.permaPillars.join("·")}
                        </span>
                        <a
                          href={dom.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                        >
                          Referência
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {axisTransferActions.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  <BookOpen className="h-4 w-4" style={{ color: accentHex }} aria-hidden="true" />
                  <span>Ações de Transferência Organizacional & Comunitária (A01–A08)</span>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  {axisTransferActions.map((act) => (
                    <article
                      key={act.id}
                      className="rounded-2xl border border-border bg-card p-5 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-muted-foreground">
                        <span className="font-semibold" style={{ color: accentHex }}>
                          {act.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{act.quadrant}</span>
                      </div>
                      <h3 className="font-editorial text-lg font-semibold text-foreground">
                        {act.titlePtBr}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        <strong className="font-semibold text-foreground">Como testar:</strong>{" "}
                        {act.howToTestPtBr}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        <strong className="font-semibold text-foreground">O que acompanhar:</strong>{" "}
                        {act.whatToTrackPtBr}
                      </p>
                      <div className="pt-2 border-t border-border flex items-start gap-2 text-[11px] text-muted-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{act.causalBoundaryPtBr}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default AxisKnowledgeEcosystemPanel;
