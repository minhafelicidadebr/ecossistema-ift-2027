import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Subtitles,
  Volume2,
  VolumeX,
} from "lucide-react";
import InstituteLogo from "@/components/InstituteLogo";
import type { AudienceId } from "@/lib/warm-prism-home/knowledgeTreeEngine";

interface SyncedCaptionCue {
  id: string;
  startSec: number;
  endSec: number;
  sceneLabel: string;
  accentHex: string;
  /** Broadcast-grade caption completing every key message cleanly */
  subtitle: string;
  /** Optional profile shortcut linked to this scene */
  audienceId?: AudienceId;
}

const DEFAULT_MASTER_VIDEO_URL = "/assets/aistudio/quem_e_voce_hoje_master.mp4";
const DEFAULT_POSTER_URL = "/assets/aistudio/quem_e_voce_hoje_poster.jpg";

/** Frame-accurate captions synced to exact 8s scene boundaries of quem_e_voce_hoje_master.mp4 */
const VIDEO_SYNC_CUES: readonly SyncedCaptionCue[] = [
  {
    id: "cena-01",
    startSec: 0,
    endSec: 8,
    sceneLabel: "Ciência de Harvard & Yale",
    accentHex: "#FFBD0C",
    subtitle:
      "E se a felicidade pudesse ser aprendida todo dia — de graça — com a ciência de Harvard e Yale?",
  },
  {
    id: "cena-02",
    startSec: 8,
    endSec: 16,
    sceneLabel: "Instituto Felicidade para Todos",
    accentHex: "#00C2CB",
    subtitle:
      "Abrimos gratuitamente aplicativos, formações e inteligência artificial acolhedora para transformar cada realidade.",
  },
  {
    id: "cena-03",
    startSec: 16,
    endSec: 24,
    sceneLabel: "Cidadão, Jovens e Famílias",
    accentHex: "#FFBD0C",
    subtitle:
      "Diagnósticos de bem-estar, trilhas para adolescentes e formações gamificadas com premiações para praticar em casa.",
    audienceId: "cidadao",
  },
  {
    id: "cena-04",
    startSec: 24,
    endSec: 32,
    sceneLabel: "Escolas e Educadores",
    accentHex: "#00C2CB",
    subtitle:
      "Formações para professores e estudantes com o Estúdio Educador com IA — aulas, dinâmicas e mídias em minutos.",
    audienceId: "escolas",
  },
  {
    id: "cena-05",
    startSec: 32,
    endSec: 40,
    sceneLabel: "Empresas · NR-1 & Oxford",
    accentHex: "#FEA917",
    subtitle:
      "Gestão de NR-1 humanizada em módulos baseados em mais de 3.000 artigos revisados pela Universidade de Oxford.",
    audienceId: "empresas",
  },
  {
    id: "cena-06",
    startSec: 40,
    endSec: 48,
    sceneLabel: "Governos e Cidades Sustentáveis",
    accentHex: "#4EAD2B",
    subtitle:
      "Todo o ecossistema gratuito para a população, guiado por indicadores de FIB, 17 ODS e ISO 37120.",
    audienceId: "governo",
  },
  {
    id: "cena-07",
    startSec: 48,
    endSec: 56,
    sceneLabel: "Comunidades, Condomínios e ONGs",
    accentHex: "#D71765",
    subtitle:
      "Aplicativos e formações abertas para todas as idades — como a Introdução à Ciência da Felicidade.",
    audienceId: "comunidades",
  },
  {
    id: "cena-08",
    startSec: 56,
    endSec: 64,
    sceneLabel: "Sra. AlegrIA · Curadoria Gratuita",
    accentHex: "#00C2CB",
    subtitle:
      "Tudo em um só lugar, com a Sra. AlegrIA montando em segundos a trilha certa para sua vida, escola, empresa ou cidade.",
  },
  {
    id: "cena-09",
    startSec: 64,
    endSec: 71,
    sceneLabel: "Felicidade Compartilhada",
    accentHex: "#FFBD0C",
    subtitle:
      "Porque felicidade não é privilégio — é uma habilidade que cresce quando é compartilhada.",
  },
  {
    id: "cena-10",
    startSec: 71,
    endSec: 77,
    sceneLabel: "Quem é você hoje?",
    accentHex: "#D71765",
    subtitle:
      "Agora me diga: quem é você hoje? Toque no seu perfil aqui embaixo e comece gratuitamente.",
  },
];

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const whole = Math.floor(sec);
  const mins = Math.floor(whole / 60);
  const rem = whole % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

