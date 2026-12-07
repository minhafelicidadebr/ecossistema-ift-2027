import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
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
  WELLBEING_REEL_DURATION_LABEL,
  WELLBEING_REEL_SCENES,
  WELLBEING_REEL_TOTAL_SECONDS,
  type WellbeingReelSceneId,
} from "@/lib/wellbeing-science/wellbeingReelStoryboard";
import GoogleFlowScriptModal from "@/components/wellbeing-science/GoogleFlowScriptModal";
import {
  fetchStudioWavOrFallback,
  speakLivelyPtBr,
  stopLivelyPtBrSpeech,
} from "@/lib/audio/ptBrVoiceEngine";

import cena1Img from "@/assets/images/reel_cena1_apresentadora_1796505845425.jpg";
import cena2Img from "@/assets/images/reel_cena2_neuroplasticidade_1796505844778.jpg";
import cena3Img from "@/assets/images/ciencia_crise_esperanca_studio_1796504133246.jpg";
import cena4Img from "@/assets/images/reel_cena4_jovens_app_1796505846309.jpg";
import cena5Img from "@/assets/images/proposito_manifesto_hero_1796504135556.jpg";
import cena6Img from "@/assets/images/reel_cena6_convite_coletivo_1796505847134.jpg";

const SCENE_IMAGES: Record<WellbeingReelSceneId, string> = {
  "cena-01": cena1Img,
  "cena-02": cena2Img,
  "cena-03": cena3Img,
  "cena-04": cena4Img,
  "cena-05": cena5Img,
  "cena-06": cena6Img,
};

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface WellbeingCinemaReelCardProps {
  /** Optional plug-and-play MP4 URL once rendered in Google Flow */
  masterVideoUrl?: string;
}

