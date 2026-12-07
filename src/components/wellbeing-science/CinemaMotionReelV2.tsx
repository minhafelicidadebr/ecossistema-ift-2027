import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Gauge,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Subtitles,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  MODULE_CINEMA_DECKS,
  type CinemaDeckId,
  type CinemaImageKey,
} from "@/lib/wellbeing-science/moduleCinemaStoryboards";
import DeckGoogleFlowModal from "@/components/wellbeing-science/DeckGoogleFlowModal";
import {
  fetchStudioWavOrFallback,
  speakLivelyPtBr,
  stopLivelyPtBrSpeech,
} from "@/lib/audio/ptBrVoiceEngine";

import mod1TrailerAlgoritmo from "@/assets/images/mod1_trailer_algoritmo_1796506637735.jpg";
import mod1TrailerMiswanting from "@/assets/images/mod1_trailer_miswanting_1796506640378.jpg";
import mod1TrailerGijoeAcao from "@/assets/images/mod1_trailer_gijoe_acao_1796506642368.jpg";
import mod1WelcomeEstudioClaro from "@/assets/images/mod1_welcome_estudioclaro_1796506643857.jpg";
import mod1WelcomePrismaClaro from "@/assets/images/mod1_welcome_prismaclaro_1796506645325.jpg";
import mod1WelcomeJornadaJovem from "@/assets/images/mod1_welcome_jornadajovem_1796506647075.jpg";
import reelCena2Neuro from "@/assets/images/reel_cena2_neuroplasticidade_1796505844778.jpg";
import reelCena4Jovens from "@/assets/images/reel_cena4_jovens_app_1796505846309.jpg";
import escolasReelDiretora from "@/assets/images/escolas_reel_diretora_abertura_1796511467817.jpg";
import escolasReelProfessores from "@/assets/images/escolas_reel_professores_roda_1796511469102.jpg";
import escolasReelNr1Ciencia from "@/assets/images/escolas_reel_nr1_ciencia_1796511469614.jpg";
import escolasPilotoCapa from "@/assets/images/escolas_piloto_convite_capa_1796511471753.jpg";
import escolasPilotoPalestra from "@/assets/images/escolas_piloto_palestra_mentoria_1796511472499.jpg";
import escolasPilotoUnida from "@/assets/images/escolas_piloto_escola_unida_1796511473970.jpg";

const IMAGE_REGISTRY: Record<CinemaImageKey, string> = {
  mod1_trailer_algoritmo: mod1TrailerAlgoritmo,
  mod1_trailer_miswanting: mod1TrailerMiswanting,
  mod1_trailer_gijoe_acao: mod1TrailerGijoeAcao,
  mod1_welcome_estudioclaro: mod1WelcomeEstudioClaro,
  mod1_welcome_prismaclaro: mod1WelcomePrismaClaro,
  mod1_welcome_jornadajovem: mod1WelcomeJornadaJovem,
  reel_cena2_neuroplasticidade: reelCena2Neuro,
  reel_cena4_jovens_app: reelCena4Jovens,
  escolas_reel_diretora_abertura: escolasReelDiretora,
  escolas_reel_professores_roda: escolasReelProfessores,
  escolas_reel_nr1_ciencia: escolasReelNr1Ciencia,
  escolas_piloto_convite_capa: escolasPilotoCapa,
  escolas_piloto_palestra_mentoria: escolasPilotoPalestra,
  escolas_piloto_escola_unida: escolasPilotoUnida,
};

const EQUALIZER_BARS = [
  { color: "#00C2CB", minH: 4, maxH: 13, dur: 0.55 },
  { color: "#4EAD2B", minH: 5, maxH: 15, dur: 0.44 },
  { color: "#FFBD0C", minH: 4, maxH: 14, dur: 0.62 },
  { color: "#FEA917", minH: 5, maxH: 12, dur: 0.48 },
  { color: "#D71765", minH: 4, maxH: 15, dur: 0.52 },
] as const;

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface CinemaMotionReelV2Props {
  deckId: CinemaDeckId;
  /** Compact variant tuned for modals (tighter footer & chapter strip) */
  compact?: boolean;
  /** Optional plug-and-play MP4 URL once rendered in Google Flow */
  masterVideoUrl?: string;
  /** Primary action callback on the luminous End-Card */
  onPrimaryAction?: () => void;
  /** Optional React Router route for End-Card primary CTA if no callback provided */
  primaryActionTo?: string;
}

