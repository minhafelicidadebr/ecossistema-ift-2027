import { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  Globe2,
  HelpCircle,
  LineChart,
  MessageCircle,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  CANTRIL_COUNTRY_PRESETS,
  WHR_DETECTIVE_CHALLENGES,
  WHR_ERA_FILTERS,
  WORLD_HAPPINESS_REPORTS,
  computeCantrilSimulation,
  filterWhReports,
  type CantrilSimulatorInputs,
  type WhReportEdition,
  type WhrCoverPhotoKey,
  type WhrEraId,
} from "@/lib/knowledge/worldHappinessReportsData";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import { useAuth } from "@/curso/hooks/useAuth";
import { touchCursoActivity } from "@/curso/lib/cursoStorage";
import heroObservatoryImg from "@/assets/images/whr_global_observatory_hero_1795983092418.jpg";
import coverFoundationImg from "@/assets/images/whr_era_foundation_cover_1795983092536.jpg";
import coverCommunityImg from "@/assets/images/whr_era_community_cover_1795983093460.jpg";
import coverFutureImg from "@/assets/images/whr_era_future_cover_1795983095139.jpg";

type WhrStudioTab = "archive" | "simulator" | "timeline" | "detective";

const COVER_PHOTOS: Record<WhrCoverPhotoKey, string> = {
  foundation: coverFoundationImg,
  community: coverCommunityImg,
  future: coverFutureImg,
};

const STUDIED_EDITIONS_STORAGE_KEY = "mf_whr_studied_editions_v1";

function loadStudiedEditions(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STUDIED_EDITIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n): n is number => typeof n === "number") : [];
  } catch {
    return [];
  }
}

function saveStudiedEditions(years: number[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STUDIED_EDITIONS_STORAGE_KEY, JSON.stringify(years));
  } catch {
    // Ignore storage quota errors
  }
}

interface WorldHappinessInteractiveLabProps {
  /** Compact variant used inside AxisLearningWorkspace module view */
  compact?: boolean;
}