export default function WellbeingCinemaReelCard({
  masterVideoUrl,
}: WellbeingCinemaReelCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioBlobUrlsRef = useRef<Partial<Record<WellbeingReelSceneId, string>>>({});
  const prefetchedSetRef = useRef<Set<WellbeingReelSceneId>>(new Set());

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0); // 0..1 within active scene
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioActiveForScene, setAudioActiveForScene] = useState(false);
  const [scriptModalOpen, setScriptModalOpen] = useState(false);

  const activeScene = WELLBEING_REEL_SCENES[sceneIndex] ?? WELLBEING_REEL_SCENES[0];

  // Fetch and cache a scene WAV as an object URL in the browser
  const fetchSceneAudioUrl = useCallback(async (sceneId: WellbeingReelSceneId): Promise<string | null> => {
    const existing = audioBlobUrlsRef.current[sceneId];
    if (existing) return existing;

    const url = await fetchStudioWavOrFallback(`/api/wellbeing-reel/scene-audio/${sceneId}`);
    if (url) {
      audioBlobUrlsRef.current[sceneId] = url;
    }
    return url;
  }, []);

  // Background prefetch of next scene audio so transitions are instant
  const prefetchNextScene = useCallback(
    (idx: number) => {
      const nextScene = WELLBEING_REEL_SCENES[idx + 1];
      if (!nextScene || prefetchedSetRef.current.has(nextScene.id)) return;
      prefetchedSetRef.current.add(nextScene.id);
      void fetchSceneAudioUrl(nextScene.id);
    },
    [fetchSceneAudioUrl],
  );

  // Cleanup object URLs & speech on unmount
  useEffect(() => {
    const urlsMap = audioBlobUrlsRef.current;
    return () => {
      stopLivelyPtBrSpeech();
      for (const url of Object.values(urlsMap)) {
        if (url) URL.revokeObjectURL(url);
      }
    };
  }, []);

  const advanceToNextScene = useCallback(() => {
    stopLivelyPtBrSpeech();
    setSceneIndex((prev) => {
      if (prev < WELLBEING_REEL_SCENES.length - 1) {
        setSceneProgress(0);
        return prev + 1;
      }
      setIsPlaying(false);
      setHasEnded(true);
      setSceneProgress(1);
      return prev;
    });
  }, []);

  // Load & play TTS audio whenever active scene changes while playing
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
        speakLivelyPtBr(activeScene.narrationPtBr, {
          rate: 1,
          onEnd: () => {
            if (!cancelled) advanceToNextScene();
          },
        });
        return;
      }
      audioRef.current.src = url;
      audioRef.current.muted = isMuted;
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
              rate: 1,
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
    prefetchNextScene,
    sceneIndex,
  ]);

  // Sync mute state cleanly without restarting playback unnecessarily
  useEffect(() => {
    if (isMuted) stopLivelyPtBrSpeech();
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Fallback smooth visual timer when muted or while waiting / if TTS unavailable
  useEffect(() => {
    if (!hasStarted || !isPlaying || hasEnded || audioActiveForScene || masterVideoUrl) return;

    const durationMs = activeScene.durationSec * 1000;
    const stepMs = 80;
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
      if (!next) stopLivelyPtBrSpeech();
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
    const clamped = Math.max(0, Math.min(WELLBEING_REEL_SCENES.length - 1, idx));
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
    WELLBEING_REEL_TOTAL_SECONDS,
    activeScene.startSec + sceneProgress * activeScene.durationSec,
  );

  return (
    <div className="w-full">
      {/* Iconic Card Matching FreeSolutionsVideoFrame Reference Design */}
      <div
        ref={stageRef}
        className="relative rounded-3xl overflow-hidden bg-[#FAF6EE] dark:bg-[#171F30] border border-[#E4DDD0] dark:border-[#273043] shadow-[0_22px_54px_-18px_rgba(22,32,51,0.22)]"
      >
        {/* Hidden Real Narration Audio Engine */}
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

        {/* 16:9 Cinema Stage */}
        <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden bg-[#0E1624] select-none">
          {masterVideoUrl && hasStarted ? (
            <video
              src={masterVideoUrl}
              poster={cena1Img}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              {/* Rock-solid always-mounted base image */}
              <img
                src={hasStarted ? SCENE_IMAGES[activeScene.id] : cena1Img}
                alt={
                  hasStarted
                    ? `${activeScene.title} — cena ${activeScene.sceneNumber}`
                    : "Apresentadora brasileira sorrindo em ambiente escolar iluminado pelo sol"
                }
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="eager"
              />

              {/* Animated Cinema Frame with 3D Ken Burns Camera Choreography */}
              {hasStarted && (
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={activeScene.id}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.65, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <motion.img
                      src={SCENE_IMAGES[activeScene.id]}
                      alt={`${activeScene.title} — cena ${activeScene.sceneNumber}`}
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
                        duration: activeScene.durationSec,
                        ease: "linear",
                      }}
                      className="w-full h-full object-cover object-center"
                      loading="eager"
                    />
                  </motion.div>
                </AnimatePresence>
              )}

              {/* Soft Editorial Cinema Scrim (explicit CSS gradient for Tailwind v3 reliability) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(11,18,32,0.88) 0%, rgba(11,18,32,0.22) 48%, rgba(11,18,32,0.25) 100%)",
                }}
                aria-hidden="true"
              />

              {/* ================= STATE 1: PRESTIGE COVER (BEFORE PLAY) ================= */}
              {!hasStarted && (
                <button
                  type="button"
                  onClick={handleStart}
                  aria-label="Assistir apresentação em vídeo interativo sobre a Ciência da Felicidade (01:08)"
                  className="group absolute inset-0 z-20 flex flex-col items-center justify-center p-5 text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
                >
                  {/* Crisp White Center Play Circle — exact visual harmony with reference screenshot */}
                  <span className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-white/95 group-hover:bg-white group-hover:scale-105 text-[#162033] flex items-center justify-center shadow-[0_14px_38px_rgba(0,0,0,0.38)] transition-all duration-300">
                    <Play className="w-7 h-7 fill-current ml-1" aria-hidden="true" />
                  </span>
                  <span className="mt-3 text-xs sm:text-sm font-bold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                    Assistir apresentação · {WELLBEING_REEL_DURATION_LABEL}
                  </span>

                  {/* Bottom Left Title + Bottom Right Monospace Clock */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-4 text-left">
                    <div>
                      <p className="font-display font-bold text-base sm:text-lg text-white leading-tight drop-shadow-sm">
                        Você sabia? · A felicidade se aprende
                      </p>
                      <p className="text-xs text-white/85 mt-0.5 leading-snug">
                        Neurociência, prática gamificada e propósito coletivo
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-white/95 shrink-0">
                      {WELLBEING_REEL_DURATION_LABEL}
                    </span>
                  </div>
                </button>
              )}

              {/* ================= STATE 2: ACTIVE CINEMA MOTION-REEL ================= */}
              {hasStarted && !hasEnded && (
                <>
                  {/* Top Bar: Scene Chip + Kinetic Motion Graphic Data Callout */}
                  <div className="absolute inset-x-0 top-0 z-20 p-3.5 sm:p-4 flex items-start justify-between gap-3 pointer-events-none">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`overlay-${activeScene.id}`}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.35 }}
                        className="rounded-2xl bg-[#0D1524]/72 backdrop-blur-md border border-white/18 px-3.5 py-2.5 text-white max-w-[78%] shadow-lg"
                      >
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: activeScene.accentHex }}
                            aria-hidden="true"
                          />
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
                            Cena {activeScene.sceneNumber}/06 · {activeScene.motionOverlay.eyebrow}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <span
                            className="font-display font-extrabold text-xl sm:text-2xl leading-none tabular-nums"
                            style={{ color: activeScene.accentHex }}
                          >
                            {activeScene.motionOverlay.bigStat}
                          </span>
                          <span className="text-[11px] sm:text-xs font-semibold text-white/95 leading-snug">
                            {activeScene.motionOverlay.statCaption}
                          </span>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {audioLoading && !isMuted && (
                      <span className="px-2.5 py-1 rounded-lg bg-[#0D1524]/75 backdrop-blur-md text-[10px] font-semibold text-[#FFBD0C] border border-white/15 shrink-0">
                        Carregando voz PT-BR...
                      </span>
                    )}
                  </div>

                  {/* Clickable Center Pause/Play Hit Target */}
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? "Pausar apresentação" : "Retomar apresentação"}
                    className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer"
                  >
                    {!isPlaying && (
                      <span className="w-14 h-14 rounded-full bg-white/95 text-[#162033] flex items-center justify-center shadow-xl">
                        <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    )}
                  </button>

                  {/* Broadcast Synced Subtitles + 6-Scene Interactive Scrubber */}
                  <div className="absolute inset-x-0 bottom-0 z-20 p-3.5 sm:p-4 space-y-2.5 bg-gradient-to-t from-[#090F1B]/95 via-[#090F1B]/72 to-transparent">
                    {showCaptions && (
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={`sub-${activeScene.id}`}
                          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.25 }}
                          className="text-xs sm:text-[13px] font-medium text-white leading-snug text-center max-w-xl mx-auto px-3 py-1.5 rounded-xl bg-[#0B1220]/70 backdrop-blur-sm border border-white/10"
                        >
                          {activeScene.narrationPtBr}
                        </motion.p>
                      </AnimatePresence>
                    )}

                    {/* 6-Scene Segmented Interactive Storyboard Slider */}
                    <div
                      className="grid grid-cols-6 gap-1.5"
                      role="group"
                      aria-label="Linha do tempo interativa das 6 cenas"
                    >
                      {WELLBEING_REEL_SCENES.map((scene, idx) => {
                        const fillPercent =
                          idx < sceneIndex ? 100 : idx === sceneIndex ? Math.round(sceneProgress * 100) : 0;
                        return (
                          <button
                            key={scene.id}
                            type="button"
                            onClick={() => handleJumpToScene(idx)}
                            title={`Cena ${scene.sceneNumber}: ${scene.title}`}
                            aria-label={`Ir para Cena ${scene.sceneNumber}: ${scene.title}`}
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

                    {/* Transport Controls Row */}
                    <div className="flex items-center justify-between gap-2 text-white">
                      <div className="flex items-center gap-1.5">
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
                          disabled={sceneIndex === WELLBEING_REEL_SCENES.length - 1}
                          aria-label="Próxima cena"
                          className="w-7 h-8 rounded-lg hover:bg-white/15 disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <span className="font-mono text-[11px] text-white/85 ml-1 tabular-nums">
                          {formatClock(elapsedSeconds)} / {WELLBEING_REEL_DURATION_LABEL}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setIsMuted((m) => !m)}
                          aria-label={isMuted ? "Ativar áudio" : "Silenciar áudio"}
                          className="w-8 h-8 rounded-lg bg-white/12 hover:bg-white/22 flex items-center justify-center transition-colors cursor-pointer"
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
                            showCaptions ? "bg-[#FFBD0C] text-[#162033]" : "bg-white/12 hover:bg-white/22 text-white"
                          }`}
                        >
                          <Subtitles className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={handleFullscreen}
                          aria-label="Tela cheia"
                          className="w-8 h-8 rounded-lg bg-white/12 hover:bg-white/22 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* ================= STATE 3: COLLECTIVE END-CARD ================= */}
              {hasEnded && (
                <div className="absolute inset-0 z-30 bg-[#0D1524]/88 backdrop-blur-md p-5 sm:p-6 flex flex-col items-center justify-center text-center text-white">
                  <Sparkles className="w-7 h-7 text-[#FFBD0C] mb-2" aria-hidden="true" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5EEAD4]">
                    Instituto Felicidade para Todos
                  </p>
                  <h4 className="font-display font-bold text-xl sm:text-2xl mt-1 max-w-md leading-snug">
                    Felicidade não é privilégio — é ciência compartilhada.
                  </h4>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <Link
                      to="/module/mentiras"
                      className="min-h-[40px] px-4 rounded-xl bg-[#FFBD0C] hover:bg-[#F5B000] text-[#162033] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Começar Módulo 1 Grátis</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={handleStart}
                      className="min-h-[40px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Assistir de novo</span>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Bottom Warm Cream Metadata Strip — matching the reference screenshot */}
        <div className="px-4 sm:px-5 py-3 bg-[#FFFDF8] dark:bg-[#171F30] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#162033] dark:text-white">
            Apresentação da Ciência do Bem-Estar
          </span>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#5B6475] dark:text-slate-300">
            <span className="text-[11px] font-medium">
              Áudio PT-BR · Legendas sincronizadas · {WELLBEING_REEL_DURATION_LABEL}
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
        </div>

        {/* Signature 5-Petal Institute Rainbow Bottom Hairline */}
        <div
          className="h-1 w-full"
          style={{
            background:
              "linear-gradient(90deg, #D71765 0%, #FEA917 26%, #FFBD0C 50%, #4EAD2B 74%, #00C2CB 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Complete 6-Scene Google Flow Storyboard & Veo Prompt Modal */}
      <GoogleFlowScriptModal open={scriptModalOpen} onClose={() => setScriptModalOpen(false)} />
    </div>
  );
}
