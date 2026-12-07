import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Film,
  FlaskConical,
  Info,
  Layers,
  Lock,
  LockOpen,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { EducatorStudioFooterTrigger } from "@/components/estudio-educador/EducatorStudioGateModal";
import cursoHeroFlorescimentoImg from "@/assets/images/curso_hero_florescimento_cinema_1795466698934.jpg";
import cursoHeroNaturezaImg from "@/assets/images/curso_hero_natureza_bemestar_cinema_1795466698532.jpg";
import cursoHeroLiderancaImg from "@/assets/images/curso_hero_lideranca_proposito_cinema_1795466699552.jpg";
import logoInstituto from "@/curso/assets/logo-instituto.png";
import { axes } from "@/curso/data/courseData";
import { axis1Modules } from "@/curso/data/axis1Content";
import { getAxisEditorialConfig } from "@/curso/data/axisEditorialConfig";
import { getModulePetal } from "@/curso/data/axisModulePetals";
import {
  SCIENTISTS_DOSSIER,
  type PetalTone,
  type ScientistDossier,
} from "@/curso/data/scientistsDossier";
import ScientistDossierModal from "@/curso/components/ScientistDossierModal";
import { useOptionalDemoSandbox } from "@/demo/demo-sandbox-core";

const SCIENTIST_PETAL_CLASSES: Record<
  PetalTone,
  { cardClass: string; badgeText: string; infoHover: string }
> = {
  magenta: {
    cardClass: "ift-card-magenta",
    badgeText: "text-[#AE1252] dark:text-[#FF7EB3]",
    infoHover:
      "hover:bg-[#D71765] hover:text-white hover:border-[#D71765] text-[#AE1252] dark:text-[#FF7EB3]",
  },
  cyan: {
    cardClass: "ift-card-cyan",
    badgeText: "text-[#00767D] dark:text-[#5CE8F0]",
    infoHover:
      "hover:bg-[#00C2CB] hover:text-[#08151E] hover:border-[#00C2CB] text-[#00767D] dark:text-[#5CE8F0]",
  },
  sun: {
    cardClass: "ift-card-sun",
    badgeText: "text-[#8A5E00] dark:text-[#FFE07A]",
    infoHover:
      "hover:bg-[#FFBD0C] hover:text-[#08151E] hover:border-[#FFBD0C] text-[#8A5E00] dark:text-[#FFE07A]",
  },
  green: {
    cardClass: "ift-card-green",
    badgeText: "text-[#2D7315] dark:text-[#82E45F]",
    infoHover:
      "hover:bg-[#4EAD2B] hover:text-white hover:border-[#4EAD2B] text-[#2D7315] dark:text-[#82E45F]",
  },
};

const CURSO_HERO_SCENES = [
  {
    id: "florescimento",
    indexLabel: "01",
    shortLabel: "Florescimento & Ciência",
    src: cursoHeroFlorescimentoImg,
    alt: "Educadores e adultos brasileiros em diálogo inspirador durante seminário da Formação Ciência da Felicidade",
    objectPosition: "object-[68%_34%] sm:object-[64%_32%]",
  },
  {
    id: "natureza",
    indexLabel: "02",
    shortLabel: "Natureza & Bem-Estar",
    src: cursoHeroNaturezaImg,
    alt: "Profissionais brasileiros em diálogo acolhedor em terraço biofílico cercado pela natureza",
    objectPosition: "object-[72%_24%] sm:object-[68%_24%]",
  },
  {
    id: "lideranca",
    indexLabel: "03",
    shortLabel: "Liderança & Propósito",
    src: cursoHeroLiderancaImg,
    alt: "Mentores e profissionais brasileiros reunidos em estúdio contemporâneo",
    objectPosition: "object-[70%_36%] sm:object-[66%_34%]",
  },
] as const;

interface PreviewFlashcard {
  id: string;
  cycle: string;
  author: string;
  question: string;
  answer: string;
  practice: string;
}

