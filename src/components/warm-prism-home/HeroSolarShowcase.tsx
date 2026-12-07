import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import heroInstitutoImg from "@/assets/images/hero_instituto_manifesto_solar_1796570471180.jpg";
import heroCidadaoImg from "@/assets/images/hero_slide_cidadao_ciencia_1796215245792.jpg";
import heroEscolasImg from "@/assets/images/hero_slide_escolas_studio_1796215248265.jpg";
import heroEmpresasImg from "@/assets/images/hero_slide_empresas_nr1_1796215248547.jpg";
import heroGovernoImg from "@/assets/images/hero_slide_governo_cidades_1796215250721.jpg";
import heroComunidadesImg from "@/assets/images/hero_slide_comunidades_lacos_1796215253090.jpg";
import heroOscsImg from "@/assets/images/hero_slide_oscs_alegria_1796215251979.jpg";
import {
  HERO_SOLAR_SLIDES,
  type HeroCinemaSlideId,
} from "@/lib/warm-prism-home/heroShowcaseData";
import type { AudienceId } from "@/lib/warm-prism-home/knowledgeTreeEngine";
import {
  fetchStudioWavOrFallback,
  speakLivelyPtBr,
  stopLivelyPtBrSpeech,
} from "@/lib/audio/ptBrVoiceEngine";

const SLIDE_IMAGES: Record<HeroCinemaSlideId, string> = {
  instituto: heroInstitutoImg,
  cidadao: heroCidadaoImg,
  escolas: heroEscolasImg,
  empresas: heroEmpresasImg,
  governo: heroGovernoImg,
  comunidades: heroComunidadesImg,
  oscs: heroOscsImg,
};

const EQUALIZER_BARS = [
  { color: "#00C2CB", h1: 4, h2: 14, dur: 0.44 },
  { color: "#4EAD2B", h1: 6, h2: 16, dur: 0.36 },
  { color: "#FFBD0C", h1: 5, h2: 15, dur: 0.5 },
  { color: "#FEA917", h1: 6, h2: 13, dur: 0.41 },
  { color: "#D71765", h1: 4, h2: 16, dur: 0.47 },
] as const;

