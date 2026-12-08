import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import type { AudienceId } from "@/lib/warm-prism-home/knowledgeTreeEngine";

interface HeroCinemaBeat {
  id: string;
  startSec: number;
  endSec: number;
  actIndex: 0 | 1 | 2;
  kicker: string;
  headline: string;
  accentHex: string;
  audienceId?: AudienceId;
}

const HERO_VIDEO_URL = "/assets/aistudio/hero_ecossistema_21s_1080p.mp4";
const HERO_POSTER_URL = "/assets/aistudio/hero_ecossistema_poster.jpg";
const HERO_DURATION_SEC = 20.83;

const HERO_ACTS = [
  { label: "01. Ciência", startSec: 0 },
  { label: "02. Perfis", startSec: 5.9 },
  { label: "03. Ecossistema", startSec: 13.35 },
] as const;

/** Verified institutional frameworks & ISO norms promoted across the ecosystem */
const ALIGNED_STANDARDS = [
  {
    code: "BNCC",
    detail: "10 Competências Gerais",
    accentHex: "#00C2CB",
  },
  {
    code: "ODS",
    detail: "Agenda 2030 · ONU",
    accentHex: "#4EAD2B",
  },
  {
    code: "ESG",
    detail: "Governança & Impacto",
    accentHex: "#FEA917",
  },
  {
    code: "ISO 45003 · 37120",
    detail: "Saúde Psicossocial & Cidades",
    accentHex: "#D71765",
  },
] as const;

/** Synchronized ARGO 4.0 + TOD impact phrases aligned to exact frame cuts of the 21s Hero master */
const HERO_CINEMA_BEATS: readonly HeroCinemaBeat[] = [
  {
    id: "beat-science",
    startSec: 0,
    endSec: 2.95,
    actIndex: 0,
    kicker: "A ciência prova",
    headline: "Felicidade pode ser aprendida todo dia",
    accentHex: "#FFBD0C",
  },
  {
    id: "beat-40",
    startSec: 2.95,
    endSec: 5.88,
    actIndex: 0,
    kicker: "Harvard · Yale · Oxford",
    headline: "40% do bem-estar é treinável",
    accentHex: "#00C2CB",
    audienceId: "cidadao",
  },
  {
    id: "beat-escolas",
    startSec: 5.88,
    endSec: 7.85,
    actIndex: 1,
    kicker: "Escolas · BNCC + IA",
    headline: "Estúdio Educador criando aulas em minutos",
    accentHex: "#00C2CB",
    audienceId: "escolas",
  },
  {
    id: "beat-empresas",
    startSec: 7.85,
    endSec: 9.82,
    actIndex: 1,
    kicker: "Empresas · NR-1 · ISO 45003",
    headline: "+3.000 estudos revisados por Oxford",
    accentHex: "#FEA917",
    audienceId: "empresas",
  },
  {
    id: "beat-governos",
    startSec: 9.82,
    endSec: 11.65,
    actIndex: 1,
    kicker: "Governos · ISO 37120",
    headline: "Feliz Cidade Sustentável por dados",
    accentHex: "#4EAD2B",
    audienceId: "governo",
  },
  {
    id: "beat-comunidades",
    startSec: 11.65,
    endSec: 13.31,
    actIndex: 1,
    kicker: "Comunidades & ONGs",
    headline: "Redes de cuidado que unem gerações",
    accentHex: "#D71765",
    audienceId: "comunidades",
  },
  {
    id: "beat-convergencia",
    startSec: 13.31,
    endSec: 16.8,
    actIndex: 2,
    kicker: "Ecossistema 100% gratuito",
    headline: "Ciência, tecnologia e bem comum",
    accentHex: "#FFBD0C",
  },
  {
    id: "beat-cta",
    startSec: 16.8,
    endSec: 22,
    actIndex: 2,
    kicker: "Bem-vindo ao ecossistema",
    headline: "Qual é o seu perfil hoje?",
    accentHex: "#00C2CB",
  },
];

interface HeroCinemaVideoBandProps {
  onScrollToProfiles: () => void;
  onSelectAudience?: (audienceId: AudienceId) => void;
}

