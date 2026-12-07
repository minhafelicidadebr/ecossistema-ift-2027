import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Subtitles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Link } from "react-router-dom";
import professorStudioPoster from "@/assets/images/estudio_educador_hero_1796049012678.jpg";

interface GuidedChapter {
  id: string;
  label: string;
  accentHex: string;
  durationSec: number;
  narration: string;
}

interface AxisCourseVideoFrameProps {
  axisNumber: number;
  axisTitle: string;
  /** Optional real MP4 URL once the professor records the welcome video */
  videoUrl?: string;
  /** Optional custom poster image URL */
  posterUrl?: string;
  /** Compact variant for inside the learning workspace */
  compact?: boolean;
  /** Primary action link displayed on the end card */
  startCtaTo?: string;
  startCtaLabel?: string;
}

function buildGuidedChapters(axisNumber: number, axisTitle: string): GuidedChapter[] {
  const num = String(axisNumber).padStart(2, "0");
  return [
    {
      id: "boas-vindas",
      label: `Boas-vindas ao Pilar ${num}`,
      accentHex: "#FEA917",
      durationSec: 7,
      narration: `Olá! Seja muito bem-vindo ao Pilar ${num} — ${axisTitle}. Aqui você aprende Ciência da Felicidade com rigor acadêmico e aplicação prática imediata.`,
    },
    {
      id: "cinco-modulos",
      label: "5 Módulos Progressivos",
      accentHex: "#00C2CB",
      durationSec: 7,
      narration:
        "A jornada está organizada em 5 módulos com identidade visual própria. O Módulo 01 já está aberto gratuitamente agora — basta um clique para experimentar.",
    },
    {
      id: "dez-dinamicas",
      label: "4 Ciclos · 10 Dinâmicas Ativas",
      accentHex: "#D71765",
      durationSec: 8,
      narration:
        "Em cada módulo, você percorre 4 ciclos de neuroaprendizagem: Compreender, Consolidar, Aplicar e Criar — com flashcards, simuladores, debates e mentoria da Sra. AlegrIA.",
    },
    {
      id: "fts-bem-comum",
      label: "Protocolo FTs & Bem Comum",
      accentHex: "#4EAD2B",
      durationSec: 7,
      narration:
        "Cada prática concluída reconhece sua constância com pontos FTs, incentivando cuidado pessoal e cooperação. Clique abaixo e comece sua primeira experiência agora.",
    },
  ];
}

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function AxisCourseVideoFrame({
  axisNumber,
  axisTitle,
  videoUrl,
  posterUrl = professorStudioPoster,
  compact = false,
  startCtaTo,
  startCtaLabel = "Começar Módulo 01 agora",
}: AxisCourseVideoFrameProps) {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const chapters = useMemo(
    () => buildGuidedChapters(axisNumber, axisTitle),
    [axisNumber, axisTitle],
  );
  const totalGuidedSec = useMemo(
    () => chapters.reduce((acc, ch) => acc + ch.durationSec, 0),
    [chapters],
  );

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [nativeDuration, setNativeDuration] = useState(totalGuidedSec);
  const [posterFailed, setPosterFailed] = useState(false);

  const hasNativeVideo = Boolean(videoUrl);
  const currentChapter = chapters[chapterIdx] ?? chapters[0];

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakChapter = useCallback(
    (text: string) => {
      if (
        hasNativeVideo ||
        isMuted ||
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "pt-BR";
      utter.rate = 1.02;
      window.speechSynthesis.speak(utter);
    },
    [hasNativeVideo, isMuted],
  );

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  // Guided studio tour timer when no native MP4 is attached yet
  useEffect(() => {
    if (hasNativeVideo || !hasStarted || !isPlaying || hasEnded) return;

    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 0.25;
        if (next >= totalGuidedSec) {
          setIsPlaying(false);
          setHasEnded(true);
          stopSpeech();
          return totalGuidedSec;
        }
        return next;
      });
    }, 250);

    return () => window.clearInterval(timer);
  }, [hasNativeVideo, hasStarted, isPlaying, hasEnded, totalGuidedSec, stopSpeech]);

  // Sync active chapter index with elapsedSec
  useEffect(() => {
    if (hasNativeVideo || !hasStarted || hasEnded) return;
    let cumulative = 0;
    for (let i = 0; i < chapters.length; i++) {
      cumulative += chapters[i].durationSec;
      if (elapsedSec < cumulative) {
        if (i !== chapterIdx) {
          setChapterIdx(i);
          if (isPlaying) {
            speakChapter(chapters[i].narration);
          }
        }
        return;
      }
    }
  }, [
    chapters,
    chapterIdx,
    elapsedSec,
    hasEnded,
    hasNativeVideo,
    hasStarted,
    isPlaying,
    speakChapter,
  ]);

  const handleStart = useCallback(() => {
    setHasStarted(true);
    setHasEnded(false);
    setChapterIdx(0);
    setElapsedSec(0);
    setIsPlaying(true);

    if (hasNativeVideo) {
      window.requestAnimationFrame(() => {
        const el = videoRef.current;
        if (!el) return;
        el.currentTime = 0;
        el.play().catch(() => setIsPlaying(false));
      });
    } else {
      speakChapter(chapters[0].narration);
    }
  }, [chapters, hasNativeVideo, speakChapter]);

  const handleTogglePlay = useCallback(() => {
    if (hasNativeVideo) {
      const el = videoRef.current;
      if (!el) return;
      if (el.paused || el.ended) {
        if (el.ended) {
          el.currentTime = 0;
          setHasEnded(false);
        }
        el.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        el.pause();
        setIsPlaying(false);
      }
      return;
    }

    if (hasEnded) {
      handleStart();
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      stopSpeech();
    } else {
      setIsPlaying(true);
      speakChapter(currentChapter.narration);
    }
  }, [
    currentChapter.narration,
    handleStart,
    hasEnded,
    hasNativeVideo,
    isPlaying,
    speakChapter,
    stopSpeech,
  ]);

  const handleNextChapter = useCallback(() => {
    if (hasNativeVideo) return;
    const nextIdx = chapterIdx + 1;
    if (nextIdx >= chapters.length) {
      setElapsedSec(totalGuidedSec);
      setIsPlaying(false);
      setHasEnded(true);
      stopSpeech();
      return;
    }
    const offset = chapters
      .slice(0, nextIdx)
      .reduce((acc, ch) => acc + ch.durationSec, 0);
    setChapterIdx(nextIdx);
    setElapsedSec(offset);
    setHasEnded(false);
    setIsPlaying(true);
    speakChapter(chapters[nextIdx].narration);
  }, [chapterIdx, chapters, hasNativeVideo, speakChapter, stopSpeech, totalGuidedSec]);

  const handleToggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (hasNativeVideo && videoRef.current) {
      videoRef.current.muted = nextMuted;
    } else if (nextMuted) {
      stopSpeech();
    }
  }, [hasNativeVideo, isMuted, stopSpeech]);

  const displayDuration = hasNativeVideo ? nativeDuration : totalGuidedSec;
  const progressPct =
    displayDuration > 0 ? Math.min(100, (elapsedSec / displayDuration) * 100) : 0;

  return (
    <div
      data-testid="axis-course-video-frame"
      className={`relative w-full ${compact ? "pb-3 pt-0.5" : "pb-6 pt-1"}`}
    >
      {/* Luminous Warm Prism Halo + Flowing FPT Curved Lines Behind/Below Frame */}
      {!compact && (
        <div
          className="pointer-events-none absolute -inset-x-3 -top-2 -bottom-1 overflow-visible"
          aria-hidden="true"
        >
          <div
            className="absolute inset-x-4 bottom-0 h-24 rounded-full blur-2xl opacity-65 dark:opacity-40"
            style={{
              background:
                "linear-gradient(90deg, rgba(215, 23, 101, 0.20) 0%, rgba(254, 169, 23, 0.26) 28%, rgba(255, 189, 12, 0.28) 52%, rgba(78, 173, 43, 0.22) 76%, rgba(0, 194, 203, 0.26) 100%)",
            }}
          />
          <svg
            viewBox="0 0 640 390"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id={`axis-vid-grad-${axisNumber}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D71765" stopOpacity="0" />
                <stop offset="22%" stopColor="#FEA917" stopOpacity="0.65" />
                <stop offset="52%" stopColor="#FFBD0C" stopOpacity="0.72" />
                <stop offset="80%" stopColor="#00C2CB" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#4EAD2B" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.g
              animate={
                shouldReduceMotion
                  ? undefined
                  : { x: [0, 8, 0], y: [0, -2, 0], opacity: [0.65, 0.95, 0.65] }
              }
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M 10 360 C 145 384, 290 342, 440 368 C 520 382, 588 364, 632 348"
                fill="none"
                stroke={`url(#axis-vid-grad-${axisNumber})`}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </motion.g>
          </svg>
        </div>
      )}

      {/* Main Architectural 16:9 Video Presentation Card */}
      <div className="relative rounded-[20px] overflow-hidden bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#2A3447] shadow-[0_22px_50px_-24px_rgba(22,32,51,0.22)]">
        <div className="relative w-full aspect-[16/9] bg-[#121A2B] overflow-hidden group">
          {/* Native MP4 video when provided */}
          {hasNativeVideo && (
            <video
              ref={videoRef}
              src={videoUrl}
              poster={!posterFailed ? posterUrl : undefined}
              preload="metadata"
              playsInline
              onClick={hasStarted && !hasEnded ? handleTogglePlay : undefined}
              onLoadedMetadata={(e) => {
                const dur = e.currentTarget.duration;
                if (Number.isFinite(dur) && dur > 0) setNativeDuration(dur);
              }}
              onTimeUpdate={(e) => setElapsedSec(e.currentTarget.currentTime)}
              onPlay={() => {
                setIsPlaying(true);
                setHasEnded(false);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setHasEnded(true);
              }}
              className={`w-full h-full object-cover cursor-pointer ${
                hasStarted ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            />
          )}

          {/* Studio Poster Backdrop (Cover & Guided Mode Background) */}
          {(!hasNativeVideo || !hasStarted) && (
            <div className="absolute inset-0">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 60% at 24% 24%, rgba(255, 189, 12, 0.28), transparent 62%), radial-gradient(ellipse 62% 58% at 84% 78%, rgba(0, 194, 203, 0.24), transparent 60%), linear-gradient(145deg, #162033 0%, #24344F 100%)",
                }}
                aria-hidden="true"
              />
              {!posterFailed && (
                <img
                  src={posterUrl}
                  alt={`Professor apresentando o Pilar ${String(axisNumber).padStart(2, "0")} — ${axisTitle}`}
                  referrerPolicy="no-referrer"
                  onError={() => setPosterFailed(true)}
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ${
                    isPlaying && !shouldReduceMotion
                      ? "scale-[1.04]"
                      : "group-hover:scale-[1.02]"
                  }`}
                />
              )}
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(14, 21, 35, 0.14) 0%, rgba(14, 21, 35, 0.28) 46%, rgba(14, 21, 35, 0.86) 100%)",
                }}
              />
            </div>
          )}

          {/* 1. Initial Play Cover Overlay */}
          {!hasStarted && (
            <div className="absolute inset-0 z-10">
              <button
                type="button"
                onClick={handleStart}
                data-testid="axis-course-video-play"
                aria-label={`Assistir apresentação do professor para o Pilar ${String(axisNumber).padStart(2, "0")}`}
                className="absolute inset-0 z-10 w-full h-full flex flex-col items-center justify-center gap-3 text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFBD0C]"
              >
                <span className="w-16 h-16 rounded-full bg-white/95 text-[#162033] shadow-[0_18px_40px_-8px_rgba(16,23,38,0.5)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <Play
                    className="w-6 h-6 fill-[#162033] translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-xs sm:text-sm font-semibold tracking-tight text-white drop-shadow-sm">
                  Boas-vindas do professor · {formatClock(displayDuration)}
                </span>
              </button>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-4 sm:px-5 pb-3.5 pt-8 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs sm:text-[13px] font-semibold text-white truncate">
                    Apresentação · Pilar {String(axisNumber).padStart(2, "0")}
                  </p>
                  <p className="text-[11px] text-slate-200/90 truncate">
                    Como funcionam os 5 módulos e as 10 dinâmicas ativas
                  </p>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-white/90 shrink-0">
                  {formatClock(displayDuration)}
                </span>
              </div>
            </div>
          )}

          {/* 2. Active Playback Overlays */}
          {hasStarted && !hasEnded && (
            <>
              <div className="pointer-events-none absolute top-3 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentChapter.id}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#0B1220]/80 backdrop-blur-md text-[11px] font-medium text-white shadow-sm"
                  >
                    <span
                      className="w-[3px] h-3 rounded-full shrink-0"
                      style={{ backgroundColor: currentChapter.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{currentChapter.label}</span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {showCaptions && (
                <div className="pointer-events-none absolute inset-x-3 sm:inset-x-5 bottom-12 z-10 flex justify-center">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={currentChapter.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -2 }}
                      transition={{ duration: 0.2 }}
                      className="max-w-[96%] rounded-lg bg-[#0B1220]/80 backdrop-blur-sm px-3.5 py-2 text-center text-[11px] sm:text-[13px] font-medium leading-snug text-white shadow-md"
                    >
                      {currentChapter.narration}
                    </motion.p>
                  </AnimatePresence>
                </div>
              )}

              {/* Bottom Controls */}
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/70 to-transparent px-3 sm:px-4 pt-5 pb-2.5 space-y-1.5">
                <div className="w-full h-1 rounded-full bg-white/25 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-[width] duration-200"
                    style={{
                      width: `${progressPct}%`,
                      background:
                        "linear-gradient(90deg, #FEA917 0%, #FFBD0C 50%, #00C2CB 100%)",
                    }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? "Pausar apresentação" : "Continuar apresentação"}
                      className="min-w-[32px] min-h-[32px] rounded-lg hover:bg-white/15 inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <Play
                          className="w-4 h-4 translate-x-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {!hasNativeVideo && (
                      <button
                        type="button"
                        onClick={handleNextChapter}
                        aria-label="Próximo capítulo"
                        title="Próximo capítulo"
                        className="min-w-[32px] min-h-[32px] rounded-lg hover:bg-white/15 inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <SkipForward className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleToggleMute}
                      aria-label={isMuted ? "Ativar narração" : "Silenciar narração"}
                      className="min-w-[32px] min-h-[32px] rounded-lg hover:bg-white/15 inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      )}
                    </button>

                    <span className="font-mono text-[11px] tabular-nums text-white/85 pl-1">
                      {formatClock(elapsedSec)} / {formatClock(displayDuration)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCaptions((v) => !v)}
                    aria-pressed={showCaptions}
                    className={`min-h-[30px] px-2 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                      showCaptions
                        ? "bg-[#FFBD0C] text-[#162033]"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    <Subtitles className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span className="hidden sm:inline">Legendas</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* 3. End-Card Overlay */}
          <AnimatePresence>
            {hasEnded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-5 bg-[#0F172A]/88 backdrop-blur-md text-white space-y-3.5"
              >
                <p className="font-editorial text-lg sm:text-xl font-semibold leading-snug max-w-md [text-wrap:balance]">
                  Pronto para viver o Módulo 01 na prática?
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {startCtaTo && (
                    <Link
                      to={startCtaTo}
                      className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#162033] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <span>{startCtaLabel}</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleStart}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Assistir novamente</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Clean Minimalist Frame Footer */}
        <div className="px-4 py-2.5 bg-[#FFFDF9] dark:bg-[#151C2A] border-t border-[#EFEAE0] dark:border-[#242D3F] flex items-center justify-between gap-2 text-[11px] sm:text-xs text-[#64748B] dark:text-slate-400">
          <span className="font-medium text-[#162033] dark:text-slate-200 truncate">
            Orientação do Professor · Pilar {String(axisNumber).padStart(2, "0")}
          </span>
          <span className="shrink-0 whitespace-nowrap tabular-nums">
            Áudio PT-BR · Legendas · {formatClock(displayDuration)}
          </span>
        </div>

        {/* Signature 5-Petal FPT Luminous Seam */}
        <div
          className="h-[3px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #D71765 0%, #FEA917 25%, #FFBD0C 50%, #4EAD2B 75%, #00C2CB 100%)",
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