export default function WorldHappinessInteractiveLab({
  compact = false,
}: WorldHappinessInteractiveLabProps) {
  const { user } = useAuth();
  const activeUserId = user?.id || "guest";

  const [activeTab, setActiveTab] = useState<WhrStudioTab>("archive");
  const [selectedEra, setSelectedEra] = useState<"all" | WhrEraId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState<number>(2025);
  const [studiedYears, setStudiedYears] = useState<number[]>(loadStudiedEditions);

  // Cantril Simulator state
  const [activePresetId, setActivePresetId] = useState<string>("brazil-2026");
  const [simInputs, setSimInputs] = useState<CantrilSimulatorInputs>(
    () => CANTRIL_COUNTRY_PRESETS[1].inputs,
  );

  // Detective Quiz state
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [solvedChallengeIds, setSolvedChallengeIds] = useState<string[]>([]);
  const [detectiveRewarded, setDetectiveRewarded] = useState(false);

  const filteredEditions = useMemo(
    () => filterWhReports({ era: selectedEra, query: searchQuery }),
    [selectedEra, searchQuery],
  );

  const activeEdition: WhReportEdition = useMemo(() => {
    const exact = filteredEditions.find((e) => e.year === selectedYear);
    if (exact) return exact;
    return filteredEditions[0] ?? WORLD_HAPPINESS_REPORTS[WORLD_HAPPINESS_REPORTS.length - 2];
  }, [filteredEditions, selectedYear]);

  const simResult = useMemo(() => computeCantrilSimulation(simInputs), [simInputs]);

  const currentChallenge = WHR_DETECTIVE_CHALLENGES[challengeIdx] ?? WHR_DETECTIVE_CHALLENGES[0];

  const handleMarkEditionStudied = (edition: WhReportEdition) => {
    if (!studiedYears.includes(edition.year)) {
      const next = [...studiedYears, edition.year];
      setStudiedYears(next);
      saveStudiedEditions(next);
      touchCursoActivity(activeUserId, `whr_edition_${edition.year}`, 15);
    }
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = CANTRIL_COUNTRY_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setSimInputs({ ...preset.inputs });
  };

  const handleSliderChange = (key: keyof CantrilSimulatorInputs, value: number) => {
    setActivePresetId("custom");
    setSimInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelectAnswer = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentChallenge.correctIndex) {
      setSolvedChallengeIds((prev) => {
        if (prev.includes(currentChallenge.id)) return prev;
        const next = [...prev, currentChallenge.id];
        if (next.length >= 4 && !detectiveRewarded) {
          setDetectiveRewarded(true);
          touchCursoActivity(activeUserId, "whr_detective_mastery", 40);
        }
        return next;
      });
    }
  };

  const handleNextChallenge = () => {
    setSelectedOption(null);
    setChallengeIdx((prev) => (prev + 1) % WHR_DETECTIVE_CHALLENGES.length);
  };

  const handleResetDetective = () => {
    setChallengeIdx(0);
    setSelectedOption(null);
    setSolvedChallengeIds([]);
  };

  return (
    <section
      aria-labelledby="whr-interactive-studio-heading"
      className={compact ? "space-y-6" : "py-14 border-b border-border bg-background"}
    >
      <div className={compact ? "space-y-6" : "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"}>
        {/* ─── EDITORIAL STUDIO HERO CARD WITH HOLLYWOOD STUDIO PHOTOGRAPHY ─── */}
        <div className="relative overflow-hidden rounded-2xl border border-border bg-[#08151E] text-white">
          <img
            src={heroObservatoryImg}
            alt="Observatório editorial do Relatório Mundial da Felicidade com monografias anuais sob luz dourada"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#08151E]/95 via-[#08151E]/85 to-[#08151E]/55"
          />
          <div
            className="h-[3px] w-full relative z-10"
            style={{ background: "linear-gradient(90deg, #0F766E 0%, #F59E0B 50%, #E11D48 100%)" }}
            aria-hidden="true"
          />

          <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5EEAD4]">
                <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Observatório Oficial WHR · 14 Edições (2012–2026) · Curadoria Científica</span>
              </div>
              <h2
                id="whr-interactive-studio-heading"
                className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.12] text-white [text-wrap:balance]"
              >
                Todas as Edições do Relatório Mundial da Felicidade — Capas, PDFs Oficiais e Simulador Cantril
              </h2>
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                Explore os achados científicos auditados desde a edição inaugural de 2012 até 2026
                (Oxford · Gallup · ONU SDSN), baixe os relatórios originais em{" "}
                <span className="font-medium text-white">worldhappiness.report</span> e teste os 6
                determinantes estruturais da Escala de Cantril em tempo real.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-4">
              <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                <span>Progresso no Acervo WHR</span>
                <span className="text-[#5EEAD4] inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Fontes Oficiais
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <p className="font-mono text-2xl font-bold tabular-nums text-[#FDE047]">
                  {studiedYears.length} / {WORLD_HAPPINESS_REPORTS.length}
                  <span className="text-xs font-normal text-slate-300 ml-1.5">edições</span>
                </p>
                <span className="font-mono text-xs tabular-nums text-slate-300">
                  {solvedChallengeIds.length}/{WHR_DETECTIVE_CHALLENGES.length} casos
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Todas as 14 edições estão integradas ao acervo da Sra. AlegrIA para perguntas
                aprofundadas sobre qualquer ano (nota: não houve edição em 2014).
              </p>
            </div>
          </div>
        </div>

        {/* ─── 4-MODE INTERACTIVE LEARNING TABS ─── */}
        <div
          role="tablist"
          aria-label="Dinâmicas interativas do Relatório Mundial da Felicidade"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-card border border-border"
        >
          {[
            { id: "archive" as const, label: "Capas & PDFs (14 Edições)", icon: BookOpen },
            { id: "simulator" as const, label: "Simulador Escala de Cantril", icon: SlidersHorizontal },
            { id: "timeline" as const, label: "Brasil & Mundo (2012–2026)", icon: LineChart },
            { id: "detective" as const, label: "Desafio Detetive WHR (+40 IFT)", icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-3.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                  selected
                    ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            MODE 1: ACERVO DE CAPAS, RESUMOS & PDFs OFICIAIS (14 EDIÇÕES)
            ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "archive" && (
          <div className="space-y-6">
            {/* Era Filter + RAG Instant Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Filtrar edições por período"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-card border border-border"
              >
                {WHR_ERA_FILTERS.map((era) => {
                  const active = selectedEra === era.id;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      onClick={() => setSelectedEra(era.id)}
                      className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? "bg-[#0F766E] text-white"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                      }`}
                    >
                      {era.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-80">
                <Search
                  className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar no acervo WHR (ex: 2024, carteira, redes, Brasil)"
                  aria-label="Buscar nas 14 edições do Relatório Mundial da Felicidade"
                  className="w-full min-h-[40px] pl-9 pr-3 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40"
                />
              </div>
            </div>

            {/* Editorial Book-Cover Grid */}
            {filteredEditions.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center space-y-2">
                <p className="text-sm font-semibold text-foreground">
                  Nenhuma edição corresponde a &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="text-xs text-muted-foreground">
                  Tente termos como &ldquo;saúde mental&rdquo;, &ldquo;migração&rdquo;, &ldquo;Finlândia&rdquo;,
                  &ldquo;carteira perdida&rdquo; ou &ldquo;era digital&rdquo;. Lembre-se: não houve
                  edição oficial publicada em 2014.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEra("all");
                    setSearchQuery("");
                  }}
                  className="mt-2 min-h-[36px] px-4 rounded-lg border border-border bg-muted/50 hover:bg-muted text-xs font-semibold text-foreground cursor-pointer"
                >
                  Mostrar todas as 14 edições
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {filteredEditions.map((ed) => {
                  const isSelected = ed.year === activeEdition.year;
                  const isStudied = studiedYears.includes(ed.year);
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onClick={() => setSelectedYear(ed.year)}
                      aria-pressed={isSelected}
                      aria-label={`Abrir dossiê do World Happiness Report ${ed.year}: ${ed.themeTitlePtBr}`}
                      className={`group relative text-left rounded-xl overflow-hidden transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                        isSelected
                          ? "p-[2px] -translate-y-0.5 shadow-md"
                          : "border border-border hover:-translate-y-0.5"
                      }`}
                      style={
                        isSelected
                          ? {
                              background: `linear-gradient(145deg, ${ed.coverAccentHex}, ${ed.coverSecondaryHex})`,
                            }
                          : undefined
                      }
                    >
                      <div className="relative aspect-[3/4] w-full rounded-[10px] overflow-hidden bg-[#0B1622] flex flex-col justify-between p-3 text-white">
                        {/* Photorealistic Cover Backdrop */}
                        <img
                          src={COVER_PHOTOS[ed.coverPhotoKey]}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-transform duration-300 group-hover:scale-105"
                        />
                        {/* Editorial Scrim & Year Color Wash */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(180deg, ${ed.coverAccentHex}CC 0%, rgba(8,21,30,0.72) 48%, rgba(8,21,30,0.96) 100%)`,
                          }}
                        />
                        {/* Subtle top hairline monograph stripe */}
                        <div
                          aria-hidden="true"
                          className="absolute top-0 inset-x-0 h-[3px]"
                          style={{
                            background: `linear-gradient(90deg, ${ed.coverAccentHex}, ${ed.coverSecondaryHex})`,
                          }}
                        />

                        {/* Cover Header */}
                        <div className="relative z-10 flex items-start justify-between gap-1">
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/80">
                              WHR · {ed.editionNumber}ª Ed.
                            </p>
                            <p className="font-editorial text-2xl font-bold leading-none tabular-nums text-white mt-0.5">
                              {ed.year}
                            </p>
                          </div>
                          {isStudied && (
                            <CheckCircle2
                              className="w-4 h-4 text-[#5EEAD4] shrink-0"
                              aria-label="Edição estudada"
                            />
                          )}
                        </div>

                        {/* Cover Footer */}
                        <div className="relative z-10 space-y-1.5">
                          <p className="text-[11px] font-semibold leading-snug text-white line-clamp-3">
                            {ed.themeTitlePtBr}
                          </p>
                          <p className="font-mono text-[10px] text-white/80 tabular-nums pt-1 border-t border-white/20">
                            #1 {ed.rank1Country} · BR #{ed.brazilRank}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* ─── ACTIVE EDITION DOSSIER & OFFICIAL PDF ACCESS ─── */}
            <article className="rounded-2xl border border-border bg-card overflow-hidden">
              <div
                className="h-[3px] w-full"
                style={{
                  background: `linear-gradient(90deg, ${activeEdition.coverAccentHex}, ${activeEdition.coverSecondaryHex})`,
                }}
                aria-hidden="true"
              />
              <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Larger Tactile Cover + Official Download/Source CTAs */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="relative aspect-[3/4] max-w-[260px] mx-auto lg:mx-0 rounded-xl overflow-hidden border border-border shadow-sm bg-[#08151E] text-white flex flex-col justify-between p-5">
                    <img
                      src={COVER_PHOTOS[activeEdition.coverPhotoKey]}
                      alt={`Capa editorial representativa do World Happiness Report ${activeEdition.year}`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover opacity-60"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(180deg, ${activeEdition.coverAccentHex}C8 0%, rgba(8,21,30,0.68) 46%, rgba(8,21,30,0.96) 100%)`,
                      }}
                    />

                    <div className="relative z-10 space-y-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
                        World Happiness Report
                      </p>
                      <p className="font-editorial text-5xl font-bold tabular-nums leading-none text-white">
                        {activeEdition.year}
                      </p>
                      <p className="font-mono text-[11px] text-white/85 pt-1">
                        {activeEdition.editionNumber}ª Edição · {activeEdition.releaseDatePtBr}
                      </p>
                    </div>

                    <div className="relative z-10 space-y-2.5">
                      <p className="font-editorial text-lg font-semibold leading-snug text-white">
                        {activeEdition.themeTitlePtBr}
                      </p>
                      <p className="text-[11px] text-white/80 leading-relaxed">
                        {activeEdition.publisher}
                      </p>
                      <div className="pt-2 border-t border-white/20 flex items-center justify-between font-mono text-[11px] tabular-nums text-white/90">
                        <span>#1 {activeEdition.rank1Country} ({activeEdition.rank1Score.toFixed(2)})</span>
                        <span>BR #{activeEdition.brazilRank}</span>
                      </div>
                    </div>
                  </div>

                  {/* Direct Official PDF & Portal Actions */}
                  <div className="space-y-2 max-w-[260px] mx-auto lg:mx-0">
                    <a
                      href={activeEdition.officialPdfPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[42px] px-4 rounded-xl text-xs font-semibold text-white inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-95"
                      style={{ backgroundColor: activeEdition.coverAccentHex }}
                    >
                      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Acessar PDF &amp; Dados Oficiais
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleMarkEditionStudied(activeEdition)}
                      className={`w-full min-h-[40px] px-4 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        studiedYears.includes(activeEdition.year)
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : "border-border bg-muted/40 hover:bg-muted text-foreground"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {studiedYears.includes(activeEdition.year)
                        ? `Edição ${activeEdition.year} registrada (+15 IFT)`
                        : `Marcar WHR ${activeEdition.year} estudado (+15 IFT)`}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        openGlobalAlegriaChat({
                          prompt: `Explique em profundidade os achados do World Happiness Report ${activeEdition.year} (${activeEdition.themeTitlePtBr}), a posição do Brasil (#${activeEdition.brazilRank}) e como aplicar essas evidências em políticas públicas e educação.`,
                          tab: "pagina",
                        })
                      }
                      className="w-full min-h-[40px] px-4 rounded-xl border border-border bg-card hover:bg-muted/50 text-xs font-semibold text-foreground inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
                      Debater WHR {activeEdition.year} com AlegrIA
                    </button>

                    <p className="text-[11px] text-muted-foreground leading-relaxed text-center lg:text-left">
                      Fonte oficial:{" "}
                      <a
                        href={activeEdition.officialEditionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-foreground"
                      >
                        worldhappiness.report/ed/{activeEdition.year}/
                      </a>
                    </p>
                  </div>
                </div>

                {/* Right Column: Executive Summary, Key Findings, Chapters & PAA Guardrail */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-muted-foreground">
                      {activeEdition.code} · {activeEdition.eraLabelPtBr} ·{" "}
                      {activeEdition.countriesEvaluated} países avaliados · Editores:{" "}
                      {activeEdition.editors}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground leading-tight">
                      WHR {activeEdition.year}: {activeEdition.themeTitlePtBr}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {activeEdition.executiveSummaryPtBr}
                    </p>
                  </div>

                  {/* Quantitative Snapshot Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl border border-border bg-muted/30 p-3.5">
                      <p className="font-mono text-[11px] text-muted-foreground">Líder Global (#1)</p>
                      <p className="font-editorial text-lg font-semibold text-foreground mt-0.5">
                        {activeEdition.rank1Country}
                      </p>
                      <p className="font-mono text-xs tabular-nums text-muted-foreground">
                        Cantril {activeEdition.rank1Score.toFixed(2)} · Top 3:{" "}
                        {activeEdition.top3Countries.join(", ")}
                      </p>
                    </div>

                    <div className="rounded-xl border border-border bg-muted/30 p-3.5">
                      <p className="font-mono text-[11px] text-muted-foreground">Posição do Brasil</p>
                      <p className="font-editorial text-lg font-semibold text-foreground mt-0.5 tabular-nums">
                        #{activeEdition.brazilRank}º lugar
                      </p>
                      <p className="font-mono text-xs tabular-nums text-muted-foreground">
                        Score Cantril: {activeEdition.brazilScore.toFixed(2)} / 10
                      </p>
                    </div>

                    <div className="rounded-xl border border-border bg-muted/30 p-3.5">
                      <p className="font-mono text-[11px] text-muted-foreground">Tema Oficial (EN)</p>
                      <p className="text-xs font-semibold text-foreground mt-1 leading-snug">
                        {activeEdition.officialThemeEn}
                      </p>
                    </div>
                  </div>

                  {/* Verified Key Findings */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                      Principais Achados Científicos da Edição {activeEdition.year}
                    </h4>
                    <ol className="space-y-2.5">
                      {activeEdition.keyFindings.map((finding, idx) => (
                        <li
                          key={finding}
                          className="flex items-start gap-3 text-sm text-foreground/90 leading-relaxed"
                        >
                          <span
                            className="font-mono text-xs font-bold tabular-nums w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 text-white"
                            style={{ backgroundColor: activeEdition.coverAccentHex }}
                          >
                            0{idx + 1}
                          </span>
                          <span>{finding}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Special Chapters & Policy Takeaway */}
                  <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-border">
                    <div className="space-y-2">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        Capítulos Especiais em Destaque
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-foreground/85">
                        {activeEdition.specialChaptersPtBr.map((chap) => (
                          <li key={chap} className="flex items-start gap-2">
                            <span className="text-muted-foreground mt-0.5" aria-hidden="true">
                              ·
                            </span>
                            <span>{chap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                          Aplicação em Políticas &amp; Gestão
                        </h4>
                        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                          {activeEdition.policyImplicationPtBr}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border bg-muted/35 p-3 text-xs text-muted-foreground leading-relaxed">
                        <span className="font-semibold text-foreground">Nota Metodológica: </span>
                        {activeEdition.paaMethodologicalNote}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════
            MODE 2: SIMULADOR INTERATIVO DA ESCALA DE CANTRIL (6 FATORES)
            ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "simulator" && (
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div
              className="h-[3px] w-full"
              style={{ background: "linear-gradient(90deg, #0F766E, #E11D48, #F59E0B, #7C3AED)" }}
              aria-hidden="true"
            />
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="font-mono text-xs text-[#0F766E] dark:text-[#2DD4BF]">
                    Laboratório Interativo · Decomposição dos 6 Fatores Estruturais do WHR
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground">
                    Simulador da Escala de Cantril (0–10)
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Carregue perfis empíricos reais (Finlândia, Brasil 2015/2023/2026 ou Costa Rica) ou
                    ajuste os 6 controles abaixo para observar como suporte social, liberdade e
                    confiança alteram o bem-estar nacional acima da linha-base (Distopia + Resíduo = 2,05).
                  </p>
                </div>
              </div>

              {/* Country Presets */}
              <div className="flex flex-wrap items-center gap-2">
                {CANTRIL_COUNTRY_PRESETS.map((preset) => {
                  const isActive = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyPreset(preset.id)}
                      className={`min-h-[38px] px-3.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] border-transparent"
                          : "bg-muted/35 hover:bg-muted border-border text-foreground"
                      }`}
                    >
                      {preset.label} · {preset.actualRank}
                    </button>
                  );
                })}
              </div>

              {/* Two-Zone Sandbox Layout (6_education_simulations.md) */}
              <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                {/* Left / Visual Stage (7 cols): Live Cantril Ladder & Decomposition */}
                <div className="lg:col-span-7 rounded-2xl border border-border bg-muted/25 p-5 sm:p-6 flex flex-col justify-between gap-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-muted-foreground">
                        Avaliação de Vida Projetada (Escala de Cantril)
                      </p>
                      <div className="flex items-baseline gap-2.5 mt-1">
                        <span className="font-mono text-5xl font-bold tabular-nums text-foreground">
                          {simResult.totalScore.toFixed(2)}
                        </span>
                        <span className="font-mono text-sm text-muted-foreground">/ 10,00</span>
                      </div>
                      <p className="text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] mt-1">
                        {simResult.projectedBandLabel} · {simResult.estimatedRankRange}
                      </p>
                    </div>

                    {/* Visual Cantril 0–10 Ladder Gauge */}
                    <div className="flex items-end gap-1.5 h-20" aria-hidden="true">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rung) => {
                        const filled = simResult.totalScore >= rung - 0.35;
                        return (
                          <div
                            key={rung}
                            className={`w-2.5 rounded-t-sm transition-all duration-200 ${
                              filled ? "bg-[#0F766E] dark:bg-[#2DD4BF]" : "bg-border"
                            }`}
                            style={{ height: `${rung * 10}%` }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Stacked Horizontal Decomposition Bar */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                      <span>Decomposição Explicativa (Distopia + Resíduo 2,05 + 6 Fatores)</span>
                      <span className="tabular-nums">Total: {simResult.totalScore.toFixed(2)} pts</span>
                    </div>
                    <div className="h-5 w-full rounded-lg overflow-hidden bg-border/60 flex">
                      <div
                        title={`Base Distopia + Resíduo: ${simResult.dystopiaBaseline.toFixed(2)}`}
                        className="h-full bg-slate-500/70 transition-all duration-200"
                        style={{ width: `${(simResult.dystopiaBaseline / 8.5) * 100}%` }}
                      />
                      {simResult.contributions.map((c) => (
                        <div
                          key={c.key}
                          title={`${c.label}: +${c.points.toFixed(2)} pts`}
                          className="h-full transition-all duration-200"
                          style={{
                            width: `${(c.points / 8.5) * 100}%`,
                            backgroundColor: c.colorHex,
                          }}
                        />
                      ))}
                    </div>

                    {/* Factor Breakdown Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                      {simResult.contributions.map((c) => (
                        <div
                          key={c.key}
                          className="rounded-lg border border-border bg-card px-3 py-2 flex items-center justify-between gap-2"
                        >
                          <span className="text-[11px] font-medium text-foreground truncate">
                            {c.label}
                          </span>
                          <span
                            className="font-mono text-xs font-bold tabular-nums shrink-0"
                            style={{ color: c.colorHex }}
                          >
                            +{c.points.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Scientific Insight Callout */}
                  <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                    <p className="font-mono text-[11px] font-semibold text-[#D96B16] dark:text-[#FBBF24] inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      Interpretação Científica em Tempo Real
                    </p>
                    <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                      {simResult.scientificFeedbackPtBr}
                    </p>
                  </div>
                </div>

                {/* Right / Control Deck (5 cols): 6 Labeled Sliders */}
                <div className="lg:col-span-5 rounded-2xl border border-border bg-card p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-editorial text-lg font-semibold text-foreground">
                      Ajuste os 6 Determinantes
                    </h4>
                    <button
                      type="button"
                      onClick={() => handleApplyPreset("brazil-2026")}
                      className="text-xs font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Resetar Brasil
                    </button>
                  </div>

                  <div className="space-y-4">
                    {simResult.contributions.map((c) => {
                      const val = simInputs[c.key];
                      const inputId = `whr-slider-${c.key}`;
                      return (
                        <div key={c.key} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <label htmlFor={inputId} className="font-semibold text-foreground">
                              {c.label}
                            </label>
                            <span className="font-mono tabular-nums text-muted-foreground">
                              {val}/100 ·{" "}
                              <strong style={{ color: c.colorHex }}>+{c.points.toFixed(2)} pts</strong>
                            </span>
                          </div>
                          <input
                            id={inputId}
                            type="range"
                            min={0}
                            max={100}
                            step={1}
                            value={val}
                            onChange={(e) => handleSliderChange(c.key, Number(e.target.value))}
                            className="w-full accent-[#0F766E] cursor-pointer"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════
            MODE 3: LINHA DO TEMPO COMPARATIVA — BRASIL & MUNDO (2012–2026)
            ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "timeline" && (
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#0F766E] dark:text-[#2DD4BF]">
                  Série Histórica Longitudinal · 14 Edições Oficiais (2012–2026)
                </p>
                <h3 className="font-editorial text-2xl font-semibold text-foreground">
                  Trajetória do Brasil (#16 ao #49 → #32) e Liderança Global
                </h3>
                <p className="text-sm text-muted-foreground">
                  Clique em qualquer ano na linha do tempo para abrir o dossiê completo da edição e
                  baixar o relatório oficial.
                </p>
              </div>
              <div className="font-mono text-xs tabular-nums text-muted-foreground">
                Pico BR: #16 (2015) · Vale BR: #49 (2023) · Atual: #32 (2026)
              </div>
            </div>

            {/* Responsive Interactive SVG Longitudinal Chart */}
            <div className="w-full overflow-x-auto pb-2">
              <svg
                viewBox="0 0 920 260"
                className="w-full min-w-[680px] h-auto"
                role="img"
                aria-label="Gráfico longitudinal da posição do Brasil no World Happiness Report de 2012 a 2026"
              >
                {/* Horizontal grid guides (Rank #10, #25, #40, #55) */}
                {[10, 25, 40, 55].map((rank) => {
                  const y = 30 + ((rank - 1) / 56) * 185;
                  return (
                    <g key={rank}>
                      <line
                        x1={48}
                        x2={896}
                        y1={y}
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity={0.12}
                        strokeDasharray="4 4"
                      />
                      <text
                        x={38}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-muted-foreground text-[10px] font-mono"
                      >
                        #{rank}
                      </text>
                    </g>
                  );
                })}

                {/* Polyline connecting Brazil's rank across the 14 editions */}
                <polyline
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  points={WORLD_HAPPINESS_REPORTS.map((ed, i) => {
                    const x = 68 + (i / (WORLD_HAPPINESS_REPORTS.length - 1)) * 810;
                    const y = 30 + ((ed.brazilRank - 1) / 56) * 185;
                    return `${x},${y}`;
                  }).join(" ")}
                />

                {/* Clickable Milestone Nodes */}
                {WORLD_HAPPINESS_REPORTS.map((ed, i) => {
                  const x = 68 + (i / (WORLD_HAPPINESS_REPORTS.length - 1)) * 810;
                  const y = 30 + ((ed.brazilRank - 1) / 56) * 185;
                  const isActive = ed.year === activeEdition.year;
                  return (
                    <g
                      key={ed.id}
                      onClick={() => {
                        setSelectedYear(ed.year);
                        setActiveTab("archive");
                      }}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 7 : 5}
                        fill={isActive ? "#D96B16" : "#0F766E"}
                        stroke="#FAF7F2"
                        strokeWidth={2}
                      />
                      <text
                        x={x}
                        y={y - 11}
                        textAnchor="middle"
                        className="fill-foreground text-[10px] font-mono font-bold"
                      >
                        #{ed.brazilRank}
                      </text>
                      <text
                        x={x}
                        y={242}
                        textAnchor="middle"
                        className="fill-muted-foreground text-[10px] font-mono"
                      >
                        {ed.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Compact Chronological Comparison Table */}
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-muted/40 border-b border-border font-mono text-[11px] text-muted-foreground">
                    <th className="py-2.5 px-3">Ano</th>
                    <th className="py-2.5 px-3">Tema Central</th>
                    <th className="py-2.5 px-3">#1 Global</th>
                    <th className="py-2.5 px-3">Brasil</th>
                    <th className="py-2.5 px-3 text-right">Fonte Oficial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {WORLD_HAPPINESS_REPORTS.map((ed) => (
                    <tr
                      key={ed.id}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      <td className="py-2.5 px-3 font-mono font-bold tabular-nums text-foreground">
                        {ed.year}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-foreground">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedYear(ed.year);
                            setActiveTab("archive");
                          }}
                          className="text-left hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
                        >
                          {ed.themeTitlePtBr}
                        </button>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs tabular-nums text-muted-foreground whitespace-nowrap">
                        {ed.rank1Country} ({ed.rank1Score.toFixed(2)})
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs tabular-nums font-semibold text-foreground whitespace-nowrap">
                        #{ed.brazilRank} ({ed.brazilScore.toFixed(2)})
                      </td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <a
                          href={ed.officialPdfPageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                        >
                          PDF {ed.year}
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════
            MODE 4: DESAFIO DETETIVE WHR (RECUPERAÇÃO ATIVA & RIGOR PAA v3.0)
            ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === "detective" && (
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div
              className="h-[3px] w-full"
              style={{ background: "linear-gradient(90deg, #D96B16, #0F766E, #7C3AED)" }}
              aria-hidden="true"
            />
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="font-mono text-xs text-[#D96B16] dark:text-[#FBBF24]">
                    Caso {challengeIdx + 1} de {WHR_DETECTIVE_CHALLENGES.length} · Base:{" "}
                    {currentChallenge.editionCode} ({currentChallenge.editionYear})
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-foreground">
                    {currentChallenge.title}
                  </h3>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-muted-foreground">
                  <span>
                    Resolvidos: {solvedChallengeIds.length}/{WHR_DETECTIVE_CHALLENGES.length}
                  </span>
                  {detectiveRewarded && (
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      +40 IFT conquistados
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2">
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {currentChallenge.scenarioPtBr}
                </p>
                <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
                  {currentChallenge.questionPtBr}
                </p>
              </div>

              <div className="space-y-2.5">
                {currentChallenge.options.map((option, idx) => {
                  const isPicked = selectedOption === idx;
                  const isCorrect = idx === currentChallenge.correctIndex;
                  const revealed = selectedOption !== null;
                  let stateClasses =
                    "border-border bg-card hover:border-foreground/30 hover:bg-muted/30 text-foreground";
                  if (revealed && isCorrect) {
                    stateClasses =
                      "border-emerald-500/60 bg-emerald-500/10 text-foreground";
                  } else if (revealed && isPicked && !isCorrect) {
                    stateClasses =
                      "border-rose-500/60 bg-rose-500/10 text-foreground";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleSelectAnswer(idx)}
                      className={`w-full text-left rounded-xl border p-4 text-sm leading-relaxed transition-colors cursor-pointer disabled:cursor-default flex items-start gap-3 ${stateClasses}`}
                    >
                      <span className="font-mono text-xs font-bold w-6 h-6 rounded-md border border-border bg-muted/50 flex items-center justify-center shrink-0 mt-0.5">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-xl border border-border bg-muted/35 p-4 space-y-3">
                  <p className="text-sm text-foreground leading-relaxed">
                    <strong>
                      {selectedOption === currentChallenge.correctIndex
                        ? "Análise correta: "
                        : "Revisão científica: "}
                    </strong>
                    {currentChallenge.explanationPtBr}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href={currentChallenge.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline inline-flex items-center gap-1"
                    >
                      Verificar na fonte oficial ({currentChallenge.editionCode})
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleResetDetective}
                        className="min-h-[38px] px-3.5 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground cursor-pointer"
                      >
                        Reiniciar casos
                      </button>
                      <button
                        type="button"
                        onClick={handleNextChallenge}
                        className="min-h-[38px] px-4 rounded-lg bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        Próximo caso
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