function formatSecondsMmSs(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

interface HeroSolarShowcaseProps {
  onSelectAudience: (audienceId: AudienceId) => void;
}

export default function HeroSolarShowcase({ onSelectAudience }: HeroSolarShowcaseProps) {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [hasClickedCinemaPlay, setHasClickedCinemaPlay] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioSpeaking, setAudioSpeaking] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [progressCycle, setProgressCycle] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlCacheRef = useRef<Map<string, string>>(new Map());
  const playbackGenRef = useRef(0);

  const activeSlide = HERO_SOLAR_SLIDES[activeIndex] ?? HERO_SOLAR_SLIDES[0];
  const activeImageSrc = SLIDE_IMAGES[activeSlide.id];
  const imageFailed = Boolean(failedImages[activeSlide.id]);
  const effectivelyPlaying = isPlaying && !isPausedByHover && !shouldReduceMotion;

  const totalSec = Math.round(
    HERO_SOLAR_SLIDES.reduce((sum, s) => sum + s.durationMs, 0) / 1000,
  );
  const elapsedBeforeCurrentSec = Math.round(
    HERO_SOLAR_SLIDES.slice(0, activeIndex).reduce((sum, s) => sum + s.durationMs, 0) / 1000,
  );

  const stopAllNarration = useCallback(() => {
    playbackGenRef.current += 1;
    stopLivelyPtBrSpeech();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setAudioLoading(false);
    setAudioSpeaking(false);
  }, []);

  const goToSlide = useCallback((nextIndex: number) => {
    const wrapped = (nextIndex + HERO_SOLAR_SLIDES.length) % HERO_SOLAR_SLIDES.length;
    setActiveIndex(wrapped);
    setProgressCycle((c) => c + 1);
  }, []);

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  // Clique no botão cinematográfico central: inicia filme com voz estúdio humanizada PT-BR
  const handleStartCinemaWithVoice = useCallback(() => {
    setHasClickedCinemaPlay(true);
    setIsPlaying(true);
    setVoiceEnabled(true);
    setProgressCycle((c) => c + 1);
  }, []);

  // Cleanup de Object URLs ao desmontar
  useEffect(() => {
    const cache = audioUrlCacheRef.current;
    return () => {
      stopLivelyPtBrSpeech();
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, []);

  // Reprodução da voz humanizada de estúdio (Gemini TTS Kore/Aoede/Leda/Zephyr) com pré-carregamento do próximo capítulo
  useEffect(() => {
    stopAllNarration();
    if (!voiceEnabled || !isPlaying) return;

    const currentGen = playbackGenRef.current;
    const slide = HERO_SOLAR_SLIDES[activeIndex] ?? HERO_SOLAR_SLIDES[0];

    const run = async () => {
      setAudioLoading(true);
      let url = audioUrlCacheRef.current.get(slide.id) ?? null;
      if (!url) {
        url = await fetchStudioWavOrFallback(
          `/api/wellbeing-reel/home-slide-audio/${encodeURIComponent(slide.id)}`,
        );
        if (url) {
          audioUrlCacheRef.current.set(slide.id, url);
        }
      }

      if (playbackGenRef.current !== currentGen) return;
      setAudioLoading(false);

      // Pré-carrega o áudio do próximo capítulo em segundo plano para transição sem pausa
      const nextSlide = HERO_SOLAR_SLIDES[(activeIndex + 1) % HERO_SOLAR_SLIDES.length];
      if (nextSlide && !audioUrlCacheRef.current.has(nextSlide.id)) {
        void fetchStudioWavOrFallback(
          `/api/wellbeing-reel/home-slide-audio/${encodeURIComponent(nextSlide.id)}`,
        ).then((nextUrl) => {
          if (nextUrl) audioUrlCacheRef.current.set(nextSlide.id, nextUrl);
        });
      }

      if (url && audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.currentTime = 0;
        try {
          await audioRef.current.play();
          if (playbackGenRef.current === currentGen) {
            setAudioSpeaking(true);
          }
          return;
        } catch {
          // Segue para voz natural PT-BR sem ruído no console
        }
      }

      // Fallback limpo e humanizado caso a cota TTS esteja em cooldown
      setAudioSpeaking(true);
      speakLivelyPtBr(slide.scriptNarration, {
        rate: 1.0,
        onEnd: () => {
          if (playbackGenRef.current !== currentGen) return;
          setAudioSpeaking(false);
          setActiveIndex((prev) => (prev + 1) % HERO_SOLAR_SLIDES.length);
          setProgressCycle((c) => c + 1);
        },
        onUnavailable: () => {
          if (playbackGenRef.current === currentGen) {
            setAudioSpeaking(false);
          }
        },
      });
    };

    void run();
  }, [activeIndex, isPlaying, stopAllNarration, voiceEnabled]);

  // Quando a voz está DESLIGADA, avança automaticamente pelo cronômetro do vídeo-slide
  useEffect(() => {
    if (voiceEnabled) return;
    if (!effectivelyPlaying) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SOLAR_SLIDES.length);
      setProgressCycle((c) => c + 1);
    }, activeSlide.durationMs);
    return () => window.clearTimeout(timer);
  }, [activeIndex, activeSlide.durationMs, effectivelyPlaying, voiceEnabled]);

  const handlePrimaryCta = () => {
    if (activeSlide.directRoute) {
      navigate(activeSlide.directRoute);
      return;
    }
    if (activeSlide.audienceId) {
      onSelectAudience(activeSlide.audienceId);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="vídeo-apresentação interativa do ecossistema"
      aria-label="Vídeo-Apresentação Instituto Felicidade para Todos"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        if (!voiceEnabled) setIsPausedByHover(true);
      }}
      onMouseLeave={() => setIsPausedByHover(false)}
      data-testid="hero-solar-showcase"
      className="w-full rounded-[26px] p-[1.5px] shadow-[0_28px_68px_-24px_rgba(11,110,117,0.22),0_12px_28px_-14px_rgba(245,158,11,0.18)] flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 28%, #FFBD0C 54%, #FEA917 76%, #D71765 100%)",
      }}
    >
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => {
          setAudioSpeaking(false);
          if (voiceEnabled && isPlaying) {
            setActiveIndex((prev) => (prev + 1) % HERO_SOLAR_SLIDES.length);
            setProgressCycle((c) => c + 1);
          }
        }}
        onError={() => setAudioSpeaking(false)}
      />

      <div className="w-full h-full rounded-[24.5px] overflow-hidden bg-[#FFFDF9] dark:bg-[#141B29] flex flex-col">
        {/* 1. Barra Superior de Estúdio Cinema (Clara, Luminosa, Zero Peso Escuro) */}
        <div className="px-4 sm:px-5 py-3 border-b border-[#EDE4D2] dark:border-[#242D3F] bg-gradient-to-r from-[#FFFDF9] via-[#FFFBF0] to-[#F2FDFD] dark:from-[#151C2A] dark:via-[#172033] dark:to-[#10242A] flex items-center justify-between gap-3">
          <div className="min-w-0 flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#00C2CB] via-[#FFBD0C] to-[#D71765] text-white flex items-center justify-center shadow-xs shrink-0"
              aria-hidden="true"
            >
              <Film className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-[13px] font-bold text-[#162033] dark:text-white tracking-tight truncate flex items-center gap-1.5">
                <span>Vídeo Interativo · Ecossistema Felicidade para Todos</span>
              </p>
              <p className="text-[11px] text-[#5B6475] dark:text-slate-400 truncate flex items-center gap-1.5">
                <span className="font-mono font-bold text-[#0B6E75] dark:text-[#2DD4BF]">
                  {activeSlide.voiceLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {formatSecondsMmSs(elapsedBeforeCurrentSec)} / {formatSecondsMmSs(totalSec)}
                </span>
              </p>
            </div>
          </div>

          {/* Controles de Mídia Cinematográficos */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Capítulo anterior"
              className="min-w-[36px] min-h-[36px] rounded-xl text-[#4A5568] dark:text-slate-300 hover:bg-[#EFEAE0] dark:hover:bg-[#1E273B] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                setHasClickedCinemaPlay(true);
                setIsPlaying((prev) => !prev);
              }}
              aria-label={isPlaying ? "Pausar vídeo interativo" : "Reproduzir vídeo interativo"}
              aria-pressed={!isPlaying}
              className="min-w-[36px] min-h-[36px] rounded-xl bg-[#FAF6EC] dark:bg-slate-800 border border-[#E5DAC5] dark:border-slate-700 text-[#162033] dark:text-white hover:bg-[#F2E9D5] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 translate-x-0.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              data-testid="hero-cinema-voice-toggle"
              onClick={() => {
                setHasClickedCinemaPlay(true);
                setVoiceEnabled((prev) => {
                  const next = !prev;
                  if (next && !isPlaying) setIsPlaying(true);
                  return next;
                });
              }}
              aria-label={
                voiceEnabled ? "Silenciar narração de estúdio" : "Ouvir narração humanizada PT-BR"
              }
              aria-pressed={voiceEnabled}
              className={`min-h-[36px] px-3 rounded-xl inline-flex items-center gap-1.5 text-[11px] font-bold transition-all cursor-pointer ${
                voiceEnabled
                  ? "bg-[#0B6E75] text-white shadow-xs"
                  : "bg-white dark:bg-slate-900 border border-[#0B6E75]/35 text-[#0B6E75] dark:text-[#2DD4BF] hover:bg-[#EFFCFC]"
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {audioLoading
                  ? "Carregando voz..."
                  : voiceEnabled
                    ? "Voz Ativa"
                    : "Ouvir Narração"}
              </span>
              {voiceEnabled && (
                <span className="inline-flex items-end gap-[2px] h-3 ml-0.5" aria-hidden="true">
                  {EQUALIZER_BARS.map((bar, idx) => (
                    <motion.span
                      key={idx}
                      className="w-[2.5px] rounded-full"
                      style={{ backgroundColor: bar.color }}
                      animate={
                        audioSpeaking && !shouldReduceMotion
                          ? { height: [bar.h1, bar.h2, bar.h1 + 2] }
                          : { height: bar.h1 }
                      }
                      transition={{
                        duration: bar.dur,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo capítulo"
              className="min-w-[36px] min-h-[36px] rounded-xl text-[#4A5568] dark:text-slate-300 hover:bg-[#EFEAE0] dark:hover:bg-[#1E273B] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 2. Palco de Vídeo 16:9 Cinema Golden Hour com Botão Play Convidativo + Legenda Sincronizada */}
        <div className="relative w-full aspect-[16/9] bg-[#F5EFE2] dark:bg-[#101624] overflow-hidden group">
          {/* Superfície solar quente caso uma imagem atrase */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 68% 58% at 22% 24%, ${activeSlide.accentHex}33, transparent 62%), radial-gradient(ellipse 64% 54% at 84% 72%, ${activeSlide.secondaryHex}2A, transparent 62%), linear-gradient(145deg, #FAF8F2 0%, #EFE9DB 100%)`,
            }}
            aria-hidden="true"
          />

          {/* Fotografia Cinematográfica em Crossfade com Movimento Ken Burns Suave */}
          <AnimatePresence mode="sync" initial={false}>
            {!imageFailed && (
              <motion.img
                key={activeSlide.id}
                src={activeImageSrc}
                alt={activeSlide.imageAlt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({
                    ...prev,
                    [activeSlide.id]: true,
                  }))
                }
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: activeSlide.kenBurns.fromScale,
                        x: `${activeSlide.kenBurns.fromX}%`,
                        y: `${activeSlide.kenBurns.fromY}%`,
                      }
                }
                animate={
                  !effectivelyPlaying && !voiceEnabled
                    ? { opacity: 1, scale: 1.02, x: "0%", y: "0%" }
                    : {
                        opacity: 1,
                        scale: activeSlide.kenBurns.toScale,
                        x: `${activeSlide.kenBurns.toX}%`,
                        y: `${activeSlide.kenBurns.toY}%`,
                      }
                }
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: activeSlide.durationMs / 1000, ease: "linear" },
                  x: { duration: activeSlide.durationMs / 1000, ease: "linear" },
                  y: { duration: activeSlide.durationMs / 1000, ease: "linear" },
                }}
                className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
              />
            )}
          </AnimatePresence>

          {/* Selo de Capítulo Discreto no Canto Superior Esquerdo (Vidro Solar Claro) */}
          <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDF8]/92 text-[#162033] text-[11px] font-bold shadow-sm border border-white/80">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: activeSlide.accentHex }}
              />
              <span>
                Cena {activeSlide.step}/07 · {activeSlide.chapterBadge}
              </span>
            </span>

            {voiceEnabled && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B6E75]/92 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3 h-3 text-[#FFBD0C]" />
                <span>Áudio Estúdio PT-BR</span>
              </span>
            )}
          </div>

          {/* Botão Play Cinematográfico Central (convida o visitante a assistir com voz humanizada) */}
          {!hasClickedCinemaPlay && !voiceEnabled && (
            <button
              type="button"
              data-testid="hero-cinema-play-overlay"
              onClick={handleStartCinemaWithVoice}
              aria-label="Assistir vídeo-apresentação com narração humanizada em português"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 bg-gradient-to-t from-black/35 via-black/10 to-transparent hover:from-black/45 transition-colors cursor-pointer group/play"
            >
              <span className="relative flex items-center justify-center w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full bg-[#FFFDF8]/95 text-[#0B6E75] shadow-[0_14px_40px_rgba(0,0,0,0.35)] ring-4 ring-[#FFBD0C]/70 group-hover/play:scale-105 transition-transform">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#0B6E75] translate-x-0.5" />
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#FFFDF8]/95 text-[#162033] text-xs font-extrabold shadow-md border border-[#FFBD0C]/50">
                Assistir com Narração Humanizada (90s)
              </span>
            </button>
          )}

          {/* Barra Inferior de Legenda Cinematográfica + Scrubber de Vídeo */}
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#162033]/78 via-[#162033]/40 to-transparent pt-8 pb-3 px-4 space-y-2 pointer-events-none">
            <p className="text-center text-xs sm:text-[13px] font-medium text-white drop-shadow-sm line-clamp-2 max-w-xl mx-auto">
              {activeSlide.subtitleLine}
            </p>

            {/* Timeline Segmentada de 7 Capítulos (Visual de Player de Vídeo Real) */}
            <div className="flex items-center gap-1.5 pointer-events-auto" aria-hidden="true">
              {HERO_SOLAR_SLIDES.map((slide, idx) => {
                const isDone = idx < activeIndex;
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    tabIndex={-1}
                    aria-label={`Ir para cena ${slide.shortTabLabel}`}
                    className="h-1.5 flex-1 rounded-full bg-white/30 overflow-hidden cursor-pointer hover:bg-white/45 transition-colors"
                  >
                    {isDone && (
                      <span
                        className="block w-full h-full"
                        style={{ backgroundColor: slide.accentHex }}
                      />
                    )}
                    {isCurrent && (
                      <motion.span
                        key={`cinema-bar-${slide.id}-${progressCycle}-${isPlaying ? "play" : "pause"}`}
                        initial={{ scaleX: isPlaying ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          isPlaying
                            ? { duration: slide.durationMs / 1000, ease: "linear" }
                            : { duration: 0.15 }
                        }
                        style={{
                          transformOrigin: "left center",
                          backgroundColor: slide.accentHex,
                        }}
                        className="block w-full h-full will-change-transform"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Painel Editorial Sincronizado de Conversão por Perfil */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-t border-[#EDE4D2] dark:border-[#242D3F] bg-[#FFFDF9] dark:bg-[#151C2A]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between gap-3.5 min-h-[184px] sm:min-h-[164px]"
            >
              <div className="space-y-1.5 min-w-0">
                <p className="text-xs font-medium text-[#4A5568] dark:text-slate-300 flex flex-wrap items-center gap-x-2">
                  <span className="font-mono tabular-nums font-bold text-[#D71765] dark:text-[#FFBD0C]">
                    {activeSlide.step} / 07
                  </span>
                  <span aria-hidden="true" className="text-[#94A3B8]">
                    ·
                  </span>
                  <span className="font-bold text-[#0B6E75] dark:text-[#2DD4BF]">
                    {activeSlide.audienceLabel}
                  </span>
                </p>

                <h2 className="font-editorial text-lg sm:text-[21px] font-bold text-[#162033] dark:text-white leading-snug [text-wrap:balance]">
                  {activeSlide.solutionTitle}
                </h2>

                <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  {activeSlide.valueHook}
                </p>
              </div>

              <div className="pt-3 border-t border-[#EFEAE0] dark:border-[#242D3F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-[11px] sm:text-xs text-[#64748B] dark:text-slate-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                  {activeSlide.highlights.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-1.5">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#94A3B8]">
                          ·
                        </span>
                      )}
                      <span>{item}</span>
                    </span>
                  ))}
                </p>

                <button
                  type="button"
                  data-testid={`hero-open-profile-${activeSlide.id}`}
                  onClick={handlePrimaryCta}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-gradient-to-r from-[#0B6E75] to-[#009BB5] hover:opacity-95 text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-opacity whitespace-nowrap shrink-0 shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2CB]"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  {activeSlide.directRoute ? (
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 4. Seletor de 7 Capítulos (Ato 0 Instituto + 6 Perfis do Ecossistema) */}
        <div
          role="tablist"
          aria-label="Selecionar capítulo do vídeo interativo"
          className="grid grid-cols-4 sm:grid-cols-7 border-t border-[#EDE4D2] dark:border-[#242D3F] divide-x divide-y sm:divide-y-0 divide-[#EDE4D2]/80 dark:divide-[#242D3F]"
        >
          {HERO_SOLAR_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`hero-slide-tab-${slide.id}`}
                onClick={() => goToSlide(idx)}
                className={`relative min-h-[48px] px-2 py-2 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B6E75] ${
                  isActive
                    ? "bg-white dark:bg-[#1C2538] text-[#162033] dark:text-white"
                    : "bg-[#FAF9F5] dark:bg-[#141B29] text-[#64748B] dark:text-slate-400 hover:bg-white/75 dark:hover:bg-[#192133] hover:text-[#162033] dark:hover:text-slate-200"
                }`}
              >
                <span
                  className="pointer-events-none absolute top-0 inset-x-0 h-[3px]"
                  style={{ backgroundColor: isActive ? slide.accentHex : "transparent" }}
                  aria-hidden="true"
                />
                <span className="block font-mono text-[9.5px] tabular-nums opacity-75">
                  {slide.step}
                </span>
                <span className="block text-[11px] font-bold truncate whitespace-nowrap mt-0.5">
                  {slide.shortTabLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