export default function CinemaMotionReelV2({
  deckId,
  compact = false,
  masterVideoUrl,
  onPrimaryAction,
  primaryActionTo,
}: CinemaMotionReelV2Props) {
  const deck = MODULE_CINEMA_DECKS[deckId];
  const shouldReduceMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement | null>(null);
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
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25>(1);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioActiveForScene, setAudioActiveForScene] = useState(false);
  const [scriptModalOpen, setScriptModalOpen] = useState(false);

  const activeScene = deck.scenes[sceneIndex] ?? deck.scenes[0];
  const coverImage = IMAGE_REGISTRY[deck.scenes[0].imageKey];
  const currentImage = hasStarted ? IMAGE_REGISTRY[activeScene.imageKey] : coverImage;

  // Reset cleanly if deckId changes
  useEffect(() => {
    setHasStarted(false);
    setIsPlaying(false);
    setHasEnded(false);
    setSceneIndex(0);
    setSceneProgress(0);
    setAudioActiveForScene(false);
    stopLivelyPtBrSpeech();
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [deckId]);

  const fetchSceneAudioUrl = useCallback(
    async (sceneId: string): Promise<string | null> => {
      const cacheKey = `${deckId}:${sceneId}`;
      const existing = audioBlobUrlsRef.current[cacheKey];
      if (existing) return existing;

      const url = await fetchStudioWavOrFallback(
        `/api/wellbeing-reel/decks/${deckId}/scene-audio/${sceneId}`,
      );
      if (url) {
        audioBlobUrlsRef.current[cacheKey] = url;
      }
      return url;
    },
    [deckId],
  );

  const prefetchNextScene = useCallback(
    (idx: number) => {
      const nextScene = deck.scenes[idx + 1];
      if (!nextScene) return;
      const cacheKey = `${deckId}:${nextScene.id}`;
      if (prefetchedSetRef.current.has(cacheKey)) return;
      prefetchedSetRef.current.add(cacheKey);
      void fetchSceneAudioUrl(nextScene.id);
    },
    [deck.scenes, deckId, fetchSceneAudioUrl],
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
      if (prev < deck.scenes.length - 1) {
        setSceneProgress(0);
        return prev + 1;
      }
      setIsPlaying(false);
      setHasEnded(true);
      setSceneProgress(1);
      return prev;
    });
  }, [deck.scenes.length]);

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

    setAudioLoading(true);
    void fetchSceneAudioUrl(activeScene.id).then((url) => {
      if (cancelled) return;
      setAudioLoading(false);

      if (!url || !audioRef.current) {
        setAudioActiveForScene(false);
        // Voz PT-BR natural e envolvente sincronizada (sem câmera lenta e sem falhas)
        speakLivelyPtBr(activeScene.narrationPtBr, {
          rate: playbackRate,
          onEnd: () => {
            if (!cancelled) {
              advanceToNextScene();
            }
          },
        });
        return;
      }

      audioRef.current.src = url;
      audioRef.current.muted = isMuted;
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.currentTime = 0;
      void audioRef.current
        .play()
        .then(() => {
          if (!cancelled) {
            setAudioActiveForScene(true);
            prefetchTimer = window.setTimeout(() => {
              if (!cancelled) prefetchNextScene(sceneIndex);
            }, 1400);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setAudioActiveForScene(false);
            speakLivelyPtBr(activeScene.narrationPtBr, {
              rate: playbackRate,
              onEnd: () => {
                if (!cancelled) advanceToNextScene();
              },
            });
          }
        });
    });

    return () => {
      cancelled = true;
      if (prefetchTimer) window.clearTimeout(prefetchTimer);
      stopLivelyPtBrSpeech();
      audio.pause();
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

  useEffect(() => {
    if (isMuted) stopLivelyPtBrSpeech();
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
      audioRef.current.playbackRate = playbackRate;
    }
  }, [isMuted, playbackRate]);

  // Smooth visual timer fallback when muted or using browser speech fallback
  useEffect(() => {
    if (!hasStarted || !isPlaying || hasEnded || audioActiveForScene || masterVideoUrl) return;
    const durationMs = (activeScene.durationSec * 1000) / playbackRate;
    const stepMs = 75;
    const increment = stepMs / durationMs;

    const interval = window.setInterval(() => {
      setSceneProgress((prev) => {
        const next = prev + increment;
        if (next >= 1) {
          window.clearInterval(interval);
          advanceToNextScene();
          return 1;
        }
        return next;
      });
    }, stepMs);

    return () => window.clearInterval(interval);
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

  const handleStart = () => {
    setHasStarted(true);
    setHasEnded(false);
    setSceneIndex(0);
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (!hasStarted || hasEnded) {
      handleStart();
      return;
    }
    setIsPlaying((prev) => {
      const next = !prev;
      if (!next) {
        stopLivelyPtBrSpeech();
      }
      if (audioRef.current && audioActiveForScene) {
        if (next) {
          void audioRef.current.play().catch(() => undefined);
        } else {
          audioRef.current.pause();
        }
      }
      return next;
    });
  };

  const handleJumpToScene = (idx: number) => {
    const clamped = Math.max(0, Math.min(deck.scenes.length - 1, idx));
    stopLivelyPtBrSpeech();
    setHasStarted(true);
    setHasEnded(false);
    setSceneIndex(clamped);
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const handleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    } else if (el.requestFullscreen) {
      void el.requestFullscreen().catch(() => undefined);
    }
  };

  const elapsedSeconds = Math.min(
    deck.totalSeconds,
    activeScene.startSec + sceneProgress * activeScene.durationSec,
  );

  return (
    <div className="w-full">
      {/* Outer Luminous Solar Prism Rim */}
      <div
        className="rounded-[26px] p-[1.5px] shadow-[0_24px_60px_-20px_rgba(194,65,12,0.22),0_12px_30px_-14px_rgba(11,110,117,0.18)]"
        style={{
          background:
            "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
        }}
      >
        <div
          ref={stageRef}
          className="relative rounded-[24.5px] overflow-hidden bg-[#FFFDF8] dark:bg-[#171F30]"
        >
          {/* Hidden Cached Studio Voice Engine */}
          <audio
            ref={audioRef}
            preload="none"
            onTimeUpdate={(e) => {
              const el = e.currentTarget;
              if (el.duration && Number.isFinite(el.duration) && el.duration > 0) {
                setSceneProgress(Math.min(1, el.currentTime / el.duration));
              }
            }}
            onEnded={() => {
              setAudioActiveForScene(false);
              advanceToNextScene();
            }}
            onError={() => {
              setAudioActiveForScene(false);
              setAudioLoading(false);
            }}
          />

          {/* 16:9 / 16:10 Cinema Stage */}
          <div
            className={`relative w-full overflow-hidden bg-[#162033] select-none ${
              compact ? "aspect-video" : "aspect-[16/10] sm:aspect-video"
            }`}
          >
            {masterVideoUrl && hasStarted ? (
              <video
                src={masterVideoUrl}
                poster={coverImage}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                {/* ROCK-SOLID ALWAYS-VISIBLE BASE COVER / FALLBACK FRAME (guarantees zero blank frame on load!) */}
                <img
                  src={currentImage}
                  alt={hasStarted ? activeScene.imageAlt : deck.scenes[0].imageAlt}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  loading="eager"
                />

                {/* ZERO-FLASH OPTICAL CROSS-DISSOLVE + KEN BURNS LAYER WHEN PLAYING */}
                {hasStarted && (
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.div
                      key={activeScene.id}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                      transition={{ duration: 0.7, ease: "easeInOut" }}
                      className="absolute inset-0"
                    >
                      <motion.img
                        src={IMAGE_REGISTRY[activeScene.imageKey]}
                        alt={activeScene.imageAlt}
                        initial={
                          !shouldReduceMotion
                            ? {
                                scale: activeScene.cameraMotion.fromScale,
                                x: activeScene.cameraMotion.fromX,
                                y: activeScene.cameraMotion.fromY,
                              }
                            : { scale: 1, x: "0%", y: "0%" }
                        }
                        animate={
                          isPlaying && !shouldReduceMotion
                            ? {
                                scale: activeScene.cameraMotion.toScale,
                                x: activeScene.cameraMotion.toX,
                                y: activeScene.cameraMotion.toY,
                              }
                            : undefined
                        }
                        transition={{
                          duration: activeScene.durationSec / playbackRate,
                          ease: "linear",
                        }}
                        className="w-full h-full object-cover object-center"
                        loading="eager"
                      />
                    </motion.div>
                  </AnimatePresence>
                )}

                {/* Delicate Optical Prism Light-Leak Sweep on Scene Transitions */}
                {hasStarted && !hasEnded && !shouldReduceMotion && (
                  <motion.div
                    key={`flare-${activeScene.id}`}
                    initial={{ x: "-115%", opacity: 0.55 }}
                    animate={{ x: "145%", opacity: 0 }}
                    transition={{ duration: 0.95, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 z-10"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent 0%, rgba(255,189,12,0.28) 38%, rgba(255,255,255,0.45) 55%, rgba(0,194,203,0.24) 76%, transparent 100%)",
                    }}
                    aria-hidden="true"
                  />
                )}

                {/* Crisp Bottom Contrast Feather (explicit CSS gradient so Tailwind v3 never strips it!) */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(16,24,40,0.82) 0%, rgba(16,24,40,0.22) 42%, rgba(16,24,40,0.08) 100%)",
                  }}
                  aria-hidden="true"
                />

                {/* ================= STATE 1: LUMINOUS PRESTIGE COVER ================= */}
                {!hasStarted && (
                  <button
                    type="button"
                    onClick={handleStart}
                    aria-label={`${deck.coverTitle} — Assistir apresentação (${deck.durationLabel})`}
                    className="group absolute inset-0 z-20 flex flex-col items-center justify-center p-4 sm:p-5 text-white cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
                  >
                    {/* Top-Left Luminous Frosted Studio Badge */}
                    <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 text-[#162033] shadow-md backdrop-blur-md">
                      <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                        <span className="w-[3px] h-1.5 rounded-full bg-[#00C2CB]" />
                        <span className="w-[3px] h-2 rounded-full bg-[#4EAD2B]" />
                        <span className="w-[3px] h-2.5 rounded-full bg-[#FFBD0C]" />
                        <span className="w-[3px] h-3 rounded-full bg-[#D71765]" />
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em]">
                        {deck.badgeLabel}
                      </span>
                    </div>

                    {/* Center Crisp White Play Button with Radiant Solar Pulse Ring */}
                    <div className="relative flex items-center justify-center">
                      {!shouldReduceMotion && (
                        <motion.span
                          animate={{ scale: [1, 1.24, 1], opacity: [0.55, 0, 0.55] }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute inset-0 rounded-full bg-white/70"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-white/95 group-hover:bg-white group-hover:scale-105 text-[#162033] flex items-center justify-center shadow-[0_14px_38px_rgba(16,24,40,0.34)] transition-all duration-300">
                        <Play className="w-7 h-7 fill-current ml-1" aria-hidden="true" />
                      </span>
                    </div>

                    <span className="mt-3 px-3.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-md text-xs sm:text-[13px] font-bold tracking-wide text-white border border-white/25 shadow-md">
                      Assistir apresentação · {deck.durationLabel}
                    </span>

                    {/* Bottom Left Headline + Bottom Right Duration */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-4 text-left">
                      <div>
                        <p className="font-display font-bold text-base sm:text-lg text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                          {deck.coverTitle}
                        </p>
                        <p className="text-xs text-white/90 mt-0.5 leading-snug drop-shadow-sm">
                          {deck.coverSubtitle}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-bold text-white shrink-0 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-sm">
                        {deck.durationLabel}
                      </span>
                    </div>
                  </button>
                )}

                {/* ================= STATE 2: ACTIVE CINEMA MOTION-REEL V2.0 ================= */}
                {hasStarted && !hasEnded && (
                  <>
                    {/* Top Row: Luminous Frosted Motion-Design Card + Optional Comparison */}
                    <div className="absolute inset-x-0 top-0 z-20 p-3 sm:p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 pointer-events-none">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`card-${activeScene.id}`}
                          initial={
                            shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.96 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.38, ease: "easeOut" }}
                          className="rounded-2xl bg-white/95 dark:bg-[#151E30]/95 backdrop-blur-md border border-white/80 dark:border-white/15 px-3.5 py-2.5 text-[#162033] dark:text-white max-w-[88%] sm:max-w-[66%] shadow-[0_14px_30px_-10px_rgba(16,24,40,0.28)] overflow-hidden relative"
                        >
                          <span
                            className="absolute inset-y-0 left-0 w-1"
                            style={{ backgroundColor: activeScene.accentHex }}
                            aria-hidden="true"
                          />

                          <div className="pl-1.5 space-y-1">
                            <div className="flex items-center justify-between gap-3">
                              <span
                                className="text-[10px] font-extrabold uppercase tracking-[0.14em]"
                                style={{ color: activeScene.accentHex }}
                              >
                                {activeScene.sceneNumber}/{String(deck.scenes.length).padStart(2, "0")} ·{" "}
                                {activeScene.kickerTag}
                              </span>

                              <span
                                className="inline-flex items-end gap-[2px] h-3.5 shrink-0"
                                aria-hidden="true"
                              >
                                {EQUALIZER_BARS.map((bar, idx) => (
                                  <motion.span
                                    key={idx}
                                    className="w-[3px] rounded-full"
                                    style={{ backgroundColor: bar.color }}
                                    animate={
                                      isPlaying && !isMuted && !shouldReduceMotion
                                        ? { height: [bar.minH, bar.maxH, bar.minH + 2, bar.maxH - 2] }
                                        : { height: bar.minH }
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
                            </div>

                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <span
                                className="font-display font-extrabold text-lg sm:text-xl leading-none tracking-tight tabular-nums"
                                style={{ color: activeScene.accentHex }}
                              >
                                {activeScene.bigStat}
                              </span>
                              <span className="text-[11px] sm:text-xs font-bold text-[#162033] dark:text-white leading-snug">
                                {activeScene.statLabel}
                              </span>
                            </div>

                            <p className="text-[10.5px] font-medium text-[#475569] dark:text-slate-300 leading-snug">
                              {activeScene.microHook}
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>

                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        {audioLoading && !isMuted && (
                          <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#0B6E75] text-[10px] font-bold shadow-sm border border-[#E4DDD0]">
                            Preparando voz PT-BR...
                          </span>
                        )}

                        <AnimatePresence mode="wait">
                          {activeScene.comparison && !compact && (
                            <motion.div
                              key={`cmp-${activeScene.id}`}
                              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 14 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 10 }}
                              transition={{ duration: 0.45, delay: 0.35 }}
                              className="hidden sm:block w-52 rounded-2xl bg-white/95 dark:bg-[#151E30]/95 backdrop-blur-md border border-white/80 dark:border-white/15 p-3 text-[#162033] dark:text-white shadow-lg space-y-2"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-[10px] font-bold">
                                  <span>{activeScene.comparison.leftLabel}</span>
                                  <span className="font-mono">{activeScene.comparison.leftPercent}%</span>
                                </div>
                                <div className="h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-700 overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${activeScene.comparison.leftPercent}%` }}
                                    transition={{ duration: 1.0, delay: 0.5, ease: "easeOut" }}
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: activeScene.comparison.leftColor }}
                                  />
                                </div>
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-[10px] font-bold">
                                  <span>{activeScene.comparison.rightLabel}</span>
                                  <span className="font-mono">{activeScene.comparison.rightPercent}%</span>
                                </div>
                                <div className="h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-700 overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${activeScene.comparison.rightPercent}%` }}
                                    transition={{ duration: 1.0, delay: 0.85, ease: "easeOut" }}
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: activeScene.comparison.rightColor }}
                                  />
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Center Clickable Play/Pause Stage Surface */}
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? "Pausar vídeo" : "Retomar vídeo"}
                      className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer bg-transparent"
                    >
                      {!isPlaying && (
                        <span className="w-14 h-14 rounded-full bg-white/95 text-[#162033] flex items-center justify-center shadow-xl">
                          <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      )}
                    </button>

                    {/* Broadcast Synced Subtitles + Multi-Scene Scrubber + Transport Row */}
                    <div
                      className="absolute inset-x-0 bottom-0 z-20 px-3.5 sm:px-4 pb-3 pt-6 space-y-2"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(13,21,36,0.92) 0%, rgba(13,21,36,0.68) 65%, transparent 100%)",
                      }}
                    >
                      {showCaptions && (
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={`sub-${activeScene.id}`}
                            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                            transition={{ duration: 0.24 }}
                            className="text-xs sm:text-[13px] font-medium text-white leading-snug text-center max-w-xl mx-auto px-3 py-1.5 rounded-xl bg-slate-950/75 backdrop-blur-sm border border-white/15"
                          >
                            {activeScene.narrationPtBr}
                          </motion.p>
                        </AnimatePresence>
                      )}

                      {/* Segmented Storyboard Timeline */}
                      <div
                        className="grid gap-1.5"
                        style={{ gridTemplateColumns: `repeat(${deck.scenes.length}, minmax(0, 1fr))` }}
                        role="group"
                        aria-label="Linha do tempo interativa das cenas"
                      >
                        {deck.scenes.map((scene, idx) => {
                          const fillPercent =
                            idx < sceneIndex
                              ? 100
                              : idx === sceneIndex
                                ? Math.round(sceneProgress * 100)
                                : 0;
                          return (
                            <button
                              key={scene.id}
                              type="button"
                              onClick={() => handleJumpToScene(idx)}
                              title={`Cena ${scene.sceneNumber}: ${scene.title}`}
                              aria-label={`Ir para cena ${scene.sceneNumber}: ${scene.title}`}
                              className="group py-1 cursor-pointer focus-visible:outline-none"
                            >
                              <span className="block h-1.5 w-full rounded-full bg-white/25 overflow-hidden group-hover:h-2 transition-all">
                                <span
                                  className="block h-full rounded-full transition-[width] duration-100"
                                  style={{
                                    width: `${fillPercent}%`,
                                    backgroundColor: scene.accentHex,
                                  }}
                                />
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Transport Controls */}
                      <div className="flex items-center justify-between gap-2 text-white">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={handleTogglePlay}
                            aria-label={isPlaying ? "Pausar" : "Reproduzir"}
                            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            {isPlaying ? (
                              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleJumpToScene(sceneIndex - 1)}
                            disabled={sceneIndex === 0}
                            aria-label="Cena anterior"
                            className="w-7 h-8 rounded-lg hover:bg-white/15 disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleJumpToScene(sceneIndex + 1)}
                            disabled={sceneIndex === deck.scenes.length - 1}
                            aria-label="Próxima cena"
                            className="w-7 h-8 rounded-lg hover:bg-white/15 disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <span className="font-mono text-[11px] text-white/90 ml-1 tabular-nums">
                            {formatClock(elapsedSeconds)} / {deck.durationLabel}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setPlaybackRate((r) => (r === 1 ? 1.25 : 1))}
                            title="Alternar velocidade (1x / 1.25x)"
                            aria-label={`Velocidade atual ${playbackRate}x. Clique para alternar`}
                            className="h-8 px-2 rounded-lg bg-white/15 hover:bg-white/25 text-[10px] font-mono font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <Gauge className="w-3 h-3" aria-hidden="true" />
                            <span>{playbackRate}x</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setIsMuted((m) => !m)}
                            aria-label={isMuted ? "Ativar áudio" : "Silenciar áudio"}
                            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            {isMuted ? (
                              <VolumeX className="w-3.5 h-3.5 text-[#FFBD0C]" aria-hidden="true" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowCaptions((c) => !c)}
                            aria-label={showCaptions ? "Ocultar legendas" : "Mostrar legendas"}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                              showCaptions
                                ? "bg-[#FFBD0C] text-[#162033]"
                                : "bg-white/15 hover:bg-white/25 text-white"
                            }`}
                          >
                            <Subtitles className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={handleFullscreen}
                            aria-label="Tela cheia"
                            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* ================= STATE 3: LUMINOUS SOLAR PRISM END-CARD ================= */}
                {hasEnded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 z-30 bg-gradient-to-br from-white/95 via-[#FFFDF6]/95 to-[#EFFCFC]/95 dark:from-[#131C2E]/95 dark:via-[#162136]/95 dark:to-[#11262E]/95 backdrop-blur-lg p-5 sm:p-6 flex flex-col items-center justify-center text-center"
                  >
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B6E75] dark:text-[#2DD4BF] mb-1.5">
                      <Sparkles className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                      <span>{deck.endCardEyebrow}</span>
                    </div>

                    <h4 className="font-display font-bold text-lg sm:text-2xl text-[#162033] dark:text-white max-w-md leading-snug">
                      {deck.endCardHeadline}
                    </h4>

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                      {onPrimaryAction ? (
                        <button
                          type="button"
                          onClick={onPrimaryAction}
                          className="min-h-[42px] px-5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
                        >
                          <span>{deck.endCardPrimaryLabel}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      ) : primaryActionTo ? (
                        <Link
                          to={primaryActionTo}
                          className="min-h-[42px] px-5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-md transition-colors"
                        >
                          <span>{deck.endCardPrimaryLabel}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      ) : null}

                      <button
                        type="button"
                        onClick={handleStart}
                        className="min-h-[42px] px-4 rounded-xl bg-white dark:bg-white/10 hover:bg-[#F5F0E4] dark:hover:bg-white/20 text-[#162033] dark:text-white border border-[#E4DDD0] dark:border-white/20 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{deck.endCardSecondaryLabel}</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </div>

          {/* Interactive Chapter Jump Rail */}
          <div className="px-3.5 sm:px-4 pt-2.5 pb-1.5 bg-[#FFFDF8] dark:bg-[#171F30] border-t border-[#EFE8DA] dark:border-[#242D3F] flex items-center gap-1.5 overflow-x-auto">
            {deck.scenes.map((scene, idx) => {
              const isCurrent = hasStarted && !hasEnded && idx === sceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleJumpToScene(idx)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    isCurrent
                      ? "text-white shadow-xs"
                      : "bg-[#F5F0E6] dark:bg-[#1F2A40] text-[#475569] dark:text-slate-300 hover:bg-[#EAE2D3] dark:hover:bg-[#273552] hover:text-[#162033] dark:hover:text-white"
                  }`}
                  style={isCurrent ? { backgroundColor: scene.accentHex } : undefined}
                >
                  <span className="font-mono text-[10px] opacity-80">{scene.sceneNumber}</span>
                  <span>{scene.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Warm Cream Metadata Strip — Roteiro Google Flow placed safely left of floating Sra. AlegrIA */}
          <div className="px-3.5 sm:px-4 py-2.5 bg-[#FFFDF8] dark:bg-[#171F30] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-bold text-[#162033] dark:text-white text-[12px]">
                {deck.footerTitle}
              </span>
              <button
                type="button"
                onClick={() => setScriptModalOpen(true)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline cursor-pointer"
              >
                <Clapperboard className="w-3 h-3" aria-hidden="true" />
                <span>Roteiro Google Flow</span>
              </button>
            </div>

            <span className="text-[11px] font-medium text-[#5B6475] dark:text-slate-300">
              Áudio PT-BR · Legendas · {deck.durationLabel}
            </span>
          </div>

          {/* Signature Continuous 5-Petal Institute Rainbow Bottom Hairline */}
          <div
            className="h-1 w-full"
            style={{
              background:
                "linear-gradient(90deg, #D71765 0%, #FEA917 26%, #FFBD0C 50%, #4EAD2B 74%, #00C2CB 100%)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      <DeckGoogleFlowModal
        deck={deck}
        open={scriptModalOpen}
        onClose={() => setScriptModalOpen(false)}
      />
    </div>
  );
}