export default function HeroCinemaVideoBand({
  onScrollToProfiles,
  onSelectAudience,
}: HeroCinemaVideoBandProps) {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(!shouldReduceMotion);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(HERO_DURATION_SEC);
  const [videoError, setVideoError] = useState(false);

  const activeBeat = useMemo(
    () =>
      HERO_CINEMA_BEATS.find(
        (beat) => currentTime >= beat.startSec && currentTime < beat.endSec,
      ) ?? HERO_CINEMA_BEATS[0],
    [currentTime],
  );

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoError) return;
    if (shouldReduceMotion) {
      el.pause();
      setIsPlaying(false);
      return;
    }
    el.muted = true;
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [shouldReduceMotion, videoError]);

  const togglePlayback = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.muted = true;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }, []);

  const seekToAct = useCallback((startSec: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = startSec;
    setCurrentTime(startSec);
    if (el.paused) {
      el.muted = true;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, []);

  return (
    <div
      data-testid="hero-cinema-video-band"
      className="relative w-full overflow-hidden bg-[#FAF9F5] dark:bg-[#111622]"
    >
      {/* DESKTOP FULL-BLEED CINEMA STAGE — Fitted to First Desktop Viewport with Slightly Generous Height & Unobtrusive Corner Glass Dock */}
      <div className="relative w-full lg:h-[calc(100dvh-64px)] lg:min-h-[584px] lg:max-h-[728px] flex flex-col lg:flex-row lg:items-center">
        {/* Video Layer: Stacked 16:9 on Mobile (<lg), Full-Bleed Edge-to-Edge Backdrop Anchored Right on Desktop (lg+) */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[16/8.5] lg:aspect-auto lg:absolute lg:inset-0 bg-[#F5F1E8] dark:bg-[#151C2A] overflow-hidden">
          {!videoError ? (
            <video
              ref={videoRef}
              src={HERO_VIDEO_URL}
              poster={HERO_POSTER_URL}
              autoPlay={!shouldReduceMotion}
              muted
              loop
              playsInline
              preload="auto"
              onLoadedMetadata={(e) => {
                const dur = e.currentTarget.duration;
                if (Number.isFinite(dur) && dur > 0) setDuration(dur);
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoError(true)}
              data-testid="hero-cinema-video-element"
              className="w-full h-full object-cover object-right"
            />
          ) : (
            <img
              src={HERO_POSTER_URL}
              alt="Ecossistema Instituto Felicidade para Todos"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-right"
            />
          )}

          {/* Desktop Seamless Luminous Feather Veil: Protects Left Editorial Column in Clean Ivory & Reveals Right 52% Vivid Cinema */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-0 dark:hidden"
            style={{
              background:
                "linear-gradient(90deg, #FAF9F5 0%, rgba(250,249,245,0.985) 33%, rgba(250,249,245,0.93) 45%, rgba(250,249,245,0.52) 54%, rgba(250,249,245,0.04) 64%, rgba(250,249,245,0) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:dark:block absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #111622 0%, rgba(17,22,34,0.96) 34%, rgba(17,22,34,0.80) 46%, rgba(17,22,34,0.18) 58%, rgba(17,22,34,0.06) 100%)",
            }}
          />

          {/* Subtle Atmospheric Bottom-Right Corner Feather (Compact Corner Halo for Unobtrusive Optical Legibility) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                "radial-gradient(ellipse 38% 92% at 89% 100%, rgba(15,23,42,0.48) 0%, rgba(15,23,42,0.15) 58%, rgba(15,23,42,0) 100%)",
            }}
          />

          {/* Desktop Compact Bottom-Right Corner Translucent Glass Dock (Minimal Footprint so Video Faces & Action Shine Unobstructed) */}
          <div className="hidden lg:block absolute right-4 xl:right-6 bottom-4 xl:bottom-5 z-20 w-[298px] xl:w-[322px] max-w-[34%]">
            <div
              className="relative overflow-hidden rounded-xl backdrop-blur-xl backdrop-saturate-150 border border-white/25 ring-1 ring-inset ring-white/15 px-3 py-2.5 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.48)] space-y-2"
              style={{
                background:
                  "linear-gradient(135deg, rgba(15,23,42,0.48) 0%, rgba(15,23,42,0.32) 52%, rgba(15,23,42,0.50) 100%)",
              }}
            >
              {/* Delicate Top Luminous Specular Edge Tinted by Active Act */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px]"
                style={{
                  background: `linear-gradient(90deg, transparent 0%, ${activeBeat.accentHex}CC 32%, rgba(255,255,255,0.55) 70%, transparent 100%)`,
                }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBeat.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -3 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  data-testid="hero-cinema-active-beat"
                  className="space-y-0.5"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="inline-block h-[2px] w-4 shrink-0"
                      style={{ backgroundColor: activeBeat.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-semibold tracking-wide text-white/90 truncate [text-shadow:0_1px_6px_rgba(15,23,42,0.65)]">
                      {activeBeat.kicker}
                    </span>
                  </div>

                  {activeBeat.audienceId && onSelectAudience ? (
                    <button
                      type="button"
                      onClick={() => onSelectAudience(activeBeat.audienceId!)}
                      className="group/beat text-left font-editorial text-[14.5px] xl:text-[15.5px] font-semibold leading-snug text-white hover:text-[#FFBD0C] transition-colors inline-flex items-baseline gap-1 cursor-pointer [text-shadow:0_1px_10px_rgba(15,23,42,0.72)]"
                    >
                      <span>{activeBeat.headline}</span>
                      <ArrowRight
                        className="w-3 h-3 shrink-0 opacity-90 transition-transform group-hover/beat:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <p className="font-editorial text-[14.5px] xl:text-[15.5px] font-semibold leading-snug text-white [text-shadow:0_1px_10px_rgba(15,23,42,0.72)]">
                      {activeBeat.headline}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Hairline Prism Progress Bar + Interactive 3-Act Selector + Accessible Motion Toggle */}
              <div className="space-y-1.5 pt-0.5">
                <div className="w-full h-[2px] bg-white/25 overflow-hidden">
                  <div
                    className="h-full transition-[width] duration-150"
                    style={{
                      width: `${progressPct}%`,
                      background:
                        "linear-gradient(90deg, #FFBD0C 0%, #FEA917 45%, #00C2CB 100%)",
                    }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div
                    role="tablist"
                    aria-label="Atos do vídeo de apresentação"
                    className="flex items-center gap-2.5"
                  >
                    {HERO_ACTS.map((act, idx) => {
                      const isActive = activeBeat.actIndex === idx;
                      return (
                        <button
                          key={act.label}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => seekToAct(act.startSec)}
                          className={`text-[10px] font-medium transition-colors whitespace-nowrap shrink-0 py-0.5 cursor-pointer [text-shadow:0_1px_6px_rgba(15,23,42,0.7)] ${
                            isActive
                              ? "text-[#FFBD0C] font-semibold"
                              : "text-white/80 hover:text-white"
                          }`}
                        >
                          {act.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={togglePlayback}
                    aria-label={isPlaying ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"}
                    data-testid="hero-cinema-toggle-play"
                    className="min-w-[28px] min-h-[28px] rounded-md bg-white/15 hover:bg-white/25 border border-white/25 text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
                  >
                    {isPlaying ? (
                      <Pause className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Play className="w-3 h-3 translate-x-[1px]" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile (<lg) Clean Attached Cinema Caption Strip Directly Below Video (Zero Face Overlap, AAA Contrast) */}
        <div className="lg:hidden bg-[#162033] text-white px-4 py-3 space-y-2">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-[2px] w-4 shrink-0"
                  style={{ backgroundColor: activeBeat.accentHex }}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold text-slate-300 truncate">
                  {activeBeat.kicker}
                </span>
              </div>
              <p className="font-editorial text-base font-semibold leading-snug text-white">
                {activeBeat.headline}
              </p>
            </div>

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"}
              className="min-w-[40px] min-h-[40px] rounded-lg bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center shrink-0"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="w-full h-[2px] bg-white/20 overflow-hidden">
            <div
              className="h-full transition-[width] duration-150"
              style={{
                width: `${progressPct}%`,
                background: "linear-gradient(90deg, #FFBD0C 0%, #FEA917 45%, #00C2CB 100%)",
              }}
            />
          </div>

          <div className="flex items-center gap-4">
            {HERO_ACTS.map((act, idx) => {
              const isActive = activeBeat.actIndex === idx;
              return (
                <button
                  key={act.label}
                  type="button"
                  onClick={() => seekToAct(act.startSec)}
                  className={`text-[11px] font-medium whitespace-nowrap shrink-0 py-0.5 ${
                    isActive ? "text-[#FFBD0C] font-semibold" : "text-slate-300"
                  }`}
                >
                  {act.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Left-Side Editorial Manifesto Zone: Precisely Proportioned so Title, CTA & BNCC/ODS/ESG/ISO Strip Fit Completely in First Desktop View */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-7 sm:py-9 lg:py-6 xl:py-8 pointer-events-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-start-1 lg:col-span-6 lg:pr-8 xl:pr-12 flex flex-col justify-center space-y-3.5 sm:space-y-4 pointer-events-auto">
              <p className="text-xs sm:text-[13px] font-medium text-[#4A5568] dark:text-slate-300 leading-snug">
                <span>Instituto Felicidade para Todos</span>
                <span aria-hidden="true"> · </span>
                <span className="text-[#0B6E75] dark:text-[#2DD4BF] font-semibold">
                  Acesso gratuito viabilizado por investimento social
                </span>
              </p>

              <h1
                id="hero-principle-heading"
                className="font-editorial text-[clamp(1.85rem,2.9vw,2.75rem)] font-semibold tracking-tight text-[#162033] dark:text-white leading-[1.07] [text-wrap:balance]"
              >
                Felicidade é uma habilidade que pode ser aprendida e compartilhada.
              </h1>

              <p className="text-[14.5px] sm:text-[15.5px] text-[#3E4B5E] dark:text-slate-300 leading-[1.52] max-w-[33.5rem]">
                Democratizar a ciência da felicidade unindo pessoas, tecnologia e inovação com
                propósito de ativar ecossistemas humanos de bem-estar socioambiental.
              </p>

              {/* Single Focused Primary CTA */}
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={onScrollToProfiles}
                  data-testid="hero-primary-cta"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_28px_-12px_rgba(22,32,51,0.45)]"
                >
                  <span>Escolher meu perfil abaixo</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Architectural Institutional Standards Alignment Grid (BNCC · ODS · ESG · ISO 45003 · 37120) — 100% Visible Above the Fold */}
              <div
                data-testid="hero-aligned-standards"
                className="pt-3.5 space-y-2.5 border-t border-[#E4DDD0] dark:border-[#242D3F] max-w-[36rem]"
              >
                <p className="text-[11.5px] font-semibold tracking-wide text-[#4A5568] dark:text-slate-300">
                  Metodologias e soluções alinhadas com:
                </p>

                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2.5">
                  {ALIGNED_STANDARDS.map((item) => (
                    <div key={item.code} className="space-y-0.5">
                      <span
                        aria-hidden="true"
                        className="block h-[2px] w-5 mb-1"
                        style={{ backgroundColor: item.accentHex }}
                      />
                      <dt className="text-[12.5px] font-semibold tracking-tight text-[#162033] dark:text-white leading-snug whitespace-nowrap">
                        {item.code}
                      </dt>
                      <dd className="text-[10.5px] text-[#59677B] dark:text-slate-400 leading-snug">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="text-[11px] text-[#59677B] dark:text-slate-400 leading-snug">
                  Acesso gratuito à população viabilizado pelo investimento social de empresas,
                  organizações parceiras e iniciativas comprometidas com o bem-estar de Brasília.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature 5-Petal FPT Luminous Seam Separating Cinema Hero from Verified Proof Row */}
      <div
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, #D71765 0%, #FEA917 25%, #FFBD0C 50%, #4EAD2B 75%, #00C2CB 100%)",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
