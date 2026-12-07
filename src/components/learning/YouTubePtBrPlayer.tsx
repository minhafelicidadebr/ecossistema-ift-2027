import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  Headphones,
  MessageCircle,
  Pause,
  Play,
  RefreshCw,
  Square,
  Subtitles,
} from "lucide-react";
import type { VideoLesson } from "@/data/courseData";
import {
  buildPortugueseYouTubeEmbedUrl,
  buildPortugueseYouTubeWatchUrl,
  buildYouTubeCaptionCommands,
  selectBestPortugueseVoiceName,
} from "@/lib/video-accessibility/youtubeAccessibility";
import { getLessonPortugueseGuide } from "@/lib/video-accessibility/lessonPortugueseGuide";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

export interface YouTubePtBrPlayerProps {
  lesson: VideoLesson;
  compact?: boolean;
  useNoCookie?: boolean;
}

const SPEECH_RATES = [0.9, 1.0, 1.2] as const;

export function YouTubePtBrPlayer({
  lesson,
  compact = false,
  useNoCookie = false,
}: YouTubePtBrPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const cancelledRef = useRef(false);

  const [captionSynced, setCaptionSynced] = useState(false);
  const [showScript, setShowScript] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [speechState, setSpeechState] = useState<"idle" | "playing" | "paused">("idle");
  const [activeSegmentIdx, setActiveSegmentIdx] = useState<number>(0);

  const speechSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance !== "undefined";

  const guide = useMemo(() => getLessonPortugueseGuide(lesson), [lesson]);

  const embedUrl = useMemo(() => {
    const origin =
      typeof window !== "undefined" && window.location?.origin
        ? window.location.origin
        : undefined;
    return buildPortugueseYouTubeEmbedUrl(lesson.youtubeId, {
      origin,
      useNoCookie,
    });
  }, [lesson.youtubeId, useNoCookie]);

  const watchUrl = useMemo(
    () => buildPortugueseYouTubeWatchUrl(lesson.youtubeId),
    [lesson.youtubeId]
  );

  const sendPortugueseCaptionCommands = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    const cmds = buildYouTubeCaptionCommands();
    for (const cmd of cmds) {
      try {
        win.postMessage(cmd, "*");
      } catch {
        // Ignore cross-origin postMessage restrictions
      }
    }
    setCaptionSynced(true);
    window.setTimeout(() => setCaptionSynced(false), 2400);
  }, []);

  const stopNarration = useCallback(() => {
    cancelledRef.current = true;
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore synthesis cancel errors
      }
    }
    setSpeechState("idle");
    setActiveSegmentIdx(0);
  }, [speechSupported]);

  // Stop narration whenever the video changes or unmounts
  useEffect(() => {
    stopNarration();
    return () => {
      stopNarration();
    };
  }, [lesson.youtubeId, stopNarration]);

  const speakSegmentAt = useCallback(
    (index: number, rate: number) => {
      if (!speechSupported) return;
      if (index >= guide.narrationSegments.length) {
        setSpeechState("idle");
        setActiveSegmentIdx(0);
        return;
      }

      const text = guide.narrationSegments[index];
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = "pt-BR";
      utterance.rate = rate;
      utterance.pitch = 1.0;

      const availableVoices = window.speechSynthesis.getVoices();
      const preferredName = selectBestPortugueseVoiceName(availableVoices);
      if (preferredName) {
        const matched = availableVoices.find((v) => v.name === preferredName);
        if (matched) utterance.voice = matched;
      }

      utterance.onstart = () => {
        if (!cancelledRef.current) {
          setActiveSegmentIdx(index);
          setSpeechState("playing");
        }
      };
      utterance.onend = () => {
        if (!cancelledRef.current) {
          speakSegmentAt(index + 1, rate);
        }
      };
      utterance.onerror = () => {
        if (!cancelledRef.current) {
          setSpeechState("idle");
        }
      };

      window.speechSynthesis.speak(utterance);
    },
    [guide.narrationSegments, speechSupported]
  );

  const handleToggleNarration = () => {
    if (!speechSupported) {
      setShowScript(true);
      return;
    }

    if (speechState === "playing") {
      try {
        window.speechSynthesis.pause();
        setSpeechState("paused");
      } catch {
        stopNarration();
      }
      return;
    }

    if (speechState === "paused") {
      try {
        window.speechSynthesis.resume();
        setSpeechState("playing");
      } catch {
        cancelledRef.current = false;
        window.speechSynthesis.cancel();
        speakSegmentAt(activeSegmentIdx, speechRate);
      }
      return;
    }

    cancelledRef.current = false;
    window.speechSynthesis.cancel();
    speakSegmentAt(0, speechRate);
  };

  const handleChangeRate = (nextRate: number) => {
    setSpeechRate(nextRate);
    if (speechState === "playing") {
      cancelledRef.current = false;
      window.speechSynthesis.cancel();
      speakSegmentAt(activeSegmentIdx, nextRate);
    }
  };

  const handleIframeLoad = () => {
    sendPortugueseCaptionCommands();
    window.setTimeout(() => {
      sendPortugueseCaptionCommands();
    }, 1200);
  };

  const handleAskAlegria = () => {
    openGlobalAlegriaChat({
      prompt: `Acabei de abrir a videoaula "${lesson.titlePt}" (${lesson.title}) da Dra. Laurie Santos. Pode me explicar em português claro os principais conceitos científicos desta aula e me sugerir um exercício prático rápido?`,
      tab: "pagina",
    });
  };

  const progressPercent =
    speechState === "idle"
      ? 0
      : Math.round(((activeSegmentIdx + 1) / guide.narrationSegments.length) * 100);

  return (
    <div className="space-y-3">
      {/* Player YouTube 16:9 com Legendas PT-BR pré-solicitadas */}
      <div className="aspect-video rounded-xl overflow-hidden bg-slate-950 border border-border">
        <iframe
          ref={iframeRef}
          key={embedUrl}
          width="100%"
          height="100%"
          src={embedUrl}
          title={lesson.titlePt}
          onLoad={handleIframeLoad}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>

      {/* Barra de Automação PT-BR (Legenda + Link Direto) */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/35 px-3.5 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-foreground font-medium min-w-0">
          <Subtitles
            className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0"
            aria-hidden="true"
          />
          <span className="truncate">
            Legendas em Português pré-solicitadas automaticamente (PT-BR)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={sendPortugueseCaptionCommands}
            className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-[11px] font-semibold text-foreground transition-colors cursor-pointer"
          >
            {captionSynced ? (
              <>
                <Check
                  className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#2DD4BF]"
                  aria-hidden="true"
                />
                <span>Legenda PT-BR solicitada</span>
              </>
            ) : (
              <>
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reaplicar legenda PT</span>
              </>
            )}
          </button>

          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
          >
            <span>Abrir no YouTube</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Companheiro de Voz PT-BR + Roteiro Estruturado da Aula */}
      <div className="rounded-xl border border-[#0F766E]/30 bg-card overflow-hidden">
        <div className={compact ? "p-3.5 space-y-3" : "p-4 space-y-3.5"}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <span
                className="h-9 w-9 rounded-lg bg-[#0F766E]/12 dark:bg-[#0F766E]/25 border border-[#0F766E]/30 flex items-center justify-center shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <Headphones className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                  Áudio-Guia em Português · Voz PT-BR
                </p>
                <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                  Prefere ouvir a explicação desta aula em Português?
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Ouça a síntese narrada em PT-BR antes ou enquanto acompanha os slides da Dra.
                  Laurie Santos.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleNarration}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D665F] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                {speechState === "playing" ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pausar voz PT-BR</span>
                  </>
                ) : speechState === "paused" ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Continuar voz PT-BR</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ouvir em Português</span>
                  </>
                )}
              </button>

              {speechState !== "idle" && (
                <button
                  type="button"
                  onClick={stopNarration}
                  aria-label="Parar narração em português"
                  className="inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-xl border border-border bg-muted/50 hover:bg-muted text-foreground transition-colors cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Barra de Progresso e Velocidade durante a Narração */}
          {speechState !== "idle" && (
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-mono font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                  Narrando parte {activeSegmentIdx + 1} de {guide.narrationSegments.length}
                </span>
                <div className="inline-flex items-center gap-1">
                  <span className="text-muted-foreground mr-1">Velocidade:</span>
                  {SPEECH_RATES.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => handleChangeRate(rate)}
                      className={`min-h-[26px] px-2 rounded-md font-mono text-[11px] font-semibold tabular-nums transition-colors cursor-pointer ${
                        speechRate === rate
                          ? "bg-[#0F766E] text-white"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] transition-all duration-300"
                  style={{ width: `${Math.max(10, progressPercent)}%` }}
                />
              </div>
            </div>
          )}

          {/* Ações Secundárias (Ler Roteiro + AlegrIA) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/70">
            <button
              type="button"
              onClick={() => setShowScript((v) => !v)}
              className="inline-flex items-center gap-1.5 min-h-[34px] text-xs font-semibold text-foreground hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {showScript
                  ? "Ocultar roteiro em Português"
                  : "Ler roteiro guiado em Português (3 pontos-chave)"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleAskAlegria}
              className="inline-flex items-center gap-1.5 min-h-[34px] text-xs font-semibold text-[#D96B16] dark:text-amber-400 hover:underline cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tirar dúvidas com AlegrIA</span>
            </button>
          </div>

          {/* Roteiro Expandido em PT-BR */}
          {showScript && (
            <div className="rounded-xl border border-border bg-muted/35 p-4 space-y-3 text-xs leading-relaxed">
              <p className="text-foreground">{guide.coreExplanationPtBr}</p>

              <div className="space-y-1.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF]">
                  O que observar neste vídeo
                </p>
                <ol className="space-y-1.5 list-decimal list-inside text-foreground/90">
                  {guide.watchForPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ol>
              </div>

              <div className="pt-2 border-t border-border/70">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#D96B16] dark:text-amber-400">
                  Aplicação prática hoje
                </p>
                <p className="mt-0.5 text-foreground/90">{guide.practicalTakeawayPtBr}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Guia Técnico Transparente: Áudio Dublado / Tradução Automática no Player YouTube */}
      <details className="rounded-xl bg-muted/40 border border-border group">
        <summary className="cursor-pointer px-4 py-3 list-none flex items-center justify-between gap-2 text-xs font-semibold text-foreground">
          <span>Sobre dublagem automática e legendas no player do YouTube</span>
          <ArrowRight
            className="w-3.5 h-3.5 text-muted-foreground transition-transform duration-150 group-open:rotate-90 shrink-0"
            aria-hidden="true"
          />
        </summary>
        <div className="px-4 pb-3.5 space-y-2 text-xs text-muted-foreground leading-relaxed">
          <p>
            Nosso player já envia automaticamente o pedido de{" "}
            <strong className="text-foreground font-semibold">
              interface e legendas em Português
            </strong>{" "}
            em todos os 31 vídeos. A dublagem por IA do próprio YouTube depende de estar ativada no
            canal original e na conta do espectador — por isso, se o vídeo abrir em inglês:
          </p>
          <ol className="space-y-1 list-decimal list-inside">
            <li>
              Use o botão{" "}
              <strong className="text-foreground font-semibold">Ouvir em Português</strong> acima
              para escutar a explicação guiada em voz PT-BR agora mesmo.
            </li>
            <li>
              No player do YouTube, clique na engrenagem{" "}
              <strong className="text-foreground font-semibold">Configurações</strong> →{" "}
              <strong className="text-foreground font-semibold">Faixa de áudio</strong> (se
              disponível) ou{" "}
              <strong className="text-foreground font-semibold">
                Legendas/CC → Traduzir automaticamente → Português
              </strong>
              .
            </li>
          </ol>
        </div>
      </details>
    </div>
  );
}