interface FreeSolutionsVideoFrameProps {
  /** Path or URL of the MP4/WebM presentation video */
  videoUrl?: string;
  /** High-res poster thumbnail displayed before playback */
  posterUrl?: string;
  /** Called when viewer taps the end-card CTA or active profile cue */
  onExploreProfiles?: (audienceId?: AudienceId) => void;
}

export default function FreeSolutionsVideoFrame({
  videoUrl = DEFAULT_MASTER_VIDEO_URL,
  posterUrl = DEFAULT_POSTER_URL,
  onExploreProfiles,
}: FreeSolutionsVideoFrameProps) {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(76);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const activeCue = useMemo(
    () =>
      VIDEO_SYNC_CUES.find(
        (cue) => currentTime >= cue.startSec && currentTime < cue.endSec,
      ) ?? VIDEO_SYNC_CUES[VIDEO_SYNC_CUES.length - 1],
    [currentTime],
  );

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const startPlayback = useCallback(() => {
    setHasStarted(true);
    setHasEnded(false);
    window.requestAnimationFrame(() => {
      const el = videoRef.current;
      if (!el) return;
      if (el.ended || el.currentTime >= Math.max(0, (el.duration || 76) - 0.3)) {
        el.currentTime = 0;
      }
      el.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    });
  }, []);

  const togglePlayPause = useCallback(() => {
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
  }, []);

  const toggleMute = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [isMuted]);

  const handleSeek = (ratio: number) => {
    const el = videoRef.current;
    if (!el || !duration) return;
    const target = Math.max(0, Math.min(duration, ratio * duration));
    el.currentTime = target;
    setCurrentTime(target);
    if (hasEnded && target < duration - 0.4) {
      setHasEnded(false);
    }
  };

  const handleFullscreen = () => {
    const container = stageRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (container.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = isMuted;
  }, [isMuted, hasStarted]);

  return (
    <div
      data-testid="free-solutions-video-frame"
      className="relative w-full pb-7 pt-1"
    >
      {/* Soft Joyful FPT Solar Halo + Gentle Flowing Lines Nestled Below & Behind the Video Card */}
      <div
        className="pointer-events-none absolute -inset-x-4 -top-3 -bottom-2 overflow-visible"
        aria-hidden="true"
      >
        {/* Warm Multi-Petal Radiant Cushion */}
        <div
          className="absolute inset-x-4 bottom-0 h-28 rounded-full blur-2xl opacity-70 dark:opacity-45"
          style={{
            background:
              "linear-gradient(90deg, rgba(215, 23, 101, 0.22) 0%, rgba(254, 169, 23, 0.28) 28%, rgba(255, 189, 12, 0.30) 52%, rgba(78, 173, 43, 0.24) 76%, rgba(0, 194, 203, 0.28) 100%)",
          }}
        />

        {/* Delicate Flowing FPT Prismatic Lines Below & Around Frame */}
        <svg
          viewBox="0 0 640 390"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="fpt-vid-line-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D71765" stopOpacity="0" />
              <stop offset="22%" stopColor="#FEA917" stopOpacity="0.68" />
              <stop offset="52%" stopColor="#FFBD0C" stopOpacity="0.75" />
              <stop offset="80%" stopColor="#00C2CB" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#4EAD2B" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fpt-vid-line-2" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#00C2CB" stopOpacity="0" />
              <stop offset="25%" stopColor="#4EAD2B" stopOpacity="0.54" />
              <stop offset="58%" stopColor="#FFBD0C" stopOpacity="0.60" />
              <stop offset="84%" stopColor="#D71765" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#FEA917" stopOpacity="0" />
            </linearGradient>
          </defs>

          <motion.g
            animate={
              shouldReduceMotion
                ? undefined
                : { x: [0, 10, 0], y: [0, -3, 0], opacity: [0.68, 0.96, 0.68] }
            }
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: "transform, opacity" }}
          >
            <path
              d="M 10 356 C 145 384, 285 338, 435 366 C 520 382, 585 364, 632 346"
              fill="none"
              stroke="url(#fpt-vid-line-1)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g
            animate={
              shouldReduceMotion
                ? undefined
                : { x: [0, -10, 0], y: [0, 3, 0], opacity: [0.55, 0.85, 0.55] }
            }
            transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: "transform, opacity" }}
          >
            <path
              d="M 24 374 C 175 348, 330 388, 485 358 C 545 346, 592 356, 622 368"
              fill="none"
              stroke="url(#fpt-vid-line-2)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </motion.g>
        </svg>
      </div>

      {/* Main Architectural 16:9 Video Presentation Frame Card */}
      <div className="relative rounded-[22px] overflow-hidden bg-[#FFFDF9] dark:bg-[#151C2A] border border-[#E6DFD0] dark:border-[#2A3447] shadow-[0_24px_54px_-24px_rgba(22,32,51,0.22)]">
        <div
          ref={stageRef}
          className="relative w-full aspect-[16/9] bg-[#121A2B] overflow-hidden group"
        >
          {/* Native High-Definition Streamed MP4 Video */}
          {!videoError && (
            <video
              ref={videoRef}
              src={videoUrl}
              poster={!posterFailed ? posterUrl : undefined}
              preload="metadata"
              playsInline
              onClick={hasStarted && !hasEnded ? togglePlayPause : undefined}
              onLoadedMetadata={(e) => {
                const dur = e.currentTarget.duration;
                if (Number.isFinite(dur) && dur > 0) setDuration(dur);
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onPlay={() => {
                setIsPlaying(true);
                setHasEnded(false);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setHasEnded(true);
              }}
              onError={() => setVideoError(true)}
              data-testid="free-solutions-video-element"
              className={`w-full h-full object-cover cursor-pointer ${
                hasStarted ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            />
          )}

          {/* 1. Radiant Hollywood Poster Cover (Before Play) */}
          {!hasStarted && (
            <div className="absolute inset-0 z-10">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 60% at 24% 24%, rgba(255, 189, 12, 0.32), transparent 62%), radial-gradient(ellipse 62% 58% at 84% 78%, rgba(0, 194, 203, 0.26), transparent 60%), linear-gradient(145deg, #162033 0%, #24344F 100%)",
                }}
                aria-hidden="true"
              />

              {!posterFailed && (
                <img
                  src={posterUrl}
                  alt="Apresentadora sorrindo sob luz solar convidando para as soluções gratuitas de bem-estar"
                  referrerPolicy="no-referrer"
                  onError={() => setPosterFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              )}

              {/* Measured Warm Contrast Scrim */}
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(14, 21, 35, 0.14) 0%, rgba(14, 21, 35, 0.28) 48%, rgba(14, 21, 35, 0.84) 100%)",
                }}
              />

              {/* Center Play Button */}
              <button
                type="button"
                onClick={startPlayback}
                data-testid="free-solutions-video-play"
                aria-label="Assistir ao vídeo de apresentação das soluções gratuitas"
                className="absolute inset-0 z-10 w-full h-full flex flex-col items-center justify-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFBD0C]"
              >
                <span className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/95 text-[#162033] shadow-[0_18px_40px_-8px_rgba(16,23,38,0.5)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <Play
                    className="w-6 h-6 sm:w-7 sm:h-7 fill-[#162033] translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-xs sm:text-sm font-semibold tracking-tight text-white drop-shadow-sm">
                  Assistir apresentação · {formatClock(duration)}
                </span>
              </button>

              {/* Bottom Editorial Caption on Cover */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-4 sm:px-5 pb-3.5 pt-8 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs sm:text-[13px] font-semibold text-white truncate">
                    Quem é você hoje? · Soluções Gratuitas
                  </p>
                  <p className="text-[11px] text-slate-200/90 truncate">
                    Cidadãos, escolas, empresas, cidades, comunidades e ONGs
                  </p>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-white/90 shrink-0">
                  {formatClock(duration)}
                </span>
              </div>
            </div>
          )}

          {/* 2. Active Playback Overlays: Scene Chapter Label + Synced Subtitles + Custom Controls */}
          {hasStarted && !hasEnded && !videoError && (
            <>
              {/* Subtle Top Scene Indicator (Syncs with Active Profile — Zero Pill Clutter) */}
              <div className="pointer-events-none absolute top-3 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCue.id}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#0B1220]/80 backdrop-blur-md text-[11px] font-medium text-white shadow-sm"
                  >
                    <span
                      className="w-[3px] h-3 rounded-full shrink-0"
                      style={{ backgroundColor: activeCue.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{activeCue.sceneLabel}</span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Synchronized Cinematic Subtitles Completing Every Key Message */}
              {showCaptions && (
                <div
                  data-testid="free-solutions-video-caption"
                  className="pointer-events-none absolute inset-x-3 sm:inset-x-6 bottom-12 sm:bottom-14 z-10 flex justify-center"
                >
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeCue.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -2 }}
                      transition={{ duration: 0.2 }}
                      className="max-w-[95%] rounded-lg bg-[#0B1220]/78 backdrop-blur-sm px-3.5 py-1.5 text-center text-[11px] sm:text-[13px] font-medium leading-snug text-white shadow-md"
                    >
                      {activeCue.subtitle}
                    </motion.p>
                  </AnimatePresence>
                </div>
              )}

              {/* Sleek Bottom Control Bar */}
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#0B1220]/92 via-[#0B1220]/65 to-transparent px-3 sm:px-4 pt-5 pb-2.5 space-y-1.5">
                {/* Clickable Scrubber Timeline */}
                <button
                  type="button"
                  aria-label="Avançar ou voltar na linha do tempo do vídeo"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = (e.clientX - rect.left) / rect.width;
                    handleSeek(ratio);
                  }}
                  className="group/bar relative block w-full h-2.5 flex items-center cursor-pointer focus-visible:outline-none"
                >
                  <span className="block w-full h-1 rounded-full bg-white/25 overflow-hidden">
                    <span
                      className="block h-full rounded-full transition-[width] duration-150"
                      style={{
                        width: `${progressPct}%`,
                        background:
                          "linear-gradient(90deg, #FFBD0C 0%, #FEA917 50%, #00C2CB 100%)",
                      }}
                    />
                  </span>
                </button>

                <div className="flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
                      className="min-w-[32px] min-h-[32px] rounded-lg hover:bg-white/15 inline-flex items-center justify-center transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Play className="w-4 h-4 translate-x-0.5" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Ativar som" : "Silenciar vídeo"}
                      className="min-w-[32px] min-h-[32px] rounded-lg hover:bg-white/15 inline-flex items-center justify-center transition-colors"
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>

                    <span className="font-mono text-[11px] tabular-nums text-white/85 pl-1">
                      {formatClock(currentTime)} / {formatClock(duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setShowCaptions((v) => !v)}
                      aria-pressed={showCaptions}
                      aria-label={showCaptions ? "Ocultar legendas" : "Mostrar legendas"}
                      title={showCaptions ? "Ocultar legendas" : "Mostrar legendas"}
                      className={`min-h-[30px] px-2 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap ${
                        showCaptions
                          ? "bg-[#FFBD0C] text-[#162033]"
                          : "bg-white/12 text-white hover:bg-white/20"
                      }`}
                    >
                      <Subtitles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Legendas</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Tela cheia"
                      className="min-w-[32px] min-h-[32px] rounded-lg hover:bg-white/15 inline-flex items-center justify-center transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 3. Executive End-Card Overlay (Completes Cena 10 CTA + Official Brand Mark) */}
          <AnimatePresence>
            {hasEnded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                data-testid="free-solutions-video-endcard"
                className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-5 sm:p-7 bg-[#0F172A]/88 backdrop-blur-md text-white space-y-4"
              >
                <div className="inline-flex items-center px-3 py-1.5 rounded-xl bg-white/95 shadow-sm">
                  <InstituteLogo size="sm" />
                </div>

                <div className="space-y-1 max-w-md">
                  <p className="font-editorial text-lg sm:text-2xl font-semibold leading-snug [text-wrap:balance]">
                    Quem é você hoje?
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Toque no seu perfil logo abaixo para a Sra. AlegrIA montar sua trilha gratuita
                    em segundos.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  {onExploreProfiles && (
                    <button
                      type="button"
                      onClick={() => onExploreProfiles()}
                      className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FFBD0C] hover:bg-[#FEA917] text-[#162033] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <span>Escolher meu perfil abaixo</span>
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={startPlayback}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Assistir novamente</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Resilient Fallback If Browser Cannot Decode Video */}
          {videoError && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 text-center bg-[#141D2F] text-white space-y-3">
              <p className="font-editorial text-lg font-semibold">
                Apresentação das Soluções Gratuitas
              </p>
              <p className="text-xs text-slate-300 max-w-sm">
                Não foi possível reproduzir o vídeo neste navegador. Você pode explorar todas as
                trilhas gratuitas escolhendo seu perfil logo abaixo.
              </p>
            </div>
          )}
        </div>

        {/* Clean Minimalist Frame Footer */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#FFFDF9] dark:bg-[#151C2A] border-t border-[#EFEAE0] dark:border-[#242D3F] flex items-center justify-between gap-2 text-[11px] sm:text-xs text-[#64748B] dark:text-slate-400">
          <span className="font-medium text-[#162033] dark:text-slate-200 truncate">
            Apresentação das Soluções Gratuitas
          </span>
          <span className="shrink-0 whitespace-nowrap tabular-nums">
            Áudio PT-BR · Legendas sincronizadas · {formatClock(duration)}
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
