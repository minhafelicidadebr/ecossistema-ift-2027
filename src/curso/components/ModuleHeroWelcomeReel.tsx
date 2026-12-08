import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Subtitles,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { CourseModuleWelcomeReel } from "@/curso/data/moduleWelcomeReelsData";
import {
  fetchStudioWavOrFallback,
  speakLivelyPtBr,
  stopLivelyPtBrSpeech,
} from "@/lib/audio/ptBrVoiceEngine";

const EQUALIZER_BARS = [
  { color: "#00C2CB", minH: 4, maxH: 13, dur: 0.55 },
  { color: "#4EAD2B", minH: 5, maxH: 15, dur: 0.44 },
  { color: "#FFBD0C", minH: 4, maxH: 14, dur: 0.62 },
  { color: "#FEA917", minH: 5, maxH: 12, dur: 0.48 },
  { color: "#D71765", minH: 4, maxH: 15, dur: 0.52 },
] as const;

interface ModuleHeroWelcomeReelProps {
  reel: CourseModuleWelcomeReel;
  heroImageUrl: string;
  heroAlt: string;
  heroObjectPosition?: string;
  onStartLearning: () => void;
}

function getKenBurnsFrames(
  motionType: CourseModuleWelcomeReel["scenes"][number]["cameraMotion"],
) {
  switch (motionType) {
    case "zoom-in":
      return {
        initial: { scale: 1.0, x: "0%", y: "0%" },
        animate: { scale: 1.08, x: "-1%", y: "-1%" },
      };
    case "pan-right":
      return {
        initial: { scale: 1.07, x: "-2%", y: "0%" },
        animate: { scale: 1.07, x: "2%", y: "-1%" },
      };
    case "zoom-out":
      return {
        initial: { scale: 1.1, x: "1%", y: "-1%" },
        animate: { scale: 1.02, x: "0%", y: "0%" },
      };
    case "pan-left":
      return {
        initial: { scale: 1.07, x: "2%", y: "0%" },
        animate: { scale: 1.07, x: "-2%", y: "-0.5%" },
      };
  }
}

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function ModuleHeroWelcomeReel({
  reel,
  heroImageUrl,
  heroAlt,
  heroObjectPosition = "object-center",
  onStartLearning,
}: ModuleHeroWelcomeReelProps) {
  const shouldReduceMotion = useReducedMotion();
  const scenes = reel.scenes;
  const totalSec = scenes.reduce((acc, s) => acc + s.durationSec, 0);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [showTranscript, setShowTranscript] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25>(1);
  const [audioLoading, setAudioLoading] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlCacheRef = useRef<Map<string, string>>(new Map());
  const playbackSessionRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const currentScene = scenes[sceneIdx] ?? scenes[0];

  const stopAllAudio = useCallback(() => {
    playbackSessionRef.current += 1;
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current.onerror = null;
      audioRef.current = null;
    }
    stopLivelyPtBrSpeech();
  }, []);

  // Reset cleanly when switching modules (e.g. m1-1 -> m1-2)
  useEffect(() => {
    stopAllAudio();
    setHasStarted(false);
    setIsPlaying(false);
    setHasEnded(false);
    setSceneIdx(0);
    setSceneProgress(0);
    setAudioLoading(false);
  }, [reel.moduleId, stopAllAudio]);

  // Cleanup blob URLs on unmount
  useEffect(() => {
    const cache = blobUrlCacheRef.current;
    return () => {
      stopAllAudio();
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, [stopAllAudio]);

  const fetchSceneBlobUrl = useCallback(
    async (idx: number): Promise<string | null> => {
      const target = scenes[idx];
      if (!target) return null;
      const cacheKey = `${reel.moduleId}:${target.id}`;
      const existing = blobUrlCacheRef.current.get(cacheKey);
      if (existing) return existing;

      const endpoint = `/api/wellbeing-reel/course-module-audio/${encodeURIComponent(
        reel.moduleId,
      )}/${encodeURIComponent(target.id)}`;
      const blobUrl = await fetchStudioWavOrFallback(endpoint);
      if (blobUrl) {
        blobUrlCacheRef.current.set(cacheKey, blobUrl);
      }
      return blobUrl;
    },
    [reel.moduleId, scenes],
  );

  const advanceOrFinish = useCallback(
    (fromIdx: number) => {
      if (fromIdx < scenes.length - 1) {
        setSceneIdx(fromIdx + 1);
        setSceneProgress(0);
      } else {
        setIsPlaying(false);
        setHasEnded(true);
        setSceneProgress(1);
      }
    },
    [scenes.length],
  );

  // Core playback engine: Gemini Kore WAV Studio Audio -> speakLivelyPtBr fallback -> visual timer
  useEffect(() => {
    if (!isPlaying || !hasStarted || hasEnded) return;

    stopAllAudio();
    const mySession = playbackSessionRef.current;
    const scene = scenes[sceneIdx];
    if (!scene) return;

    // Prefetch next scene silently so transitions feel instantaneous
    if (sceneIdx + 1 < scenes.length) {
      void fetchSceneBlobUrl(sceneIdx + 1);
    }

    const startVisualFallbackTimer = (durationSec: number) => {
      const adjustedMs = (durationSec * 1000) / playbackRate;
      const startedAt = Date.now();
      timerRef.current = window.setInterval(() => {
        if (playbackSessionRef.current !== mySession) return;
        const pct = Math.min(1, (Date.now() - startedAt) / adjustedMs);
        setSceneProgress(pct);
        if (pct >= 1) {
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          advanceOrFinish(sceneIdx);
        }
      }, 120);
    };

    if (isMuted) {
      setAudioLoading(false);
      startVisualFallbackTimer(scene.durationSec);
      return;
    }

    let cancelled = false;
    setAudioLoading(true);

    void fetchSceneBlobUrl(sceneIdx).then((blobUrl) => {
      if (cancelled || playbackSessionRef.current !== mySession) return;
      setAudioLoading(false);

      if (blobUrl) {
        const audio = new Audio(blobUrl);
        audio.playbackRate = playbackRate;
        audioRef.current = audio;

        audio.ontimeupdate = () => {
          if (playbackSessionRef.current !== mySession) return;
          if (audio.duration && Number.isFinite(audio.duration)) {
            setSceneProgress(Math.min(1, audio.currentTime / audio.duration));
          }
        };

        audio.onended = () => {
          if (playbackSessionRef.current !== mySession) return;
          advanceOrFinish(sceneIdx);
        };

        audio.onerror = () => {
          if (playbackSessionRef.current !== mySession) return;
          speakLivelyPtBr(scene.narrationPtBr, {
            rate: playbackRate === 1.25 ? 1.18 : 1.04,
            onEnd: () => {
              if (playbackSessionRef.current === mySession) {
                advanceOrFinish(sceneIdx);
              }
            },
          });
          startVisualFallbackTimer(scene.durationSec);
        };

        void audio.play().catch(() => {
          if (playbackSessionRef.current !== mySession) return;
          startVisualFallbackTimer(scene.durationSec);
        });
      } else {
        // Zero-error natural browser PT-BR voice fallback
        speakLivelyPtBr(scene.narrationPtBr, {
          rate: playbackRate === 1.25 ? 1.18 : 1.04,
          onEnd: () => {
            if (playbackSessionRef.current === mySession) {
              if (timerRef.current !== null) {
                window.clearInterval(timerRef.current);
                timerRef.current = null;
              }
              advanceOrFinish(sceneIdx);
            }
          },
        });
        startVisualFallbackTimer(scene.durationSec);
      }
    });

    return () => {
      cancelled = true;
      stopAllAudio();
    };
  }, [
    isPlaying,
    hasStarted,
    hasEnded,
    sceneIdx,
    isMuted,
    playbackRate,
    scenes,
    fetchSceneBlobUrl,
    advanceOrFinish,
    stopAllAudio,
  ]);

  const handlePlayPause = () => {
    if (!hasStarted) {
      setHasStarted(true);
      setHasEnded(false);
      setSceneIdx(0);
      setSceneProgress(0);
      setIsPlaying(true);
      return;
    }
    if (hasEnded) {
      setHasEnded(false);
      setSceneIdx(0);
      setSceneProgress(0);
      setIsPlaying(true);
      return;
    }
    if (isPlaying) {
      stopAllAudio();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
    }
  };

  const handleJumpToScene = (targetIdx: number) => {
    const safe = Math.max(0, Math.min(scenes.length - 1, targetIdx));
    stopAllAudio();
    setHasStarted(true);
    setHasEnded(false);
    setSceneIdx(safe);
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const handleReplay = () => {
    stopAllAudio();
    setHasStarted(true);
    setHasEnded(false);
    setSceneIdx(0);
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const elapsedGlobalSec =
    scenes.slice(0, sceneIdx).reduce((acc, s) => acc + s.durationSec, 0) +
    sceneProgress * currentScene.durationSec;

  const kenBurns = getKenBurnsFrames(currentScene.cameraMotion);

  return (
    <div
      data-testid="module-hero-welcome-reel"
      className="rounded-2xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FFFDF9] dark:bg-[#141B29] overflow-hidden shadow-[0_22px_50px_-28px_rgba(22,32,51,0.28)]"
    >
      {/* Signature 5-Petal Brand Top Seam */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 25%, #FFBD0C 50%, #FEA917 75%, #D71765 100%)",
        }}
      />

      {/* 16:9 Presentation Canvas */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#1D2432]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${reel.moduleId}-${currentScene.id}`}
            initial={shouldReduceMotion ? { opacity: 0.9 } : { opacity: 0.25 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            <motion.img
              src={heroImageUrl}
              alt={heroAlt}
              referrerPolicy="no-referrer"
              initial={shouldReduceMotion ? undefined : kenBurns.initial}
              animate={shouldReduceMotion ? undefined : kenBurns.animate}
              transition={{ duration: currentScene.durationSec, ease: "linear" }}
              className={`h-full w-full object-cover ${heroObjectPosition}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Warm cinematic scrim ensuring crisp caption & title readability without cold dark navy cast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#161922]/88 via-[#161922]/28 to-[#161922]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30 mix-blend-soft-light"
          style={{
            background: `radial-gradient(circle at 82% 18%, ${currentScene.petalHex}, transparent 58%)`,
          }}
        />

        {/* Top 4-Chapter Interactive Progress Rail */}
        <div className="absolute top-0 inset-x-0 z-20 p-3 sm:p-4 space-y-2.5">
          <div
            className="grid grid-cols-4 gap-1.5"
            role="tablist"
            aria-label="Capítulos da apresentação de boas-vindas"
          >
            {scenes.map((sc, idx) => {
              const fillPct =
                idx < sceneIdx
                  ? 100
                  : idx === sceneIdx
                    ? Math.round(sceneProgress * 100)
                    : 0;
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === sceneIdx}
                  onClick={() => handleJumpToScene(idx)}
                  title={`Cena 0${idx + 1}: ${sc.shortLabel}`}
                  className="group py-1.5 text-left cursor-pointer focus-visible:outline-none"
                >
                  <div className="h-1.5 rounded-full bg-white/30 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-[width] duration-150"
                      style={{
                        width: `${fillPct}%`,
                        backgroundColor: sc.petalHex,
                      }}
                    />
                  </div>
                  <span
                    className={`mt-1 hidden sm:block font-mono text-[10px] truncate transition-colors ${
                      idx === sceneIdx
                        ? "text-white font-bold"
                        : "text-white/75 group-hover:text-white"
                    }`}
                  >
                    0{idx + 1}. {sc.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Top-left voice indicator + top-right highlight stat */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-3 py-1">
              <div className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
                {EQUALIZER_BARS.map((bar, i) => (
                  <motion.span
                    key={i}
                    className="w-[2.5px] rounded-full"
                    style={{ backgroundColor: bar.color }}
                    animate={
                      isPlaying && !isMuted && !shouldReduceMotion
                        ? { height: [bar.minH, bar.maxH, bar.minH] }
                        : { height: 4 }
                    }
                    transition={{
                      duration: bar.dur,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
              <span className="text-[11px] font-semibold text-white whitespace-nowrap">
                {audioLoading
                  ? "Preparando voz..."
                  : isPlaying
                    ? `Boas-vindas · Cena 0${currentScene.sceneNumber}/04`
                    : `Boas-vindas com Voz Natural · ${reel.durationLabel}`}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2 rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-3 py-1 text-right">
              <span
                className="font-mono text-xs font-extrabold tabular-nums"
                style={{ color: currentScene.petalHex }}
              >
                {currentScene.highlightStat}
              </span>
              <span className="text-[11px] text-white/85">
                {currentScene.highlightLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Center Play Overlay (Before First Play) */}
        {!hasStarted && !hasEnded && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-5 text-center">
            <button
              type="button"
              onClick={handlePlayPause}
              data-testid="module-welcome-play-btn"
              aria-label={`Ouvir boas-vindas do ${reel.moduleTitle}`}
              className="group relative flex items-center gap-3.5 rounded-2xl bg-[#FFFDF9]/95 hover:bg-white text-[#162033] px-5 py-3.5 shadow-2xl border border-white/80 transition-transform hover:scale-[1.03] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md transition-transform group-hover:scale-105"
                style={{ backgroundColor: reel.accentHex }}
              >
                <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <div className="text-left">
                <p className="font-editorial text-sm sm:text-base font-bold leading-tight text-[#162033]">
                  Assistir às boas-vindas do Módulo 0{reel.moduleNumber}
                </p>
                <p className="text-[11px] font-medium text-[#4A5568] mt-0.5">
                  Voz humanizada · 4 cenas · {reel.durationLabel} · com transcrição
                </p>
              </div>
            </button>
          </div>
        )}

        {/* Luminous End-Card */}
        {hasEnded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 text-center bg-[#FFFDF8]/94 backdrop-blur-md"
          >
            <div
              className="h-12 w-12 rounded-2xl flex items-center justify-center mb-3 shadow-md text-white"
              style={{ backgroundColor: reel.accentHex }}
            >
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F766E]">
              {reel.formationLabel} · Pronto para começar
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#162033] mt-1 max-w-md [text-wrap:balance]">
              Vamos explorar {reel.moduleTitle}?
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5568] mt-1.5 max-w-md">
              Sua aula visual interativa, os Flashcards 3D e o Estúdio TED com diploma já estão abertos abaixo.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={onStartLearning}
                className="min-h-[42px] px-5 rounded-xl text-xs sm:text-sm font-bold text-white inline-flex items-center gap-2 shadow-md transition-transform hover:scale-[1.02] cursor-pointer whitespace-nowrap"
                style={{ backgroundColor: "#0F766E" }}
              >
                <span>Ir para 01 · Aprender</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleReplay}
                className="min-h-[42px] px-4 rounded-xl border border-[#D9D0C1] bg-white hover:bg-[#FAF9F5] text-xs font-semibold text-[#162033] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Rever apresentação</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* Bottom Editorial Scene Title & Live Captions */}
        {!hasEnded && (
          <div className="absolute bottom-0 inset-x-0 z-20 p-3.5 sm:p-5 space-y-2 pointer-events-none">
            <div className="space-y-0.5">
              <p
                className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em]"
                style={{ color: currentScene.petalHex }}
              >
                {currentScene.kicker}
              </p>
              <h3 className="font-editorial text-base sm:text-xl font-bold text-white leading-snug drop-shadow-xs [text-wrap:balance]">
                {currentScene.title}
              </h3>
            </div>

            {showCaptions && hasStarted && (
              <p className="text-xs sm:text-[13px] text-white/95 leading-relaxed bg-black/55 backdrop-blur-md border border-white/10 rounded-xl px-3.5 py-2 max-w-2xl">
                {currentScene.narrationPtBr}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Tactile Control Bar (Warm Solar Light Bar) */}
      <div className="px-3.5 sm:px-4 py-2.5 bg-[#FFFDF9] dark:bg-[#141B29] border-t border-[#E6DFD0] dark:border-[#273043] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePlayPause}
            aria-label={isPlaying ? "Pausar apresentação" : "Reproduzir apresentação"}
            className="min-h-[38px] px-3 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 transition-opacity hover:opacity-95 cursor-pointer whitespace-nowrap"
            style={{ backgroundColor: "#0F766E" }}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pausar</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{hasEnded ? "Rever" : hasStarted ? "Continuar" : "Ouvir"}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleJumpToScene(sceneIdx - 1)}
            disabled={sceneIdx === 0}
            aria-label="Cena anterior"
            className="h-9 w-9 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#1A2233] text-[#162033] dark:text-slate-200 flex items-center justify-center disabled:opacity-40 hover:bg-[#F2EDE3] dark:hover:bg-slate-800 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleJumpToScene(sceneIdx + 1)}
            disabled={sceneIdx === scenes.length - 1}
            aria-label="Próxima cena"
            className="h-9 w-9 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#1A2233] text-[#162033] dark:text-slate-200 flex items-center justify-center disabled:opacity-40 hover:bg-[#F2EDE3] dark:hover:bg-slate-800 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <span className="ml-1 font-mono text-[11px] tabular-nums text-[#64748B] dark:text-slate-400">
            {formatClock(elapsedGlobalSec)} / {formatClock(totalSec)}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaybackRate((r) => (r === 1 ? 1.25 : 1))}
            aria-label="Alternar velocidade de reprodução"
            className="min-h-[36px] px-2.5 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#1A2233] text-[11px] font-mono font-bold text-[#162033] dark:text-slate-200 inline-flex items-center gap-1 hover:bg-[#F2EDE3] dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <Gauge className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span>{playbackRate}x</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMuted((m) => !m)}
            aria-label={isMuted ? "Ativar áudio" : "Silenciar áudio"}
            className="h-9 w-9 rounded-xl border border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#1A2233] text-[#162033] dark:text-slate-200 flex items-center justify-center hover:bg-[#F2EDE3] dark:hover:bg-slate-800 cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-rose-500" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowCaptions((c) => !c)}
            aria-pressed={showCaptions}
            aria-label="Alternar legendas"
            className={`min-h-[36px] px-2.5 rounded-xl border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
              showCaptions
                ? "border-[#0F766E]/40 bg-[#0F766E]/10 text-[#0F766E] dark:text-[#2DD4BF]"
                : "border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#1A2233] text-[#64748B]"
            }`}
          >
            <Subtitles className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Legendas</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTranscript((t) => !t)}
            aria-expanded={showTranscript}
            className={`min-h-[36px] px-2.5 rounded-xl border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
              showTranscript
                ? "border-[#0F766E] bg-[#0F766E] text-white"
                : "border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#1A2233] text-[#162033] dark:text-slate-200 hover:bg-[#F2EDE3] dark:hover:bg-slate-800"
            }`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Transcrição</span>
          </button>
        </div>
      </div>

      {/* Expandable Interactive Transcript (Click any chapter to jump audio + slide) */}
      <AnimatePresence>
        {showTranscript && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#E6DFD0] dark:border-[#273043] bg-[#FAF9F5] dark:bg-[#111724]"
          >
            <div className="p-4 space-y-2 max-h-60 overflow-y-auto">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
                Transcrição interativa · Clique em qualquer cena para ouvir a partir dela
              </p>
              <div className="space-y-1.5">
                {scenes.map((sc, idx) => {
                  const active = idx === sceneIdx && hasStarted;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => handleJumpToScene(idx)}
                      className={`w-full text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                        active
                          ? "border-[#0F766E]/45 bg-white dark:bg-[#182133]"
                          : "border-[#E6DFD0]/80 dark:border-[#242D3F] bg-white/60 dark:bg-[#151C2A]/60 hover:bg-white dark:hover:bg-[#182133]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className="font-mono text-[11px] font-bold"
                          style={{ color: sc.petalHex }}
                        >
                          0{sc.sceneNumber}. {sc.shortLabel}
                        </span>
                        <span className="font-mono text-[10px] text-[#64748B] tabular-nums">
                          ~{sc.durationSec}s
                        </span>
                      </div>
                      <p className="text-xs text-[#334155] dark:text-slate-300 leading-relaxed">
                        {sc.narrationPtBr}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
