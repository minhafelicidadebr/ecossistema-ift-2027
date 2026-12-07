import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import vitrine7FormacoesImg from "@/assets/images/estudio_educador_vitrine_7formacoes_1796442880039.jpg";
import vitrineEstudantesImg from "@/assets/images/estudio_educador_vitrine_estudantes_1796442881840.jpg";
import podcastCinemaImg from "@/assets/images/estudio_educador_podcast_cinema_1796442880461.jpg";
import studioHeroImg from "@/assets/images/estudio_educador_hero_1796049012678.jpg";
import {
  EDUCATOR_WELCOME_SCENES,
  type EducatorWelcomeSceneId,
} from "@/lib/estudio-educador/educatorWelcomeStoryboard";

interface WelcomeStudioVideoFrameProps {
  /** Optional official YouTube embed or MP4 URL when available */
  videoEmbedUrl?: string;
  onStartTourAction?: () => void;
}

const SCENE_IMAGES: Record<EducatorWelcomeSceneId, string> = {
  boas_vindas: vitrine7FormacoesImg,
  inteligencia_turma: vitrineEstudantesImg,
  criacao_1clique: podcastCinemaImg,
  impacto_sala: studioHeroImg,
};

export function WelcomeStudioVideoFrame({
  videoEmbedUrl,
  onStartTourAction,
}: WelcomeStudioVideoFrameProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [audioLoading, setAudioLoading] = useState(false);
  const [voiceSource, setVoiceSource] = useState<"studio" | "fallback" | "muted">("studio");

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlCacheRef = useRef<Map<string, string>>(new Map());
  const abortRef = useRef<AbortController | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const currentScene = EDUCATOR_WELCOME_SCENES[sceneIdx] ?? EDUCATOR_WELCOME_SCENES[0];
  const currentImage = SCENE_IMAGES[currentScene.id];

  const stopAllAudio = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Cleanup cached Blob URLs & audio on unmount
  useEffect(() => {
    const cacheMap = blobUrlCacheRef.current;
    return () => {
      stopAllAudio();
      cacheMap.forEach((url) => URL.revokeObjectURL(url));
      cacheMap.clear();
    };
  }, [stopAllAudio]);

  const advanceScene = useCallback(() => {
    setSceneIdx((prev) => {
      if (prev < EDUCATOR_WELCOME_SCENES.length - 1) return prev + 1;
      setIsPaused(true);
      return prev;
    });
  }, []);

  // Play humanized studio neural voice (Kore WAV from /api/wellbeing-reel/educator-welcome-audio/:sceneId)
  useEffect(() => {
    if (videoEmbedUrl) return;
    if (!isPlaying) {
      stopAllAudio();
      setAudioLoading(false);
      return;
    }
    if (isPaused) {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      return;
    }

    stopAllAudio();

    if (!voiceEnabled) {
      setVoiceSource("muted");
      setAudioLoading(false);
      fallbackTimerRef.current = window.setTimeout(advanceScene, currentScene.durationMs);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    abortRef.current = controller;

    const playBrowserFallback = () => {
      if (cancelled) return;
      setVoiceSource("fallback");
      setAudioLoading(false);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(currentScene.narrationPtBr);
        utterance.lang = "pt-BR";
        utterance.rate = 1.03;
        utterance.pitch = 1.04;
        const voices = window.speechSynthesis.getVoices();
        const preferred =
          voices.find(
            (v) =>
              v.lang.toLowerCase().startsWith("pt-br") &&
              /google|natural|luciana|francisca|maria/i.test(v.name),
          ) ??
          voices.find((v) => v.lang.toLowerCase().startsWith("pt-br")) ??
          voices.find((v) => v.lang.toLowerCase().startsWith("pt"));
        if (preferred) utterance.voice = preferred;
        utterance.onend = () => {
          if (!cancelled) advanceScene();
        };
        utterance.onerror = () => {
          if (!cancelled) {
            fallbackTimerRef.current = globalThis.window.setTimeout(advanceScene, currentScene.durationMs);
          }
        };
        window.speechSynthesis.speak(utterance);
      } else {
        fallbackTimerRef.current = globalThis.window.setTimeout(advanceScene, currentScene.durationMs);
      }
    };

    const playWavUrl = async (url: string) => {
      if (cancelled) return;
      setVoiceSource("studio");
      setAudioLoading(false);
      if (!audioRef.current) {
        audioRef.current = new Audio();
      }
      const audio = audioRef.current;
      audio.src = url;
      audio.onended = () => {
        if (!cancelled) advanceScene();
      };
      audio.onerror = () => {
        if (!cancelled) playBrowserFallback();
      };
      try {
        await audio.play();
      } catch {
        if (!cancelled) playBrowserFallback();
      }
    };

    const cachedUrl = blobUrlCacheRef.current.get(currentScene.id);
    if (cachedUrl) {
      void playWavUrl(cachedUrl);
    } else {
      setAudioLoading(true);
      void (async () => {
        try {
          const res = await fetch(
            `/api/wellbeing-reel/educator-welcome-audio/${currentScene.id}`,
            { signal: controller.signal },
          );
          if (cancelled) return;
          const contentType = res.headers.get("content-type") || "";
          if (res.ok && contentType.includes("audio/")) {
            const blob = await res.blob();
            if (cancelled) return;
            const blobUrl = URL.createObjectURL(blob);
            blobUrlCacheRef.current.set(currentScene.id, blobUrl);
            await playWavUrl(blobUrl);
            return;
          }
          playBrowserFallback();
        } catch {
          if (!cancelled) playBrowserFallback();
        }
      })();
    }

    // Prefetch next scene audio in background for zero-gap transitions
    const nextScene = EDUCATOR_WELCOME_SCENES[sceneIdx + 1];
    if (nextScene && !blobUrlCacheRef.current.has(nextScene.id)) {
      void fetch(`/api/wellbeing-reel/educator-welcome-audio/${nextScene.id}`)
        .then(async (r) => {
          if (r.ok && (r.headers.get("content-type") || "").includes("audio/")) {
            const b = await r.blob();
            if (!blobUrlCacheRef.current.has(nextScene.id)) {
              blobUrlCacheRef.current.set(nextScene.id, URL.createObjectURL(b));
            }
          }
        })
        .catch(() => {
          // Silent prefetch failure
        });
    }

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [isPlaying, isPaused, voiceEnabled, sceneIdx, currentScene, videoEmbedUrl, stopAllAudio, advanceScene]);

  const handleStart = () => {
    setSceneIdx(0);
    setIsPaused(false);
    setIsPlaying(true);
  };

  const handleReplay = () => {
    stopAllAudio();
    setSceneIdx(0);
    setIsPaused(false);
    setIsPlaying(true);
  };

  return (
    <figure
      data-testid="welcome-studio-video-frame"
      className="lg:col-span-6 space-y-3"
    >
      {/* Joyful Multi-Color Warm Prism Border Frame */}
      <div
        className="relative rounded-[26px] p-[4px] shadow-[0_24px_56px_-20px_rgba(15,118,110,0.34)] transition-transform duration-300"
        style={{
          background:
            "linear-gradient(135deg, #FFBD0C 0%, #FEA917 20%, #00C2CB 46%, #4EAD2B 73%, #D71765 100%)",
        }}
      >
        {/* Inner crisp white/dark mat */}
        <div className="rounded-[22px] bg-white dark:bg-[#0B1220] p-1.5">
          <div className="relative aspect-video w-full rounded-[17px] overflow-hidden bg-[#0A1322]">
            {!isPlaying ? (
              /* Friendly Welcome Cover State */
              <>
                <img
                  src={vitrine7FormacoesImg}
                  alt="Vídeo de boas-vindas ao Estúdio Criativo do Educador"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081221]/92 via-[#081221]/35 to-[#081221]/35"
                />

                {/* Top Welcome Ribbon */}
                <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 z-10">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#081221]/75 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white">
                    <Volume2 className="w-3.5 h-3.5 text-[#FFBD0C]" aria-hidden="true" />
                    <span>Apresentação Narrada · Voz Humanizada</span>
                  </span>

                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-medium text-white">
                    <Sparkles className="w-3 h-3 text-[#FFBD0C]" aria-hidden="true" />
                    <span>Comece por aqui</span>
                  </span>
                </div>

                {/* Central Joyful Play Button */}
                <button
                  type="button"
                  onClick={handleStart}
                  data-testid="welcome-studio-play-btn"
                  aria-label="Assistir apresentação narrada do Estúdio Criativo do Educador"
                  className="group absolute inset-0 z-10 flex flex-col items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD0C]"
                >
                  <span className="relative flex items-center justify-center">
                    <span
                      className="relative h-16 w-16 sm:h-[70px] sm:w-[70px] rounded-full flex items-center justify-center text-[#0A1322] shadow-xl transition-transform duration-200 group-hover:scale-105"
                      style={{
                        background:
                          "linear-gradient(135deg, #FFBD0C 0%, #FEA917 65%, #F59E0B 100%)",
                      }}
                    >
                      <Play className="w-7 h-7 fill-current ml-1" aria-hidden="true" />
                    </span>
                  </span>
                </button>

                {/* Bottom Friendly Message */}
                <div className="absolute bottom-3.5 left-4 right-4 z-10 pointer-events-none flex items-end justify-between gap-3">
                  <div className="space-y-0.5 max-w-md">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5EEAD4]">
                      Boas-vindas ao Estúdio Criativo
                    </p>
                    <p className="font-editorial text-sm sm:text-base font-bold text-white leading-snug">
                      Ouça em 1 minuto como transformar dados da turma em aulas, podcasts e infográficos
                    </p>
                  </div>
                </div>
              </>
            ) : videoEmbedUrl ? (
              <iframe
                src={videoEmbedUrl}
                title="Vídeo de Boas-Vindas — Estúdio Criativo do Educador"
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              /* Interactive Guided Welcome Tour Video Player with Humanized Kore Audio */
              <div className="relative h-full w-full flex flex-col justify-between text-white">
                <img
                  key={currentScene.id}
                  src={currentImage}
                  alt={currentScene.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081221]/95 via-[#081221]/68 to-[#081221]/45"
                />

                {/* Top Story Progress Bars */}
                <div className="relative z-10 px-4 pt-3.5 space-y-2.5">
                  <div className="grid grid-cols-4 gap-1.5">
                    {EDUCATOR_WELCOME_SCENES.map((scene, i) => (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => {
                          setSceneIdx(i);
                          setIsPaused(false);
                        }}
                        aria-label={`Ir para cena ${i + 1}`}
                        className="h-1.5 rounded-full bg-white/25 overflow-hidden cursor-pointer"
                      >
                        <span
                          className="block h-full rounded-full transition-all duration-300"
                          style={{
                            width: i <= sceneIdx ? "100%" : "0%",
                            backgroundColor: scene.accent,
                          }}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className="font-mono font-bold tracking-wider inline-flex items-center gap-2"
                      style={{ color: currentScene.accent }}
                    >
                      <span>{currentScene.kicker}</span>
                      {audioLoading && (
                        <Loader2 className="w-3 h-3 animate-spin text-white/80" aria-hidden="true" />
                      )}
                    </span>

                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setVoiceEnabled((v) => !v)}
                        aria-label={voiceEnabled ? "Silenciar narração" : "Ativar narração"}
                        className="h-7 w-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        {voiceEnabled ? (
                          <Volume2 className="w-3.5 h-3.5" />
                        ) : (
                          <VolumeX className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPaused((p) => !p)}
                        aria-label={isPaused ? "Continuar apresentação" : "Pausar apresentação"}
                        className="h-7 w-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        {isPaused ? (
                          <Play className="w-3.5 h-3.5 ml-0.5" />
                        ) : (
                          <Pause className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleReplay}
                        aria-label="Assistir novamente"
                        className="h-7 w-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom Story Copy + Quick Action */}
                <div className="relative z-10 px-4 sm:px-5 pb-4 space-y-2.5">
                  <h3 className="font-editorial text-lg sm:text-xl font-bold leading-snug text-white">
                    {currentScene.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed max-w-xl">
                    {currentScene.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2">
                      {sceneIdx < EDUCATOR_WELCOME_SCENES.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSceneIdx((p) => p + 1);
                            setIsPaused(false);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Próximo capítulo</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            stopAllAudio();
                            setIsPlaying(false);
                            onStartTourAction?.();
                          }}
                          className="px-3.5 py-1.5 rounded-lg bg-[#FFBD0C] hover:bg-[#FEA917] text-[#0A1322] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Explorar Radar &amp; Criar Agora</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        stopAllAudio();
                        setIsPlaying(false);
                      }}
                      className="text-[11px] font-medium text-slate-300 hover:text-white cursor-pointer"
                    >
                      Voltar à capa
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Friendly Rainbow-Accent Caption Strip */}
      <figcaption className="text-xs text-slate-600 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2 px-1">
        <span>
          Boas-vindas narradas com a voz de estúdio do Instituto:{" "}
          {isPlaying && voiceSource === "studio"
            ? "Áudio neural humanizado em reprodução"
            : "descubra como transformar dados reais da turma em aulas vivas."}
        </span>
      </figcaption>
    </figure>
  );
}

export default WelcomeStudioVideoFrame;
