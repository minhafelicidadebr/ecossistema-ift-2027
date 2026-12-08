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
  Subtitles,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { DriverWelcomeReelConfig } from "@nr1/data/driverWelcomeReelsData";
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

interface DriverHeroWelcomeReelProps {
  reel: DriverWelcomeReelConfig;
  heroImageUrl: string;
  heroAlt: string;
  /** Optional plug-and-play MP4 URL if rendered externally in the future */
  masterVideoUrl?: string;
  /** Called when the user finishes or clicks the end-card primary CTA */
  onStartPractices: () => void;
  /** Called once the user starts or finishes watching the welcome reel (mastery tracking) */
  onReelWatched?: () => void;
}

function getKenBurnsFrames(motionType: DriverWelcomeReelConfig["scenes"][number]["cameraMotion"]) {
  switch (motionType) {
    case "zoom-in":
      return { initial: { scale: 1.0, x: "0%", y: "0%" }, animate: { scale: 1.08, x: "-1%", y: "-1%" } };
    case "pan-right":
      return { initial: { scale: 1.07, x: "-2%", y: "0%" }, animate: { scale: 1.07, x: "2%", y: "-1%" } };
    case "zoom-out":
      return { initial: { scale: 1.1, x: "1%", y: "-1%" }, animate: { scale: 1.02, x: "0%", y: "0%" } };
    case "pan-left":
      return { initial: { scale: 1.07, x: "2%", y: "0%" }, animate: { scale: 1.07, x: "-2%", y: "-0.5%" } };
  }
}

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function DriverHeroWelcomeReel({
  reel,
  heroImageUrl,
  heroAlt,
  masterVideoUrl,
  onStartPractices,
  onReelWatched,
}: DriverHeroWelcomeReelProps) {
  const shouldReduceMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioBlobUrlsRef = useRef<Record<string, string>>({});
  const prefetchedSetRef = useRef<Set<string>>(new Set());

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [showTranscript, setShowTranscript] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25>(1);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioActiveForScene, setAudioActiveForScene] = useState(false);

  const activeScene = reel.scenes[sceneIndex] ?? reel.scenes[0];
  const totalDurationSec = reel.scenes.reduce((acc, s) => acc + s.durationSec, 0);

  // Reset cleanly whenever the driver slug changes
  useEffect(() => {
    setHasStarted(false);
    setIsPlaying(false);
    setHasEnded(false);
    setSceneIndex(0);
    setSceneProgress(0);
    setAudioActiveForScene(false);
    setAudioLoading(false);
    stopLivelyPtBrSpeech();
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [reel.slug]);

  const fetchSceneAudioUrl = useCallback(
    async (sceneId: string): Promise<string | null> => {
      const cacheKey = `${reel.slug}:${sceneId}`;
      const existing = audioBlobUrlsRef.current[cacheKey];
      if (existing) return existing;

      const url = await fetchStudioWavOrFallback(
        `/api/wellbeing-reel/driver-welcome-audio/${encodeURIComponent(reel.slug)}/${encodeURIComponent(sceneId)}`,
      );
      if (url) {
        audioBlobUrlsRef.current[cacheKey] = url;
      }
      return url;
    },
    [reel.slug],
  );

  const prefetchNextScene = useCallback(
    (idx: number) => {
      const nextScene = reel.scenes[idx + 1];
      if (!nextScene) return;
      const cacheKey = `${reel.slug}:${nextScene.id}`;
      if (prefetchedSetRef.current.has(cacheKey)) return;
      prefetchedSetRef.current.add(cacheKey);
      void fetchSceneAudioUrl(nextScene.id);
    },
    [fetchSceneAudioUrl, reel.scenes, reel.slug],
  );

  useEffect(() => {
    const map = audioBlobUrlsRef.current;
    return () => {
      stopLivelyPtBrSpeech();
      for (const url of Object.values(map)) {
        if (url) URL.revokeObjectURL(url);
      }
    };
  }, []);

  const advanceToNextScene = useCallback(() => {
    stopLivelyPtBrSpeech();
    setSceneIndex((prev) => {
      if (prev < reel.scenes.length - 1) {
        setSceneProgress(0);
        return prev + 1;
      }
      setIsPlaying(false);
      setHasEnded(true);
      setSceneProgress(1);
      onReelWatched?.();
      return prev;
    });
  }, [onReelWatched, reel.scenes.length]);

  // Synchronized studio neural voice playback + lively PT-BR fallback
  useEffect(() => {
    if (!hasStarted || hasEnded || masterVideoUrl) return;
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;
    let prefetchTimer: number | undefined;
    setAudioActiveForScene(false);
    setSceneProgress(0);
    stopLivelyPtBrSpeech();

    if (!isPlaying) {
      audio.pause();
      return;
    }

    if (isMuted) {
      audio.pause();
      return;
    }

    const startSpeechFallback = () => {
      if (cancelled) return;
      setAudioActiveForScene(true);
      speakLivelyPtBr(activeScene.narrationPtBr, {
        rate: playbackRate,
        onProgress: (frac) => {
          if (!cancelled) setSceneProgress(frac);
        },
        onEnd: () => {
          if (!cancelled) advanceToNextScene();
        },
        onUnavailable: () => {
          if (!cancelled) setAudioActiveForScene(false);
        },
      });
    };

    const runAudio = async () => {
      setAudioLoading(true);
      const url = await fetchSceneAudioUrl(activeScene.id);
      if (cancelled) return;
      setAudioLoading(false);

      if (!url) {
        startSpeechFallback();
        return;
      }

      audio.src = url;
      audio.playbackRate = playbackRate;
      audio.muted = false;
      audio.currentTime = 0;

      try {
        await audio.play();
        if (cancelled) return;
        setAudioActiveForScene(true);
        prefetchTimer = window.setTimeout(() => {
          if (!cancelled) prefetchNextScene(sceneIndex);
        }, 1200);
      } catch {
        if (!cancelled) {
          startSpeechFallback();
        }
      }
    };

    void runAudio();

    return () => {
      cancelled = true;
      if (prefetchTimer !== undefined) window.clearTimeout(prefetchTimer);
      audio.pause();
      stopLivelyPtBrSpeech();
    };
  }, [
    activeScene.id,
    activeScene.narrationPtBr,
    advanceToNextScene,
    fetchSceneAudioUrl,
    hasEnded,
    hasStarted,
    isMuted,
    isPlaying,
    masterVideoUrl,
    playbackRate,
    prefetchNextScene,
    sceneIndex,
  ]);

  // Fallback visual timer when muted or when audio is unavailable
  useEffect(() => {
    if (!hasStarted || !isPlaying || hasEnded || masterVideoUrl || audioActiveForScene) {
      return;
    }
    const durationMs = (activeScene.durationSec * 1000) / playbackRate;
    const startTs = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const frac = Math.min(1, (now - startTs) / durationMs);
      setSceneProgress(frac);
      if (frac >= 1) {
        advanceToNextScene();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    activeScene.durationSec,
    advanceToNextScene,
    audioActiveForScene,
    hasEnded,
    hasStarted,
    isPlaying,
    masterVideoUrl,
    playbackRate,
  ]);

  // Sync HTMLAudioElement playbackRate live
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const handleStart = useCallback(() => {
    setHasStarted(true);
    setHasEnded(false);
    setSceneIndex(0);
    setSceneProgress(0);
    setIsPlaying(true);
    onReelWatched?.();
  }, [onReelWatched]);

  const handleTogglePlay = useCallback(() => {
    if (!hasStarted || hasEnded) {
      handleStart();
      return;
    }
    setIsPlaying((prev) => {
      const next = !prev;
      if (!next) {
        audioRef.current?.pause();
        stopLivelyPtBrSpeech();
      }
      return next;
    });
  }, [handleStart, hasEnded, hasStarted]);

  const handleSelectScene = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(reel.scenes.length - 1, idx));
      stopLivelyPtBrSpeech();
      audioRef.current?.pause();
      setHasStarted(true);
      setHasEnded(false);
      setSceneIndex(clamped);
      setSceneProgress(0);
      setIsPlaying(true);
      onReelWatched?.();
    },
    [onReelWatched, reel.scenes.length],
  );

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        audioRef.current?.pause();
        stopLivelyPtBrSpeech();
        setAudioActiveForScene(false);
      }
      return next;
    });
  }, []);

  const elapsedSec =
    reel.scenes.slice(0, sceneIndex).reduce((acc, s) => acc + s.durationSec, 0) +
    activeScene.durationSec * sceneProgress;

  const kenBurns = getKenBurnsFrames(activeScene.cameraMotion);

  return (
    <div
      data-testid="driver-hero-welcome-reel"
      className="w-full space-y-3"
    >
      {/* Hidden audio element for cached Kore studio neural WAV */}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration && Number.isFinite(el.duration) && el.duration > 0) {
            setSceneProgress(Math.min(1, el.currentTime / el.duration));
          }
        }}
        onEnded={advanceToNextScene}
      />

      {/* MAIN 16:9 CINEMATIC PRESENTATION STAGE */}
      <div className="relative rounded-[22px] overflow-hidden bg-[#0E1626] border border-white/15 shadow-[0_28px_68px_-24px_rgba(2,6,23,0.75)]">
        {/* Top 5-Petal Luminous Seam */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #D71765 0%, #FEA917 25%, #FFBD0C 50%, #4EAD2B 75%, #00C2CB 100%)",
          }}
        />

        <div className="relative w-full aspect-[16/9] min-h-[260px] sm:min-h-[300px] overflow-hidden group">
          {/* Background 8K Driver Photograph with Smooth Compositor Ken Burns Motion */}
          <AnimatePresence mode="wait">
            <motion.img
              key={`${reel.slug}-${activeScene.id}`}
              src={heroImageUrl}
              alt={heroAlt}
              referrerPolicy="no-referrer"
              initial={shouldReduceMotion ? { opacity: 0.9 } : kenBurns.initial}
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : hasStarted && isPlaying
                    ? kenBurns.animate
                    : { scale: 1.02, x: "0%", y: "0%" }
              }
              transition={{ duration: activeScene.durationSec, ease: "linear" }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </AnimatePresence>

          {/* Measured Contrast Scrim Guaranteeing AAA Legibility Across All Frames */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,16,30,0.68) 0%, rgba(10,16,30,0.46) 40%, rgba(10,16,30,0.92) 100%)",
            }}
          />

          {/* Top Segmented Chapter Progress Track (4 Interactive Scenes) */}
          <div className="absolute top-3 left-3.5 right-3.5 z-20 flex items-center gap-1.5">
            {reel.scenes.map((scene, idx) => {
              const fillScale =
                idx < sceneIndex
                  ? 1
                  : idx === sceneIndex && hasStarted
                    ? hasEnded
                      ? 1
                      : sceneProgress
                    : 0;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  aria-label={`Ir para cena ${scene.sceneNumber}: ${scene.shortLabel}`}
                  className="flex-1 py-2 group/bar focus-visible:outline-none cursor-pointer"
                >
                  <span className="block h-[3px] w-full rounded-full bg-white/25 overflow-hidden">
                    <span
                      className="block h-full w-full origin-left rounded-full transition-transform duration-150"
                      style={{
                        backgroundColor: idx === sceneIndex ? "#FFBD0C" : "#00C2CB",
                        transform: `scaleX(${fillScale.toFixed(4)})`,
                      }}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* 1. INITIAL PLAY COVER OVERLAY */}
          {!hasStarted && (
            <div className="absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-6 pt-10">
              <div className="flex items-center justify-between gap-3 text-[11px] sm:text-xs text-slate-200/95">
                <span className="font-semibold tracking-wide text-[#5EEAD4]">
                  Apresentação Guiada · {reel.pillarLabelPt}
                </span>
                <span className="font-mono tabular-nums text-white/85 shrink-0">
                  4 cenas · {reel.durationLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={handleStart}
                data-testid="driver-welcome-reel-play"
                aria-label={`Assistir apresentação explicativa do driver ${reel.driverNamePt} com voz humanizada`}
                className="mx-auto my-auto flex flex-col items-center gap-3 text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C] rounded-2xl p-2"
              >
                <span className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full bg-white/95 text-[#162033] shadow-[0_18px_44px_-8px_rgba(0,0,0,0.55)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <Play className="w-7 h-7 fill-[#162033] translate-x-0.5" aria-hidden="true" />
                </span>
                <div className="space-y-1 max-w-md">
                  <p className="font-display text-sm sm:text-base font-bold text-white drop-shadow-sm">
                    Boas-vindas & Resumo Científico — {reel.driverNamePt}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-200/90">
                    Apresentação em slides com voz natural em português, legendas e transcrição
                  </p>
                </div>
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-200/90">
                <span>1. Boas-vindas · 2. Artigos científicos · 3. Como aprender · 4. NR-1</span>
                <span className="font-semibold text-[#FFBD0C]">Clique para iniciar</span>
              </div>
            </div>
          )}

          {/* 2. ACTIVE PLAYBACK SLIDE OVERLAY */}
          {hasStarted && !hasEnded && (
            <>
              {/* Scene Top Bar with Live Acoustic Equalizer */}
              <div className="absolute top-8 left-4 right-4 z-10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0 text-[11px] font-semibold text-white/95">
                  <span
                    aria-hidden="true"
                    className="inline-flex items-end gap-[2px] h-3.5 shrink-0"
                  >
                    {EQUALIZER_BARS.map((bar, i) => (
                      <motion.span
                        key={bar.color}
                        animate={
                          isPlaying && !isMuted && !shouldReduceMotion
                            ? { height: [bar.minH, bar.maxH, bar.minH] }
                            : { height: 4 }
                        }
                        transition={{
                          duration: bar.dur,
                          repeat: Infinity,
                          delay: i * 0.08,
                          ease: "easeInOut",
                        }}
                        className="w-[2.5px] rounded-full"
                        style={{ backgroundColor: bar.color }}
                      />
                    ))}
                  </span>
                  <span className="truncate">{activeScene.kicker}</span>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-white/80 shrink-0">
                  {audioLoading ? "Preparando áudio..." : `0${activeScene.sceneNumber} / 04`}
                </span>
              </div>

              {/* Center-Left Editorial Slide Headline + Scientific Highlight */}
              <div className="pointer-events-none absolute inset-x-4 sm:inset-x-6 top-16 bottom-24 z-10 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScene.id}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-xl space-y-2"
                  >
                    <p className="font-display text-lg sm:text-2xl font-bold text-white leading-tight [text-wrap:balance] drop-shadow-sm">
                      {activeScene.title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200/95">
                      <span
                        className="font-bold mr-2 tabular-nums"
                        style={{ color: "#FFBD0C" }}
                      >
                        {activeScene.highlightStat}
                      </span>
                      <span>{activeScene.highlightLabel}</span>
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Synchronized Live Captions */}
              {showCaptions && (
                <div className="pointer-events-none absolute inset-x-3 sm:inset-x-5 bottom-12 z-10 flex justify-center">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={`cap-${activeScene.id}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -2 }}
                      transition={{ duration: 0.2 }}
                      className="max-w-[96%] rounded-xl bg-[#0B1220]/84 backdrop-blur-md border border-white/10 px-3.5 py-2 text-center text-[11px] sm:text-[13px] font-medium leading-snug text-white shadow-lg"
                    >
                      {activeScene.narrationPtBr}
                    </motion.p>
                  </AnimatePresence>
                </div>
              )}

              {/* Bottom Studio Controls */}
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#090F1D]/95 via-[#090F1D]/75 to-transparent px-3 sm:px-4 pt-5 pb-2.5 flex items-center justify-between gap-2 text-white">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? "Pausar apresentação" : "Continuar apresentação"}
                    className="min-w-[36px] min-h-[36px] rounded-lg hover:bg-white/15 inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Play className="w-4 h-4 translate-x-0.5" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectScene(sceneIndex - 1)}
                    disabled={sceneIndex === 0}
                    aria-label="Cena anterior"
                    className="min-w-[34px] min-h-[36px] rounded-lg hover:bg-white/15 disabled:opacity-35 inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectScene(sceneIndex + 1)}
                    disabled={sceneIndex === reel.scenes.length - 1}
                    aria-label="Próxima cena"
                    className="min-w-[34px] min-h-[36px] rounded-lg hover:bg-white/15 disabled:opacity-35 inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? "Ativar narração" : "Silenciar narração"}
                    className="min-w-[34px] min-h-[36px] rounded-lg hover:bg-white/15 inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>

                  <span className="font-mono text-[11px] tabular-nums text-white/85 pl-1 hidden sm:inline">
                    {formatClock(elapsedSec)} / {formatClock(totalDurationSec)}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPlaybackRate((r) => (r === 1 ? 1.25 : 1))}
                    aria-label="Alternar velocidade de narração"
                    className="min-h-[32px] px-2 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold tabular-nums inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Gauge className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{playbackRate}x</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCaptions((v) => !v)}
                    aria-pressed={showCaptions}
                    className={`min-h-[32px] px-2 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                      showCaptions
                        ? "bg-[#FFBD0C] text-[#162033]"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    <Subtitles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Legendas</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* 3. LUMINOUS END-CARD OVERLAY */}
          <AnimatePresence>
            {hasEnded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-5 bg-[#0C1426]/90 backdrop-blur-md text-white space-y-4"
              >
                <p className="text-xs font-semibold text-[#5EEAD4]">
                  Apresentação concluída · {reel.driverNamePt}
                </p>
                <p className="font-display text-lg sm:text-xl font-bold leading-snug max-w-md [text-wrap:balance]">
                  Pronto para aplicar a ciência de {reel.driverNamePt} na prática?
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={onStartPractices}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#162033] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Explorar Práticas Recomendadas</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleStart}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Assistir novamente</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Clean Frame Footer: Chapter Selector + Interactive Transcript Toggle */}
        <div className="px-3.5 sm:px-4 py-2.5 bg-[#121C30] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {reel.scenes.map((scene, idx) => {
              const isActive = hasStarted && idx === sceneIndex && !hasEnded;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "text-slate-300/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  0{scene.sceneNumber}. {scene.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            aria-expanded={showTranscript}
            data-testid="driver-welcome-transcript-toggle"
            className="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#5EEAD4] hover:bg-white/10 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showTranscript ? "Ocultar transcrição" : "Transcrição"}</span>
          </button>
        </div>
      </div>

      {/* EXPANDABLE INTERACTIVE TRANSCRIPT PANEL (Click any scene to jump directly) */}
      <AnimatePresence>
        {showTranscript && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            data-testid="driver-welcome-transcript-panel"
            className="rounded-2xl border border-white/15 bg-slate-950/90 backdrop-blur-md p-4 space-y-2.5 text-slate-200"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
              <span className="font-semibold text-white">
                Transcrição completa · Clique em uma cena para ouvir a partir dela
              </span>
              <span className="font-mono tabular-nums">{reel.durationLabel}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {reel.scenes.map((scene, idx) => {
                const active = hasStarted && idx === sceneIndex && !hasEnded;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => handleSelectScene(idx)}
                    className={`text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                      active
                        ? "border-[#00C2CB] bg-[#00C2CB]/10 text-white"
                        : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-slate-300"
                    }`}
                  >
                    <p className="text-[11px] font-semibold text-[#FFBD0C] mb-1">
                      0{scene.sceneNumber}. {scene.shortLabel} · {scene.durationSec}s
                    </p>
                    <p className="text-xs leading-relaxed">{scene.narrationPtBr}</p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
