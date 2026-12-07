import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  FlaskConical,
  Layers,
  Lock,
  LockOpen,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { axes } from "@/curso/data/courseData";
import type { ModuleContent } from "@/curso/data/axis1Content";
import {
  getAxisEditorialConfig,
  PEDAGOGICAL_CYCLES,
  PEDAGOGICAL_DYNAMICS,
} from "@/curso/data/axisEditorialConfig";
import { getModulePetal } from "@/curso/data/axisModulePetals";
import {
  getModuleVisual,
  SEVEN_FORMATIONS_SWITCHER,
} from "@/curso/data/axisModuleMedia";
import { useAuth } from "@/curso/hooks/useAuth";
import alegriaStudioAvatar from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import AxisCourseVideoFrame from "@/curso/components/AxisCourseVideoFrame";
import AxisKnowledgeEcosystemPanel from "@/curso/components/AxisKnowledgeEcosystemPanel";
import WorldHappinessInteractiveLab from "@/curso/components/WorldHappinessInteractiveLab";
import { EducatorStudioModuleBanner } from "@/components/estudio-educador/EducatorStudioModuleBanner";
import { buildEducatorStudioDeepLink } from "@/lib/estudio-educador/educatorPromptEngine";

interface AxisEditorialLandingProps {
  axisNumber: number;
  modules: ModuleContent[];
  totalIft: number;
  totalIftPerModule: number;
}

const COMPLETED_DYNAMICS_STORAGE_KEY = "mf_axis_completed_dynamics_v1";

function loadCompletedDynamics(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(COMPLETED_DYNAMICS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string[]>) : {};
  } catch {
    return {};
  }
}

const formatNumber = (n: number) => n.toLocaleString("pt-BR");