const FLAGSHIP_FLASHCARDS: readonly PreviewFlashcard[] = [
  {
    id: "broaden",
    cycle: "Ciclo 02 · Consolidar",
    author: "Barbara Fredrickson · UNC",
    question: "Por que emoções positivas expandem nossa inteligência criativa?",
    answer:
      "Na Teoria Ampliar e Construir (Broaden-and-Build), emoções como gratidão, serenidade e admiração ampliam o campo atencional e constroem recursos cognitivos e sociais duradouros.",
    practice:
      "Micro-prática: registre hoje 3 fatos específicos que deram certo e por que aconteceram.",
  },
  {
    id: "harvard",
    cycle: "Ciclo 01 · Compreender",
    author: "Estudo de Harvard · 85+ anos",
    question: "Qual é o maior preditor científico de longevidade e bem-estar ao longo da vida?",
    answer:
      "O Estudo de Desenvolvimento Adulto de Harvard demonstrou que a qualidade dos vínculos humanos — mais do que renda ou fama — protege o cérebro e a saúde física ao envelhecer.",
    practice:
      "Micro-prática: envie uma mensagem genuína de apreço a alguém que fez diferença na sua semana.",
  },
  {
    id: "perma",
    cycle: "Ciclo 03 · Aplicar",
    author: "Martin Seligman · UPenn",
    question: "Como sair do “estar bem por acaso” para o florescimento intencional?",
    answer:
      "O modelo PERMA+V organiza o bem-estar em 6 pilares treináveis: Emoções Positivas, Engajamento, Relacionamentos, Significado, Realização e Vitalidade.",
    practice:
      "Micro-prática: escolha 1 força pessoal sua e aplique-a de uma forma nova pelos próximos 15 minutos.",
  },
];

/* ─── 1. Compact Luminous Cinema Hero ─── */
const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveSceneIdx((prev) => (prev + 1) % CURSO_HERO_SCENES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const currentScene = CURSO_HERO_SCENES[activeSceneIdx];

  return (
    <section
      aria-labelledby="curso-hero-heading"
      className="relative bg-[#08151E] text-white overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={currentScene.id}
            src={currentScene.src}
            alt={currentScene.alt}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className={`absolute inset-0 w-full h-full object-cover ${currentScene.objectPosition}`}
          />
        </AnimatePresence>

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,21,30,0.95) 0%, rgba(10,27,38,0.88) 40%, rgba(10,27,38,0.52) 62%, rgba(10,27,38,0.14) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#08151E]/90 via-[#08151E]/40 to-[#08151E]/25 lg:hidden"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center gap-3.5">
            <div className="inline-flex items-center rounded-xl bg-white/95 px-3 py-1.5 shadow-sm">
              <img
                src={logoInstituto}
                alt="Instituto Felicidade para Todos"
                className="h-7 sm:h-8 object-contain"
              />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFBD0C]">
              7 Formações em Ciência da Felicidade
            </p>
          </div>

          <h1
            id="curso-hero-heading"
            className="font-editorial text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight leading-[1.08] text-white [text-wrap:balance]"
          >
            A <span className="text-[#FFBD0C]">Ciência da Felicidade</span> ao alcance de todos.
          </h1>

          <p className="font-ui text-base sm:text-lg text-[#EEF5F7] leading-relaxed max-w-xl">
            A <strong className="text-white font-semibold">Formação 01 (Introdutória)</strong> é o
            ponto de partida recomendado para construir sua base científica — gratuitamente, com 10
            dinâmicas ativas por módulo e mentoria da{" "}
            <strong className="text-white font-semibold">Sra. AlegrIA</strong> — antes de avançar
            para as demais formações.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
            <Link
              to="/ciencia-da-felicidade/eixo-1"
              className="min-h-[48px] px-6 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#111827] text-sm sm:text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_12px_30px_rgba(255,189,12,0.3)] transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              Começar pela Formação 01 (Introdutória)
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <a
              href="#jornada-7-eixos"
              className="min-h-[48px] px-5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 text-sm sm:text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-[#FFBD0C] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              Ver as 7 Formações
            </a>
          </div>

          <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/85 font-medium">
            <span>7 Formações</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>35 Módulos</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>350 Dinâmicas Ativas</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>Formação 01 aberta gratuitamente</span>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── 2. Interactive 7-Formações Spotlight Slider + Remaining Formations Grid ─── */
