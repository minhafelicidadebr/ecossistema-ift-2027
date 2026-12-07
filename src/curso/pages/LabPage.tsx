import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CalendarCheck,
  Compass,
  Film,
  FlaskConical,
  Heart,
  Network,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Trophy,
  Wind,
  type LucideIcon,
} from "lucide-react";
import labPermaHeroImg from "@/assets/images/lab_perma_hero_studio_1796437285478.jpg";
import { TOOLS, CATEGORIES, TIERS } from "@/curso/data/scientificTools";
import { getModulePetal } from "@/curso/data/axisModulePetals";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import {
  CURATED_TED_CATALOG,
  PERMA_SEVEN_DAY_PROTOCOLS,
  YOUTH_MICRO_PRACTICES,
  type PermaPillar,
} from "@/lib/knowledge";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import PermaInteractiveStudio from "@/components/youth-academy/PermaInteractiveStudio";
import { useYouthAcademy } from "@/hooks/useYouthAcademy";
import { useAuth } from "@/curso/hooks/useAuth";
import { touchCursoActivity } from "@/curso/lib/cursoStorage";
import type { PermaDimension } from "@/lib/perma-assessment";
import SevenDayProtocolStudio from "@/curso/components/lab/SevenDayProtocolStudio";
import MicroPracticesLibraryStudio from "@/curso/components/lab/MicroPracticesLibraryStudio";

const SEVEN_DAY_STORAGE_KEY = "perma_7day_progress_v1";
const MICROPRACTICES_STORAGE_KEY = "lab_micropractices_done_v1";

function readStorageRecord(key: string): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, boolean>;
    }
  } catch {
    // Ignore storage read issues in restricted contexts
  }
  return {};
}

const TOOL_ICON_MAP: Record<string, LucideIcon> = {
  breathing: Wind,
  lifewheel: Compass,
  gratitude: Heart,
  memory: Brain,
  mindmap: Network,
  emotions: Thermometer,
  challenge21: CalendarCheck,
  hypothesis: FlaskConical,
  missions: Sparkles,
};

const LabPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialLabTab = searchParams.get("aba") === "perma" ? "perma" : "ferramentas";
  const rawPillar = (searchParams.get("pillar") || "P").toUpperCase() as PermaDimension;
  const initialPermaPillar: PermaDimension = (["P", "E", "R", "M", "A", "V"] as const).includes(
    rawPillar,
  )
    ? rawPillar
    : "P";

  const [labTab, setLabTab] = useState<"ferramentas" | "perma">(initialLabTab);
  const [filter, setFilter] = useState<string>("all");
  const { state, tier } = useLabProgress();
  const { user } = useAuth();
  const activeUserId = user?.id || "guest";
  const {
    state: academyState,
    completePermaTool,
    completeTedTalk,
    recordPermaSnapshot,
  } = useYouthAcademy();

  useEffect(() => {
    const aba = searchParams.get("aba");
    if (aba === "perma") setLabTab("perma");
    else if (aba === "ferramentas") setLabTab("ferramentas");
  }, [searchParams]);

  const handleSwitchLabTab = (next: "ferramentas" | "perma") => {
    setLabTab(next);
    const params = new URLSearchParams(searchParams);
    params.set("aba", next);
    setSearchParams(params, { replace: true });
  };

  // Wave 4 · Prescritor de Protocolos de Ativação de 7 Dias (sincronizado com PermaResultsModal)
  const [selectedPillar, setSelectedPillar] = useState<PermaPillar>("V");
  const [sevenDayChecks, setSevenDayChecks] = useState<Record<string, boolean>>(() =>
    readStorageRecord(SEVEN_DAY_STORAGE_KEY),
  );

  // Wave 4 · Biblioteca das 36 Micro-Práticas (1–10 min · Jornada 40 Dias)
  const [donePractices, setDonePractices] = useState<Record<string, boolean>>(() =>
    readStorageRecord(MICROPRACTICES_STORAGE_KEY),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(SEVEN_DAY_STORAGE_KEY, JSON.stringify(sevenDayChecks));
    } catch {
      // Ignore storage write errors
    }
  }, [sevenDayChecks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MICROPRACTICES_STORAGE_KEY, JSON.stringify(donePractices));
    } catch {
      // Ignore storage write errors
    }
  }, [donePractices]);

  const activeProtocol = PERMA_SEVEN_DAY_PROTOCOLS[selectedPillar];
  const matchedTed = useMemo(
    () =>
      CURATED_TED_CATALOG.find((t) =>
        activeProtocol.recommendedTedIds.includes(t.id),
      ),
    [activeProtocol],
  );

  const toggleProtocolDay = (pillar: PermaPillar, day: number) => {
    const key = `${pillar}-${day}`;
    setSevenDayChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleMicroPractice = (id: string) => {
    setDonePractices((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tools = useMemo(
    () => (filter === "all" ? TOOLS : TOOLS.filter((t) => t.category === filter)),
    [filter],
  );

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-white">
      {/* Hollywood-Lit Biophilic Studio Hero Banner (120% Warm Prism Elevation) */}
      <header className="relative bg-[#0B1420] text-white overflow-hidden border-b border-[#E6DFD0]/15">
        <div className="absolute inset-0">
          <img
            src={labPermaHeroImg}
            alt="Estúdio luminoso biofílico do Laboratório PERMA+V em Ciência da Felicidade"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[70%_30%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, rgba(11,20,32,0.96) 0%, rgba(11,20,32,0.88) 46%, rgba(11,20,32,0.48) 74%, rgba(11,20,32,0.22) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1420] via-transparent to-[#0B1420]/30 lg:hidden"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/ciencia-da-felicidade"
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-xs font-semibold text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Voltar às 7 Formações
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/ciencia-da-felicidade/artigos"
                className="min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <FlaskConical className="w-3.5 h-3.5 text-[#00C2CB]" aria-hidden="true" />
                8 Artigos Interativos
              </Link>
              <Link
                to="/ciencia-da-felicidade/ted"
                className="min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Film className="w-3.5 h-3.5 text-[#FFBD0C]" aria-hidden="true" />
                45 Palestras TED
              </Link>
            </div>
          </div>

          <div className="mt-7 grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFBD0C]">
                Lab PERMA+V · 9 Instrumentos Científicos &amp; 36 Micro-Práticas
              </p>
              <h1 className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                Ferramentas científicas para transformar teoria em hábito real.
              </h1>
              <p className="font-ui text-base text-white/85 max-w-2xl leading-relaxed">
                Cada prática combina neurociência aplicada, psicologia positiva e progressão
                gentil em micro-sessões de 1 a 10 minutos — com reconhecimento transparente em{" "}
                <strong className="text-[#FFBD0C]">FTs</strong>.
              </p>
            </div>

            {/* Clean Tabular Tier Progression Panel */}
            <div className="lg:col-span-5 rounded-2xl border border-white/18 bg-[#0B1420]/75 backdrop-blur-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/65">
                    Nível no Laboratório
                  </p>
                  <p className="font-editorial text-2xl font-semibold text-white mt-0.5">
                    {tier.label}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/65">
                    FTs Acumulados
                  </p>
                  <p className="font-mono text-2xl font-bold tabular-nums text-[#FFBD0C] mt-0.5">
                    {state.xp}
                  </p>
                </div>
              </div>

              <div className="relative h-2 bg-white/15 rounded-full overflow-hidden mb-4">
                <motion.div
                  className="ift-prism-bar absolute inset-y-0 left-0 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(tier.progress * 100, 4)}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                {TIERS.map((t) => {
                  const reached = state.xp >= t.min;
                  return (
                    <div key={t.id} className="text-[11px]">
                      <div
                        className={`w-7 h-7 rounded-lg mx-auto mb-1.5 flex items-center justify-center font-mono text-[11px] font-bold ${
                          reached
                            ? "bg-[#FFBD0C] text-[#111827]"
                            : "bg-white/10 text-white/60"
                        }`}
                      >
                        {reached ? "✓" : t.min}
                      </div>
                      <span
                        className={`font-ui text-[11px] ${
                          reached ? "text-white font-semibold" : "text-white/55"
                        }`}
                      >
                        {t.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Signature 5-Petal Luminous Bottom Seam */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #FEA917 0%, #00C2CB 25%, #D71765 50%, #4EAD2B 75%, #FFBD0C 100%)",
          }}
        />
      </header>

      {/* Lab Hub Switcher + Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-8">
        <div
          role="tablist"
          aria-label="Áreas do Laboratório Científico"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={labTab === "ferramentas"}
            onClick={() => handleSwitchLabTab("ferramentas")}
            className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              labTab === "ferramentas"
                ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            9 Instrumentos &amp; Protocolos 7 Dias
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={labTab === "perma"}
            onClick={() => handleSwitchLabTab("perma")}
            className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              labTab === "perma"
                ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
            }`}
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            Arena PERMA+V Interativa (6 Pilares)
          </button>
        </div>

        {labTab === "perma" ? (
          <PermaInteractiveStudio
            initialPillar={initialPermaPillar}
            initialView="studio"
            completedToolIds={academyState.completedPermaToolIds}
            completedTedTalkIds={academyState.completedTedTalkIds}
            snapshots={academyState.permaSnapshots}
            onCompleteTool={(toolId, moduleId, xp) => {
              completePermaTool(toolId, moduleId, xp);
              touchCursoActivity(activeUserId, `curso_perma_${toolId}`, Math.max(15, xp));
            }}
            onCompleteTedTalk={(talkId, moduleId, xp) => {
              completeTedTalk(talkId, moduleId, xp);
              touchCursoActivity(activeUserId, `curso_ted_${talkId}`, Math.max(25, xp));
            }}
            onSavePulse={recordPermaSnapshot}
          />
        ) : (
          <div>
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 no-scrollbar"
          role="group"
          aria-label="Filtrar instrumentos científicos"
        >
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E4DDD0] dark:border-[#2A3347]">
            {CATEGORIES.map((c) => {
              const isActive = filter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFilter(c.id)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                      : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#FAF7F2] dark:hover:bg-slate-800/70"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {tools.map((tool, i) => {
              const Icon = TOOL_ICON_MAP[tool.id] ?? BookOpen;
              const petal = getModulePetal(i);
              const earned = state.byTool[tool.id]?.xp ?? 0;
              const runs = state.byTool[tool.id]?.runs ?? 0;
              const ftLabel = tool.xpLabel.replace(/IFT/gi, "FTs");

              return (
                <motion.article
                  key={tool.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ delay: i * 0.03, duration: 0.28 }}
                  className="group relative overflow-hidden rounded-2xl bg-[#FFFDF9] dark:bg-[#161C29] border border-[#E6DFD0] dark:border-[#273043] hover:border-[#162033]/25 dark:hover:border-white/25 shadow-[0_14px_34px_-24px_rgba(22,32,51,0.16)] hover:shadow-[0_22px_44px_-22px_rgba(22,32,51,0.24)] hover:-translate-y-0.5 transition-all flex flex-col"
                >
                  {/* Signature Top Petal Accent Seam (Warm Prism Motif) */}
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full"
                    style={{
                      background: `linear-gradient(90deg, ${petal.hex} 0%, ${petal.hex}AA 65%, transparent 100%)`,
                    }}
                  />

                  {/* Subtle Flowing Prism Wave Accent Inspired by Home Video Frame */}
                  <svg
                    viewBox="0 0 360 80"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 inset-x-0 w-full h-16 opacity-30 group-hover:opacity-60 transition-opacity"
                  >
                    <path
                      d="M0 58 C 95 26, 200 76, 360 36"
                      fill="none"
                      stroke={petal.hex}
                      strokeWidth="1.6"
                    />
                  </svg>

                  <Link
                    to={`/ciencia-da-felicidade/lab/${tool.slug}`}
                    className="relative z-10 flex-1 flex flex-col justify-between p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-2xl"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs"
                          style={{
                            backgroundColor: petal.hex,
                            color: petal.buttonTextHex,
                          }}
                        >
                          <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#9A5B00] dark:text-[#FFBD0C]">
                          {ftLabel}
                        </span>
                      </div>

                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400 mb-1.5">
                        {tool.categoryLabel}
                      </p>
                      <h2 className="font-editorial text-xl font-semibold leading-snug text-[#162033] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
                        {tool.name}
                      </h2>
                      <p className="font-ui text-sm text-[#4A5568] dark:text-slate-300 mt-2 leading-relaxed">
                        {tool.tagline}
                      </p>

                      {/* Clean unboxed UX signals */}
                      <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-[#64748B] dark:text-slate-400">
                        {tool.uxSignals.map((s, idx) => (
                          <span key={s} className="inline-flex items-center gap-2">
                            {idx > 0 && <span aria-hidden="true">·</span>}
                            <span>{s}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#ECE6DA] dark:border-[#252E42] space-y-3.5">
                      <div className="flex items-start gap-2 text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                        <ShieldCheck
                          className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{tool.paper}</span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-[#64748B] dark:text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Trophy className="w-3.5 h-3.5 text-[#9A5B00] dark:text-[#FFBD0C]" aria-hidden="true" />
                            {earned} FTs
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Brain className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                            {runs}×
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] group-hover:translate-x-0.5 transition-transform">
                          Praticar <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* ─── WAVE 4A · PRESCRITOR DE PROTOCOLOS DE ATIVAÇÃO DE 7 DIAS (PERMA+V) ─── */}
        <SevenDayProtocolStudio
          selectedPillar={selectedPillar}
          onSelectPillar={setSelectedPillar}
          sevenDayChecks={sevenDayChecks}
          onToggleDay={toggleProtocolDay}
          matchedTed={matchedTed}
          onAskAlegria={openGlobalAlegriaChat}
        />

        {/* ─── WAVE 4B · BIBLIOTECA INTERATIVA DAS 36 MICRO-PRÁTICAS (1–10 MIN) ─── */}
        <MicroPracticesLibraryStudio
          practices={YOUTH_MICRO_PRACTICES}
          donePractices={donePractices}
          onTogglePractice={toggleMicroPractice}
          onAskAlegria={openGlobalAlegriaChat}
        />

        {/* Bottom Executive Continuity Banner */}
        <div className="mt-12 rounded-2xl bg-[#08151E] text-white border border-white/12 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#5EEAD4]">
              Neuroplasticidade na Prática
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-white">
              Cinco minutos por dia sustentam mudanças mensuráveis no bem-estar.
            </h3>
            <p className="font-ui text-sm text-white/75">
              Acompanhe suas sessões, pontuação em FTs, Diplomas e evolução PERMA+V no painel completo.
            </p>
          </div>
          <Link
            to="/ciencia-da-felicidade/painel"
            className="min-h-[48px] px-6 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#111827] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            Ver Progresso no Painel <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default LabPage;