const AxisEditorialLanding = ({
  axisNumber,
  modules,
  totalIft,
  totalIftPerModule,
}: AxisEditorialLandingProps) => {
  const { user, profile } = useAuth();
  const isAuthenticated = Boolean(user || profile);
  const [expandedModuleIdx, setExpandedModuleIdx] = useState<number | null>(0);
  const completedByModule = useMemo(() => loadCompletedDynamics(), []);

  const config = getAxisEditorialConfig(axisNumber);
  const axisMeta = axes[axisNumber - 1] || axes[0];
  const AxisIcon = config.icon;

  const baseLearnPath = `/ciencia-da-felicidade/eixo-${axisNumber}/aprender`;
  const prevAxis = axisNumber > 1 ? axes[axisNumber - 2] : null;
  const nextAxis = axisNumber < 7 ? axes[axisNumber] : null;
  const pillarIndex = String(axisNumber).padStart(2, "0");

  const toggleModuleDynamics = (index: number) => {
    setExpandedModuleIdx((curr) => (curr === index ? null : index));
  };

  const getModuleActionRoute = (idx: number, dynamicId = "flashcards") => {
    const target = `${baseLearnPath}?modulo=${idx}&atividade=${dynamicId}`;
    if (idx === 0 || isAuthenticated) return target;
    return `/auth?redirect=${encodeURIComponent(target)}`;
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0F1420] text-[#162033] dark:text-slate-100 font-ui">
      {/* ─── 1. 7-FORMATIONS TOP ORIENTATION RAIL + WARM PRISM VIDEO HERO ─── */}
      <header className="border-b border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#0F1420]">
        {/* 7-Formations Orientation & Instant Switcher Strip (Solves 5 Modules vs 7 Formations clarity) */}
        <div className="border-b border-[#EAE3D5] dark:border-[#212A3C] bg-[#FFFDF9]/90 dark:bg-[#121826]/95">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Link
                  to="/ciencia-da-felicidade#jornada-7-eixos"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>Todas as 7 Formações</span>
                </Link>
                <span aria-hidden="true" className="hidden sm:inline text-[#CBD5E1] dark:text-slate-600">
                  ·
                </span>
                <p className="text-xs text-[#4A5568] dark:text-slate-300">
                  Você está na{" "}
                  <strong className="font-semibold text-[#162033] dark:text-white">
                    Formação {pillarIndex} de 07
                  </strong>{" "}
                  — escolha outra formação abaixo para explorar sua ementa:
                </p>
              </div>
              <span className="hidden md:inline font-mono text-[11px] tabular-nums text-[#64748B] dark:text-slate-400">
                7 Formações · 35 Módulos · 350 Dinâmicas
              </span>
            </div>

            <nav
              aria-label="Selecionar entre as 7 Formações em Ciência da Felicidade"
              className="flex xl:grid xl:grid-cols-7 gap-2 overflow-x-auto pb-1 xl:pb-0 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {SEVEN_FORMATIONS_SWITCHER.map((item) => {
                const isActive = item.number === axisNumber;
                const itemNum = String(item.number).padStart(2, "0");
                return (
                  <Link
                    key={item.number}
                    to={`/ciencia-da-felicidade/eixo-${item.number}`}
                    aria-current={isActive ? "page" : undefined}
                    data-testid={`top-formation-switch-${item.number}`}
                    className={`group relative snap-start shrink-0 min-w-[148px] xl:min-w-0 min-h-[52px] rounded-xl border px-3 py-2 flex flex-col justify-between transition-all overflow-hidden ${
                      isActive
                        ? "bg-white dark:bg-[#1A2336] border-[#162033]/20 dark:border-white/25 shadow-[0_8px_20px_-12px_rgba(22,32,51,0.22)]"
                        : "bg-[#FAF9F5] dark:bg-[#131A29] border-[#E6DFD0] dark:border-[#242E42] hover:bg-white dark:hover:bg-[#182032] hover:border-[#CFC6B4]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 transition-opacity ${
                        isActive ? "h-[3px] opacity-100" : "h-[2px] opacity-40 group-hover:opacity-90"
                      }`}
                      style={{ backgroundColor: item.petalHex }}
                    />
                    <div className="flex items-center justify-between gap-1.5 font-mono text-[10px] font-bold tabular-nums">
                      <span
                        style={{ color: isActive ? item.inkHex : undefined }}
                        className={
                          isActive
                            ? "dark:text-[#FFBD0C]"
                            : "text-[#64748B] dark:text-slate-400"
                        }
                      >
                        F{itemNum}
                      </span>
                      {item.isIntro && (
                        <span className="text-[9px] uppercase tracking-wider font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                          Intro
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[11px] leading-tight truncate mt-0.5 ${
                        isActive
                          ? "font-bold text-[#162033] dark:text-white"
                          : "font-medium text-[#4A5568] dark:text-slate-300 group-hover:text-[#162033] dark:group-hover:text-white"
                      }`}
                    >
                      {item.shortTitle}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Editorial Value Proposition + 5 Color-Coded Modules */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                  <span className="inline-flex items-center gap-1.5">
                    <AxisIcon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    Formação {pillarIndex} de 07
                    {axisNumber === 1 ? " · Introdutória" : ""}
                  </span>
                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-slate-600">
                    ·
                  </span>
                  <span>{modules.length} Módulos</span>
                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-slate-600">
                    ·
                  </span>
                  <span>{PEDAGOGICAL_DYNAMICS.length * modules.length} Dinâmicas</span>
                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-slate-600">
                    ·
                  </span>
                  <span className="tabular-nums">{formatNumber(totalIft)} FTs</span>
                </div>

                <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] tracking-tight text-[#162033] dark:text-white [text-wrap:balance]">
                  {config.headlinePrimary}{" "}
                  <span className="text-[#0F766E] dark:text-[#2DD4BF]">
                    {config.headlineAccent}
                  </span>
                </h1>

                <p className="text-sm sm:text-base leading-relaxed text-[#4A5568] dark:text-slate-300 max-w-xl">
                  {config.tagline}
                </p>
              </div>

              {/* 5 Color-Coded Module Quick-Launch Rail (Official FPT Petals) */}
              <div className="pt-1 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#162033] dark:text-white">
                    Os 5 módulos desta formação (Formação {pillarIndex} de 07)
                  </span>
                  <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                    {isAuthenticated
                      ? "Todos os 5 módulos liberados"
                      : "Módulo 01 livre · 02–05 com conta gratuita"}
                  </span>
                </div>

                <div className="grid sm:grid-cols-1 gap-2">
                  {modules.map((mod, idx) => {
                    const petal = getModulePetal(idx);
                    const isUnlocked = idx === 0 || isAuthenticated;
                    const doneCount = completedByModule[mod.id]?.length || 0;
                    const shortTitle = mod.title.split(":")[0].split("—")[0].trim();

                    return (
                      <Link
                        key={mod.id}
                        to={getModuleActionRoute(idx)}
                        data-testid={`hero-module-cta-${idx + 1}`}
                        className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-xl border bg-[#FFFDF9] dark:bg-[#151C2A] transition-all hover:shadow-sm ${
                          idx === 0
                            ? "border-[#FEA917]/60 dark:border-[#FEA917]/50"
                            : "border-[#E6DFD0] dark:border-[#273043] hover:border-[#162033]/25 dark:hover:border-white/25"
                        }`}
                      >
                        <span
                          className="h-8 w-8 rounded-lg font-mono text-xs font-bold tabular-nums flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: petal.hex,
                            color: petal.buttonTextHex,
                          }}
                        >
                          {petal.label}
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-semibold text-[#162033] dark:text-white truncate">
                            {shortTitle}
                          </p>
                          <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">
                            {mod.scientist} · {doneCount}/10 dinâmicas
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {isUnlocked ? (
                            <span
                              className={`text-[11px] font-semibold inline-flex items-center gap-1 ${petal.inkClass}`}
                            >
                              {idx === 0 ? "Começar" : "Abrir"}
                              <ArrowRight
                                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </span>
                          ) : (
                            <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 inline-flex items-center gap-1">
                              <Lock className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                              <span className="hidden sm:inline">Grátis c/ conta</span>
                            </span>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Luminous Warm Prism Professor Presentation Video Frame */}
            <div className="lg:col-span-6 lg:pt-4">
              <AxisCourseVideoFrame
                axisNumber={axisNumber}
                axisTitle={axisMeta.title}
                startCtaTo={`${baseLearnPath}?modulo=0&atividade=flashcards`}
                startCtaLabel="Começar Módulo 01 agora"
              />
            </div>
          </div>
        </div>
      </header>

      {/* ─── 2. 5 MODULES WITH REDESIGNED CARDS & 10 ACTIVE DYNAMICS (NO DUPLICATE QUIZ BUTTON) ─── */}
      <section id="modulos-eixo" aria-labelledby="modules-heading" className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                Ementa Completa · 4 Ciclos de Neuroaprendizagem
              </p>
              <h2
                id="modules-heading"
                className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#162033] dark:text-white"
              >
                {modules.length} Módulos de Aprendizagem Ativa
              </h2>
              <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                Cada módulo reúne aula editorial fundamentada e{" "}
                <strong className="text-[#162033] dark:text-white font-semibold">
                  10 dinâmicas pedagógicas
                </strong>{" "}
                (Compreender, Consolidar, Aplicar e Criar) que reconhecem sua prática com{" "}
                <span className="font-mono tabular-nums font-semibold text-[#162033] dark:text-white">
                  +{formatNumber(totalIftPerModule)} FTs
                </span>
                .
              </p>
            </div>

            <div className="font-mono text-xs tabular-nums text-[#4A5568] dark:text-slate-300 border border-[#E6DFD0] dark:border-[#273043] rounded-xl px-4 py-2.5 bg-[#FFFDF9] dark:bg-[#151C2A] self-start md:self-auto">
              Total da Formação:{" "}
              <strong className="text-[#162033] dark:text-white">
                {formatNumber(totalIft)} FTs
              </strong>{" "}
              · ~2h30
            </div>
          </div>

          <div className="space-y-6">
            {modules.map((mod, idx) => {
              const petal = getModulePetal(idx);
              const nextPetal = getModulePetal((idx + 1) % 5);
              const visual = getModuleVisual(axisNumber, idx);
              const isImageRight = idx % 2 === 1;
              const isExpanded = expandedModuleIdx === idx;
              const isUnlocked = idx === 0 || isAuthenticated;
              const doneCount = completedByModule[mod.id]?.length || 0;
              const previewText = mod.content
                .split("\n\n")[0]
                .replace(/\*\*/g, "")
                .replace(/\*/g, "");

              return (
                <article
                  key={mod.id}
                  id={`modulo-${idx + 1}`}
                  data-testid={`axis-module-card-${idx + 1}`}
                  className="group relative rounded-[22px] bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#273043] shadow-[0_14px_34px_-24px_rgba(22,32,51,0.22)] hover:shadow-[0_24px_48px_-24px_rgba(22,32,51,0.28)] hover:border-[#CFC5B2] dark:hover:border-white/20 transition-all duration-300 overflow-hidden"
                >
                  {/* Signature FPT Flowing Prism Top Hairline */}
                  <div
                    className="h-[3px] w-full"
                    style={{
                      background: isImageRight
                        ? `linear-gradient(90deg, ${nextPetal.hex}66 0%, ${petal.hex} 58%, ${petal.hex} 100%)`
                        : `linear-gradient(90deg, ${petal.hex} 0%, ${petal.hex} 42%, ${nextPetal.hex}66 100%)`,
                    }}
                    aria-hidden="true"
                  />

                  {/* Alternating Zig-Zag Editorial Split: 1/3 Hollywood Photography <-> 2/3 Rich Content */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* 1/3 Cinematic Studio Photograph (Left on 01/03/05, Right on 02/04) */}
                    <div
                      className={`lg:col-span-4 relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden bg-[#0B1520] ${
                        isImageRight ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <img
                        src={visual.src}
                        alt={visual.alt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${visual.objectPosition} transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]`}
                      />

                      {/* Crisp Editorial Bottom Scrim (Protects caption without dimming bright faces) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08151E]/85 via-[#08151E]/18 to-transparent"
                      />

                      {/* Subtle FPT Petal Luminous Seam between 1/3 Photo & 2/3 Content */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none hidden lg:block absolute inset-y-0 w-[3px] ${
                          isImageRight ? "left-0" : "right-0"
                        }`}
                        style={{
                          background: `linear-gradient(180deg, ${petal.hex} 0%, ${petal.hex}CC 65%, ${nextPetal.hex}99 100%)`,
                        }}
                      />

                      {/* Floating Geometric Petal Number & Scientist Signature on Photo */}
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span
                          className="h-9 w-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold tabular-nums shadow-md"
                          style={{
                            backgroundColor: petal.hex,
                            color: petal.buttonTextHex,
                          }}
                        >
                          {petal.label}
                        </span>
                      </div>

                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                        <div className="min-w-0">
                          <p
                            className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                            style={{ color: petal.hex === "#D71765" ? "#FF9EC4" : "#FFBD0C" }}
                          >
                            Módulo {petal.label} · Formação {pillarIndex}
                          </p>
                          <p className="text-xs font-semibold text-white/95 truncate">
                            {mod.scientist}
                          </p>
                        </div>
                        <span className="font-mono text-[10px] tabular-nums text-white/85 shrink-0">
                          ~30 min
                        </span>
                      </div>
                    </div>

                    {/* 2/3 Structured Editorial Content */}
                    <div
                      className={`lg:col-span-8 relative p-6 sm:p-7 flex flex-col justify-between gap-5 ${
                        isImageRight ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      {/* Subtle Warm Prism Corner Ambient Glow on Hover */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -top-16 ${
                          isImageRight ? "-left-16" : "-right-16"
                        } h-44 w-44 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                        style={{
                          background: `radial-gradient(circle, ${petal.hex}18 0%, transparent 70%)`,
                        }}
                      />

                      <div className="relative space-y-3">
                        {/* Clean Unboxed Metadata Line */}
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                          <span className={`font-semibold ${petal.inkClass}`}>
                            Módulo {petal.label}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Layers className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                            10 Dinâmicas Ativas
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums font-semibold text-[#162033] dark:text-slate-200">
                            +{formatNumber(totalIftPerModule)} FTs
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                            ~30 min
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            {isUnlocked ? (
                              <>
                                <LockOpen
                                  className="h-3 w-3 text-[#2D7315] dark:text-[#82E45F]"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                                <span className="text-[#2D7315] dark:text-[#82E45F] font-semibold">
                                  {idx === 0 ? "Acesso aberto" : "Desbloqueado"}
                                </span>
                              </>
                            ) : (
                              <>
                                <Lock className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                                <span>Desbloqueie com conta gratuita</span>
                              </>
                            )}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white leading-snug">
                            {mod.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[#4A5568] dark:text-slate-300">
                            {mod.subtitle}
                          </p>
                        </div>

                        <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed max-w-[66ch]">
                          {previewText}
                        </p>

                        {/* Scientific Reference Line */}
                        <div className="flex items-start gap-2.5 text-xs text-[#4A5568] dark:text-slate-300 bg-[#FAF9F5] dark:bg-[#0F1420] border border-[#ECE6DA] dark:border-[#242D3F] rounded-xl px-3.5 py-2.5">
                          <FlaskConical
                            className="h-4 w-4 shrink-0 mt-0.5 text-[#0F766E] dark:text-[#2DD4BF]"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">
                            <strong className="text-[#162033] dark:text-white font-semibold">
                              {mod.scientist}
                            </strong>
                            {" — "}
                            <span className="font-mono text-[11px]">{mod.reference}</span>
                          </span>
                        </div>
                      </div>

                      {/* Clean Single Primary Action + Expand 10 Dynamics */}
                      <div className="relative pt-4 border-t border-[#ECE6DA] dark:border-[#252E42] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {isUnlocked ? (
                            <Link
                              to={getModuleActionRoute(idx, "flashcards")}
                              className="min-h-[42px] px-5 rounded-xl font-ui text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-95 whitespace-nowrap shadow-xs"
                              style={{
                                backgroundColor: petal.hex,
                                color: petal.buttonTextHex,
                              }}
                            >
                              <BookOpen className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                              <span>
                                {idx === 0
                                  ? "Começar Experiência do Módulo 01"
                                  : `Estudar Módulo ${petal.label}`}
                              </span>
                              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            </Link>
                          ) : (
                            <Link
                              to={getModuleActionRoute(idx, "flashcards")}
                              className="min-h-[42px] px-5 rounded-xl bg-[#162033] hover:bg-[#24344F] dark:bg-white dark:hover:bg-slate-200 text-white dark:text-[#111827] font-ui text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                            >
                              <Lock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                              <span>Cadastre-se gratuitamente para desbloquear</span>
                              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            </Link>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleModuleDynamics(idx)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl text-xs font-semibold text-[#162033] dark:text-slate-100 bg-[#FAF9F5] dark:bg-[#0F1420] hover:bg-[#F2EDE3] dark:hover:bg-slate-800 border border-[#E6DFD0] dark:border-[#2A3347] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Sparkles
                              className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>
                              {isExpanded
                                ? "Ocultar as 10 dinâmicas"
                                : "Ver as 10 dinâmicas do módulo"}
                            </span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </button>

                          <Link
                            to={buildEducatorStudioDeepLink(`felicidade:${mod.id}`)}
                            title="Abrir o Estúdio Educador com IA já preparado para este módulo"
                            className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] bg-[#0F766E]/8 dark:bg-[#2DD4BF]/10 hover:bg-[#0F766E]/15 dark:hover:bg-[#2DD4BF]/20 border border-[#0F766E]/20 dark:border-[#2DD4BF]/25 transition-colors whitespace-nowrap"
                          >
                            <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            <span>Criar aula com IA</span>
                          </Link>
                        </div>

                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums shrink-0">
                          <span>Progresso:</span>
                          <strong className="text-[#162033] dark:text-white">
                            {doneCount}/10 dinâmicas
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expandable 10 Active Learning Dynamics Matrix (Organized by 4 Cognitive Cycles) */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-t border-[#ECE6DA] dark:border-[#242D3F] bg-[#FAF9F5] dark:bg-[#111724]"
                      >
                        <div className="p-5 sm:p-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {PEDAGOGICAL_CYCLES.map((cycle) => {
                              const items = PEDAGOGICAL_DYNAMICS.filter(
                                (d) => d.cycle === cycle.id,
                              );
                              return (
                                <div key={cycle.id} className="space-y-2.5">
                                  <div className="flex items-baseline justify-between border-b border-[#E6DFD0] dark:border-[#252E42] pb-1.5">
                                    <p className="text-xs font-semibold text-[#162033] dark:text-white">
                                      <span className="font-mono text-[#64748B] dark:text-slate-400 mr-1.5">
                                        {cycle.index}
                                      </span>
                                      {cycle.title}
                                    </p>
                                    <span className="font-mono text-[10px] text-[#64748B] dark:text-slate-400 tabular-nums">
                                      {items.length} práticas
                                    </span>
                                  </div>
                                  <div className="space-y-1.5">
                                    {items.map((dyn) => {
                                      const DynIcon = dyn.icon;
                                      return (
                                        <Link
                                          key={dyn.id}
                                          to={getModuleActionRoute(idx, dyn.id)}
                                          className="group flex items-start gap-2.5 p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-[#161C29] border border-[#E6DFD0] dark:border-[#273043] hover:border-[#0F766E]/50 dark:hover:border-[#2DD4BF]/50 transition-colors"
                                        >
                                          <DynIcon
                                            className="h-4 w-4 shrink-0 mt-0.5 text-[#64748B] dark:text-slate-400 group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors"
                                            strokeWidth={1.75}
                                            aria-hidden="true"
                                          />
                                          <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between gap-2">
                                              <span className="text-xs font-semibold text-[#162033] dark:text-white truncate">
                                                {dyn.name}
                                              </span>
                                              <span className="font-mono text-[10px] font-semibold tabular-nums text-[#64748B] dark:text-slate-400 shrink-0">
                                                +{dyn.points} FTs
                                              </span>
                                            </div>
                                            <p className="text-[11px] text-[#4A5568] dark:text-slate-400 leading-snug mt-0.5 line-clamp-2">
                                              {dyn.description}
                                            </p>
                                          </div>
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 3. PEER-REVIEWED SCIENTIFIC EVIDENCE STRIP (ZERO TECHNICAL JARGON) ─── */}
      <section
        aria-labelledby="evidence-heading"
        className="border-y border-[#E6DFD0] dark:border-[#273043] bg-white dark:bg-[#121723]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-2xl mb-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] mb-2 text-[#0F766E] dark:text-[#2DD4BF]">
              Evidências Científicas · Revisadas por Pares
            </p>
            <h2
              id="evidence-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#162033] dark:text-white"
            >
              {config.evidenceSectionTitle}
            </h2>
            <p className="mt-2 text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
              {config.evidenceSectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {config.verifiedStats.map((item) => (
              <article
                key={item.label}
                className="rounded-xl bg-[#FAF9F5] dark:bg-[#161C29] border border-[#E6DFD0] dark:border-[#273043] p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-2xl font-bold tabular-nums tracking-tight text-[#0F766E] dark:text-[#2DD4BF]">
                    {item.stat}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold text-[#162033] dark:text-white leading-snug">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {item.context}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#E6DFD0] dark:border-[#252E42] font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                  {item.source}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. EXCLUSIVE WHR INTERACTIVE OBSERVATORY (AXIS 7) ─── */}
      {axisNumber === 7 && <WorldHappinessInteractiveLab />}

      {/* ─── 5. CURATED SCIENTIFIC ARCHIVE FOR THIS AXIS ─── */}
      <AxisKnowledgeEcosystemPanel
        axisNumber={axisNumber}
        accentHex={config.accentHex}
        accentLightHex={config.accentLightHex}
      />

      {/* ─── 5B. ESTÚDIO EDUCADOR COM IA · CONTEXTUAL BANNER + EXPLANATORY MODAL ─── */}
      <section aria-label="Estúdio Educador com IA para professores" className="pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EducatorStudioModuleBanner
            variant="editorial"
            moduleKey={`felicidade:${modules[0]?.id ?? `m${axisNumber}-1`}`}
            moduleLabel={`Formação ${pillarIndex} · ${axisMeta.shortTitle}`}
            moduleTitle={modules[0]?.title ?? axisMeta.title}
            programLabel={`Formação ${pillarIndex} · Ciência da Felicidade`}
            headline={`Professor(a), quer criar sua própria aula sobre a Formação ${pillarIndex}?`}
            description="Abra o Estúdio Educador com IA já estruturado com os 5 módulos desta formação para criar apresentações de 15 slides, Podcast-Aula em 2 vozes, infográficos e roteiros prontos."
          />
        </div>
      </section>

      {/* ─── 6. EXECUTIVE MENTORIA CTA + PREV/NEXT AXIS NAVIGATION ─── */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0F172A] dark:bg-[#161C29] border border-slate-800 dark:border-[#2A3347] p-7 sm:p-10 overflow-hidden relative">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px]"
              style={{
                background:
                  "linear-gradient(90deg, #FEA917 0%, #00C2CB 25%, #D71765 50%, #4EAD2B 75%, #FFBD0C 100%)",
              }}
            />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 max-w-2xl">
                <div className="h-16 w-16 rounded-2xl overflow-hidden border border-white/20 shrink-0 bg-slate-800">
                  <img
                    src={alegriaStudioAvatar}
                    alt="Sra. AlegrIA — Mentora do Instituto Felicidade para Todos"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] mb-1 text-[#FFBD0C]">
                    Mentoria Sra. AlegrIA · Formação {pillarIndex}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-tight">
                    {config.finalCtaTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                    {config.finalCtaDescription}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  to={`${baseLearnPath}?modulo=0&atividade=flashcards`}
                  className="min-h-[46px] px-6 rounded-xl font-ui text-sm font-bold bg-[#FFBD0C] hover:bg-[#FEA917] text-[#111827] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Começar Módulo 01</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    openGlobalAlegriaChat({
                      prompt: `Resuma a Formação ${pillarIndex} de forma prática e sugira por qual das 10 dinâmicas começar.`,
                      tab: "pagina",
                    })
                  }
                  className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  Perguntar à Sra. AlegrIA
                </button>
              </div>
            </div>
          </div>

          {/* Prev / Next Axis Navigation */}
          <nav
            aria-label="Navegação entre pilares"
            className="mt-8 pt-6 border-t border-[#E6DFD0] dark:border-[#273043] flex flex-wrap items-center justify-between gap-4 text-sm"
          >
            {prevAxis ? (
              <Link
                to={`/ciencia-da-felicidade/eixo-${prevAxis.number}`}
                className="inline-flex items-center gap-2 text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  <span className="font-mono text-xs mr-1.5">Formação 0{prevAxis.number}</span>
                  <strong className="font-medium text-[#162033] dark:text-white">
                    {prevAxis.title}
                  </strong>
                </span>
              </Link>
            ) : (
              <Link
                to="/ciencia-da-felicidade#jornada-7-eixos"
                className="inline-flex items-center gap-2 text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Ver todas as 7 Formações</span>
              </Link>
            )}

            {nextAxis ? (
              <Link
                to={`/ciencia-da-felicidade/eixo-${nextAxis.number}`}
                className="inline-flex items-center gap-2 text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white transition-colors ml-auto"
              >
                <span className="text-right">
                  <span className="font-mono text-xs mr-1.5">Formação 0{nextAxis.number}</span>
                  <strong className="font-medium text-[#162033] dark:text-white">
                    {nextAxis.title}
                  </strong>
                </span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            ) : (
              <Link
                to="/ciencia-da-felicidade/lab"
                className="inline-flex items-center gap-2 font-medium text-[#162033] dark:text-white hover:text-[#0F766E] transition-colors ml-auto"
              >
                <span>Abrir Laboratório Prático</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            )}
          </nav>
        </div>
      </section>
    </div>
  );
};

export default AxisEditorialLanding;