const CurriculumPillarsSection = () => {
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const activeAxis = axes[spotlightIndex] ?? axes[0];
  const activeConfig = getAxisEditorialConfig(activeAxis.number);
  const ActiveIcon = activeConfig.icon;
  const activeNumberLabel = String(activeAxis.number).padStart(2, "0");
  const activeRoute = `/ciencia-da-felicidade/eixo-${activeAxis.number}`;
  const isIntro = activeAxis.number === 1;
  const remainingAxes = axes.slice(1);

  const goPrev = () => {
    setSpotlightIndex((prev) => (prev - 1 + axes.length) % axes.length);
  };

  const goNext = () => {
    setSpotlightIndex((prev) => (prev + 1) % axes.length);
  };

  return (
    <section
      id="jornada-7-eixos"
      aria-labelledby="axes-curriculum-heading"
      className="py-16 md:py-20 bg-[#FAF9F5] dark:bg-[#0F1420] border-b border-[#E6DFD0] dark:border-[#273043]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + Spotlight Slider Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
              Jornada Curricular Completa · 7 Formações · 35 Módulos · 350 Dinâmicas
            </p>
            <h2
              id="axes-curriculum-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight leading-[1.12] text-[#162033] dark:text-white [text-wrap:balance]"
            >
              As 7 Formações Científicas do Florescimento.
            </h2>
            <p className="font-ui text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Comece sempre pela <strong className="text-[#162033] dark:text-white">Formação 01 (Introdutória)</strong>{" "}
              para dominar os fundamentos da ciência do bem-estar — e use as setas no destaque para
              conhecer em detalhes todas as 7 formações.
            </p>
          </div>

          {/* Clean Carousel Controls for the Spotlight Card */}
          <div className="flex items-center gap-2.5 self-start lg:self-end shrink-0">
            <span className="font-mono text-xs font-semibold tabular-nums text-[#4A5568] dark:text-slate-300 mr-1">
              Formação {activeNumberLabel} / 0{axes.length}
            </span>
            <button
              type="button"
              onClick={goPrev}
              data-testid="spotlight-prev-formation"
              aria-label="Ver formação anterior no destaque"
              className="min-w-[42px] min-h-[42px] rounded-xl border border-[#DFD7C8] dark:border-[#2A3347] bg-[#FFFDF9] dark:bg-[#161C29] hover:bg-[#162033] hover:text-white dark:hover:bg-[#2DD4BF] dark:hover:text-[#08151E] text-[#162033] dark:text-slate-100 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              data-testid="spotlight-next-formation"
              aria-label="Ver próxima formação no destaque"
              className="min-w-[42px] min-h-[42px] rounded-xl border border-[#DFD7C8] dark:border-[#2A3347] bg-[#FFFDF9] dark:bg-[#161C29] hover:bg-[#162033] hover:text-white dark:hover:bg-[#2DD4BF] dark:hover:text-[#08151E] text-[#162033] dark:text-slate-100 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Spotlight Slider Card (Formação 01 default -> flip through 01..07) */}
        <article
          data-testid="featured-axis-1-card"
          className="relative rounded-2xl overflow-hidden bg-[#FFFDF9] dark:bg-[#161C29] border border-[#E6DFD0] dark:border-[#2A3347] shadow-[0_18px_42px_-24px_rgba(22,32,51,0.18)]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAxis.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid lg:grid-cols-12 items-stretch"
            >
              {/* Left Studio Visual */}
              <div className="lg:col-span-5 relative min-h-[250px] lg:min-h-full overflow-hidden bg-[#08151E]">
                <img
                  src={activeConfig.heroImage}
                  alt={activeConfig.heroImageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08151E]/92 via-[#08151E]/32 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFBD0C]">
                    {isIntro ? (
                      <LockOpen className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    {isIntro
                      ? "Formação 01 · Introdutória · Comece por aqui"
                      : `Formação ${activeNumberLabel} · Continuidade da Jornada`}
                  </p>
                  <p className="text-xs text-white/85 leading-relaxed">
                    {isIntro
                      ? "Recomendada como primeiro passo · Módulo 01 livre e Módulos 02–05 com conta gratuita"
                      : "Recomendada após concluir a Formação 01 Introdutória · Ementa aberta para exploração"}
                  </p>
                </div>
              </div>

              {/* Right Detailed Presentation & Instant Actions */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#64748B] dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                        <ActiveIcon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        Formação {activeNumberLabel}
                        {isIntro ? " (Introdutória)" : ""}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>5 Módulos</span>
                      <span aria-hidden="true">·</span>
                      <span>50 Dinâmicas Ativas</span>
                      <span aria-hidden="true">·</span>
                      <span>~2h30</span>
                    </div>

                    {/* Quick 1..7 Selector Dots */}
                    <div
                      className="flex items-center gap-1.5"
                      role="tablist"
                      aria-label="Selecionar formação em destaque"
                    >
                      {axes.map((ax, idx) => {
                        const selected = idx === spotlightIndex;
                        return (
                          <button
                            key={ax.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            aria-label={`Destacar Formação 0${ax.number}: ${ax.title}`}
                            onClick={() => setSpotlightIndex(idx)}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              selected
                                ? "w-6 bg-[#0F766E] dark:bg-[#2DD4BF]"
                                : "w-2 bg-[#D9D0C1] dark:bg-slate-700 hover:bg-[#94A3B8]"
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162033] dark:text-white leading-tight">
                      {activeAxis.title}
                    </h3>
                    <p className="mt-2 font-ui text-sm sm:text-[15px] text-[#4A5568] dark:text-slate-300 leading-relaxed">
                      {activeAxis.summary}
                    </p>
                  </div>

                  {/* Formation 01 shows its 5 petal-coded modules; Formations 02-07 show verified scientific highlights */}
                  {isIntro ? (
                    <div className="pt-1 space-y-2">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                        Os 5 módulos da Formação 01 (Introdutória)
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {axis1Modules.map((mod, idx) => {
                          const petal = getModulePetal(idx);
                          const shortTitle = mod.title.split(":")[0].split("—")[0].trim();
                          return (
                            <Link
                              key={mod.id}
                              to={
                                idx === 0
                                  ? `/ciencia-da-felicidade/eixo-1/aprender?modulo=0&atividade=flashcards`
                                  : `/ciencia-da-felicidade/eixo-1#modulo-${idx + 1}`
                              }
                              className="group flex items-center gap-2.5 p-2.5 rounded-xl border border-[#ECE6DA] dark:border-[#263044] bg-[#FAF9F5] dark:bg-[#121723] hover:border-[#162033]/25 dark:hover:border-white/25 transition-colors"
                            >
                              <span
                                className="h-7 w-7 rounded-lg font-mono text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0"
                                style={{
                                  backgroundColor: petal.hex,
                                  color: petal.buttonTextHex,
                                }}
                              >
                                {petal.label}
                              </span>
                              <span className="text-xs font-semibold text-[#162033] dark:text-slate-100 truncate flex-1">
                                {shortTitle}
                              </span>
                              {idx === 0 ? (
                                <span className="font-mono text-[10px] font-semibold text-[#2D7315] dark:text-[#82E45F] shrink-0">
                                  Livre
                                </span>
                              ) : (
                                <Lock
                                  className="w-3 h-3 text-[#94A3B8] shrink-0"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="pt-1 space-y-2.5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                        Destaques científicos desta formação
                      </p>
                      <div className="grid sm:grid-cols-3 gap-2.5">
                        {activeConfig.verifiedStats.slice(0, 3).map((item, statIdx) => {
                          const petal = getModulePetal(statIdx);
                          return (
                            <div
                              key={item.label}
                              className="p-3 rounded-xl border border-[#ECE6DA] dark:border-[#263044] bg-[#FAF9F5] dark:bg-[#121723] space-y-1"
                            >
                              <p
                                className="font-mono text-base font-bold tabular-nums"
                                style={{ color: petal.inkHex }}
                              >
                                <span className="dark:text-[#FFBD0C]">{item.stat}</span>
                              </p>
                              <p className="text-xs font-semibold text-[#162033] dark:text-white leading-snug line-clamp-2">
                                {item.label}
                              </p>
                              <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400 truncate">
                                {item.source}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-xs text-[#4A5568] dark:text-slate-300">
                        {activeConfig.tagline}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions Footer + Dedicated Non-Clipping Slider Bar */}
                <div className="pt-4 border-t border-[#ECE6DA] dark:border-[#252E42] space-y-3.5">
                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
                    <Link
                      to={activeRoute}
                      className="min-h-[46px] px-5 sm:px-6 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <span>Explorar Ementa da Formação {activeNumberLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </Link>

                    {isIntro ? (
                      <Link
                        to="/ciencia-da-felicidade/eixo-1/aprender?modulo=0&atividade=flashcards"
                        className="min-h-[46px] px-5 rounded-xl border border-[#D9D0C1] dark:border-slate-700 bg-white dark:bg-[#1B2233] text-[#162033] dark:text-white hover:bg-[#F5F0E6] dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                      >
                        <Sparkles
                          className="w-4 h-4 text-[#FEA917] shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>Experimentar Módulo 01 agora</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSpotlightIndex(0)}
                        className="min-h-[46px] px-4 rounded-xl border border-[#D9D0C1] dark:border-slate-700 bg-white dark:bg-[#1B2233] text-[#162033] dark:text-white hover:bg-[#F5F0E6] dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Voltar à Formação 01 (Introdutória)</span>
                      </button>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#ECE6DA]/70 dark:border-[#252E42]/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>
                        Anterior: Formação 0{((spotlightIndex - 1 + axes.length) % axes.length) + 1}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <span>
                        Próxima: Formação 0{((spotlightIndex + 1) % axes.length) + 1}
                      </span>
                      <ChevronRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            className="h-[3px] w-full"
            style={{
              background:
                "linear-gradient(90deg, #FEA917 0%, #00C2CB 25%, #D71765 50%, #4EAD2B 75%, #FFBD0C 100%)",
            }}
            aria-hidden="true"
          />
        </article>

        {/* Remaining 6 Formations (02 to 07) in Clean 3-Column Grid */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white">
              Continuidade da Jornada · Formações 02 a 07
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              Recomendamos iniciar pela Formação 01 e avançar progressivamente conforme seu objetivo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {remainingAxes.map((axis) => {
              const config = getAxisEditorialConfig(axis.number);
              const AxisIcon = config.icon;
              const formationIndex = String(axis.number).padStart(2, "0");
              const route = `/ciencia-da-felicidade/eixo-${axis.number}`;
              const isHighlighted = spotlightIndex === axis.number - 1;

              return (
                <article
                  key={axis.id}
                  className={`group flex flex-col rounded-2xl overflow-hidden bg-[#FFFDF9] dark:bg-[#161C29] border transition-colors ${
                    isHighlighted
                      ? "border-[#0F766E] dark:border-[#2DD4BF]"
                      : "border-[#E6DFD0] dark:border-[#2A3347] hover:border-[#0F766E]/45 dark:hover:border-[#2DD4BF]/45"
                  }`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#08151E]">
                    <img
                      src={config.heroImage}
                      alt={config.heroImageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#08151E]/90 via-[#08151E]/30 to-transparent"
                    />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFBD0C]">
                        <AxisIcon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        Formação {formationIndex}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-white/80">
                        5 Módulos · 50 Dinâmicas
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h4 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-snug">
                        {axis.title}
                      </h4>
                      <p className="font-ui text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed line-clamp-2">
                        {axis.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#ECE6DA] dark:border-[#252E42] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSpotlightIndex(axis.number - 1);
                          document
                            .getElementById("jornada-7-eixos")
                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                        className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        Ver no destaque
                      </button>
                      <Link
                        to={route}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
                      >
                        <span>Ver Ementa</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Compact Ecosystem Shortcuts: Artigos Interativos, Estúdio 45 TEDs, Lab PERMA+V */}
        <div className="pt-4 grid md:grid-cols-3 gap-4">
          {[
            {
              to: "/ciencia-da-felicidade/artigos",
              kicker: "Simulações Científicas Vivas",
              title: "8 Artigos Científicos Interativos",
              desc: "Experimente o Atlas Somático, Harvard 85 Anos, Contágio Social e WOOP.",
              icon: FlaskConical,
              petal: "#00C2CB",
            },
            {
              to: "/ciencia-da-felicidade/ted",
              kicker: "4 Passos · Diploma Imprimível",
              title: "Estúdio de 45 Palestras TED",
              desc: "Assista, pratique com cartões e desafio e conquiste seu Diploma do Bem-Estar.",
              icon: Film,
              petal: "#FEA917",
            },
            {
              to: "/ciencia-da-felicidade/lab",
              kicker: "Neuroplasticidade Prática",
              title: "Lab PERMA+V & Ferramentas",
              desc: "9 instrumentos científicos e 36 micro-práticas de 1 a 10 minutos.",
              icon: Sparkles,
              petal: "#D71765",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group relative rounded-2xl overflow-hidden bg-[#FFFDF9] dark:bg-[#161C29] border border-[#E6DFD0] dark:border-[#2A3347] hover:border-[#162033]/25 dark:hover:border-white/25 p-5 flex items-start gap-4 transition-all hover:-translate-y-0.5"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: item.petal }}
                />
                <span
                  className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border border-[#ECE6DA] dark:border-[#252E42] bg-[#FAF9F5] dark:bg-[#0F1420]"
                  style={{ color: item.petal }}
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                    {item.kicker}
                  </p>
                  <h4 className="font-editorial text-base font-semibold text-[#162033] dark:text-white leading-snug group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#94A3B8] group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ─── 3. Single Flagship Interactive Innovation Preview (1 Live Neuro-Learning Demo) ─── */
const FlagshipInteractivePreview = () => {
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = FLAGSHIP_FLASHCARDS[cardIdx];

  const handleNextCard = () => {
    setFlipped(false);
    setCardIdx((prev) => (prev + 1) % FLAGSHIP_FLASHCARDS.length);
  };

  return (
    <section
      aria-labelledby="flagship-preview-heading"
      className="py-16 md:py-20 bg-white dark:bg-[#121723]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Explanation */}
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
              Amostra Interativa · Método em Ação
            </p>
            <h2
              id="flagship-preview-heading"
              className="font-editorial text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold tracking-tight leading-[1.15] text-[#162033] dark:text-white [text-wrap:balance]"
            >
              Menos leitura passiva. Mais prática que fixa no cérebro.
            </h2>
            <p className="font-ui text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Em vez de vídeos longos que você esquece amanhã, cada módulo ativa 4 ciclos de
              neuroaprendizagem — <strong>Compreender, Consolidar, Aplicar e Criar</strong> — e
              reconhece sua constância com pontos <strong>FTs</strong>.
            </p>

            <ul className="space-y-2.5 pt-1 text-sm text-[#334155] dark:text-slate-200">
              {[
                "Flashcards científicos com repetição espaçada",
                "Simuladores de decisões reais e laboratório PERMA+V",
                "Mentoria contextual da Sra. AlegrIA em cada módulo",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] mt-0.5 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                to="/ciencia-da-felicidade/eixo-1/aprender?modulo=0&atividade=flashcards"
                className="min-h-[46px] px-5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-[#2DD4BF] dark:hover:bg-[#14B8A6] text-white dark:text-[#08151E] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Layers className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Abrir as 10 dinâmicas do Módulo 01</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Live Interactive Flashcard Stage */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#161C29] border border-[#E6DFD0] dark:border-[#2A3347] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#64748B] dark:text-slate-400">
                <span>
                  {card.cycle} · {card.author}
                </span>
                <span className="tabular-nums font-semibold text-[#162033] dark:text-slate-200">
                  {cardIdx + 1} / {FLAGSHIP_FLASHCARDS.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setFlipped((v) => !v)}
                data-testid="flagship-flashcard-toggle"
                className="w-full text-left rounded-2xl bg-[#FFFDF9] dark:bg-[#0F1420] border border-[#E6DFD0] dark:border-[#2A3347] hover:border-[#0F766E]/50 dark:hover:border-[#2DD4BF]/50 p-6 sm:p-7 min-h-[220px] flex flex-col justify-between gap-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                {!flipped ? (
                  <>
                    <div className="space-y-3">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A5B00] dark:text-[#FFD075]">
                        Pergunta de Recuperação Ativa
                      </p>
                      <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162033] dark:text-white leading-snug">
                        {card.question}
                      </h3>
                    </div>
                    <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
                      <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      Toque no cartão para revelar a evidência científica
                    </p>
                  </>
                ) : (
                  <>
                    <div className="space-y-3">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2D7315] dark:text-[#82E45F]">
                        Síntese Científica
                      </p>
                      <p className="font-ui text-sm sm:text-base text-[#162033] dark:text-slate-100 leading-relaxed">
                        {card.answer}
                      </p>
                      <p className="pt-3 border-t border-[#ECE6DA] dark:border-[#252E42] text-xs sm:text-sm text-[#4A5568] dark:text-slate-300">
                        {card.practice}
                      </p>
                    </div>
                    <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400 inline-flex items-center gap-1.5">
                      <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      Toque para voltar à pergunta
                    </p>
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {FLAGSHIP_FLASHCARDS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setCardIdx(idx);
                        setFlipped(false);
                      }}
                      aria-label={`Ver cartão de amostra ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === cardIdx
                          ? "w-7 bg-[#0F766E] dark:bg-[#2DD4BF]"
                          : "w-2 bg-[#D9D0C1] dark:bg-slate-700 hover:bg-[#94A3B8]"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNextCard}
                  className="min-h-[38px] px-4 rounded-xl border border-[#D9D0C1] dark:border-slate-700 bg-white dark:bg-[#1B2233] hover:bg-[#F3EFE6] dark:hover:bg-slate-800 text-xs font-semibold text-[#162033] dark:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Próximo cartão</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── 4. Compact Academic Lineage (Scientists Dossier) ─── */
const ScientistsSection = () => {
  const [selectedScientist, setSelectedScientist] = useState<ScientistDossier | null>(null);

  return (
    <section
      id="pensadores"
      aria-labelledby="scientists-lineage-heading"
      className="py-16 md:py-20 bg-[#FAF9F5] dark:bg-[#0F1420] border-t border-[#E6DFD0] dark:border-[#273043]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#2DD4BF]">
              Linhagem Acadêmica · Curadoria Baseada em Evidências
            </p>
            <h2
              id="scientists-lineage-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.14] text-[#162033] dark:text-white [text-wrap:balance]"
            >
              Cientistas que fundamentam estas formações.
            </h2>
          </div>
          <p className="font-ui text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 max-w-sm">
            Toque em <strong>Bio &amp; Artigos</strong> para abrir a referência científica de cada
            pesquisador.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SCIENTISTS_DOSSIER.map((s) => {
            const tone = SCIENTIST_PETAL_CLASSES[s.petal];
            return (
              <article
                key={s.id}
                className={`${tone.cardClass} p-5 rounded-2xl bg-[#FFFDF9] dark:bg-[#161C29] flex flex-col justify-between gap-4`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <p
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.1em] truncate ${tone.badgeText}`}
                    >
                      {s.institution}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedScientist(s)}
                      aria-label={`Ver biografia e artigos científicos de ${s.name}`}
                      className={`w-8 h-8 -mt-1 -mr-1 rounded-full border border-[#E6DFD0] dark:border-[#2A3347] bg-[#FAF9F5] dark:bg-[#0F1420] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer ${tone.infoHover}`}
                    >
                      <Info className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-snug">
                    {s.name}
                  </h3>
                  <p className="font-ui text-xs sm:text-sm mt-2 leading-relaxed text-[#4A5568] dark:text-slate-300 line-clamp-3">
                    {s.contribution}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#ECE6DA] dark:border-[#252E42] flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
                    Ref. {s.order}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedScientist(s)}
                    className={`font-ui text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${tone.badgeText} hover:underline`}
                  >
                    Bio &amp; Artigos
                    <ArrowRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ScientistDossierModal
        scientist={selectedScientist}
        onClose={() => setSelectedScientist(null)}
        onSelectScientist={(next) => setSelectedScientist(next)}
      />
    </section>
  );
};

/* ─── Footer ─── */
const Footer = () => {
  const demoSandbox = useOptionalDemoSandbox();
  return (
    <footer className="bg-[#F4EFE6] dark:bg-[#141925] border-t border-[#E6DFD0] dark:border-[#273043] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <img
            src={logoInstituto}
            alt="Instituto Felicidade para Todos"
            className="h-10 object-contain"
          />
          <div className="text-center md:text-right text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 space-y-1">
            <p>Impact HUB Brasília — SGAN 601, Lote H Edifício Íon, Asa Norte, Brasília/DF</p>
            <p className="font-mono text-xs tabular-nums">
              © {new Date().getFullYear()} Instituto Felicidade para Todos · @felicidadeparatodosbr
            </p>
            <div className="pt-2.5 flex flex-wrap items-center justify-center md:justify-end gap-2.5">
              {demoSandbox ? (
                <button
                  type="button"
                  onClick={demoSandbox.openGateModal}
                  className="min-h-[38px] px-3.5 rounded-xl bg-white dark:bg-[#1B2233] border border-[#0F766E]/35 dark:border-[#2DD4BF]/35 text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#0F766E] hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Dashboards (Demo)
                </button>
              ) : (
                <Link
                  to="/demonstracao"
                  className="min-h-[38px] px-3.5 rounded-xl bg-white dark:bg-[#1B2233] border border-[#0F766E]/35 text-[#0F766E] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Dashboards (Demo)
                </Link>
              )}
              <EducatorStudioFooterTrigger variant="button" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#jornada-7-eixos") {
      const target = document.getElementById("jornada-7-eixos");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0F1420]">
      <HeroSection />
      <CurriculumPillarsSection />
      <FlagshipInteractivePreview />
      <ScientistsSection />
      <Footer />
    </div>
  );
};

export default Index;
