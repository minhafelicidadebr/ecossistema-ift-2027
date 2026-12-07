import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import sraAlegriaPortrait from "@/assets/images/sra_alegria_warm_portrait_1796170033953.jpg";
import welcomeVideoFrame from "@/assets/images/warm_welcome_video_frame_1796170034404.jpg";
import {
  evaluateNeuroMicroPractice,
  resolveAudienceRecommendation,
  type AudienceId,
} from "@/lib/warm-prism-home/knowledgeTreeEngine";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

type StudioTabId = "recomendacoes" | "neuropratica" | "outras-acoes";

interface SraAlegriaStudioPanelProps {
  audienceId: AudienceId;
  onClose: () => void;
}

export default function SraAlegriaStudioPanel({
  audienceId,
  onClose,
}: SraAlegriaStudioPanelProps) {
  const shouldReduceMotion = useReducedMotion();
  const [subTriageId, setSubTriageId] = useState<string | undefined>(undefined);
  const [activeTab, setActiveTab] = useState<StudioTabId>("recomendacoes");
  const [selectedNeuroOptionId, setSelectedNeuroOptionId] = useState<string | null>(null);

  // Interactive welcome video storyboard state
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  // Reset sub-states cleanly when user selects a different Touch Tree door
  useEffect(() => {
    setSubTriageId(undefined);
    setActiveTab("recomendacoes");
    setSelectedNeuroOptionId(null);
    setIsPlayingVideo(false);
    setChapterIdx(0);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [audienceId]);

  const resolved = resolveAudienceRecommendation(audienceId, subTriageId);
  const { door, subTriage, recommendations } = resolved;
  const chapters = door.welcomeVideoChapters;
  const activeChapter = chapters[chapterIdx] ?? chapters[0];
  const neuroFeedback = selectedNeuroOptionId
    ? evaluateNeuroMicroPractice(audienceId, selectedNeuroOptionId)
    : null;

  // Advance welcome video storyboard chapters cleanly while playing
  useEffect(() => {
    if (!isPlayingVideo) return;
    const timer = window.setInterval(() => {
      setChapterIdx((prev) => {
        if (prev + 1 >= chapters.length) {
          setIsPlayingVideo(false);
          return 0;
        }
        return prev + 1;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlayingVideo, chapters.length]);

  // Optional PT-BR speech narration when voice toggle is enabled by user
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (!isPlayingVideo || !voiceEnabled) return;

    const cleanCaption = activeChapter.caption.replace(/[“”"]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanCaption);
    utterance.lang = "pt-BR";
    utterance.rate = 1.02;
    window.speechSynthesis.speak(utterance);

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [isPlayingVideo, voiceEnabled, activeChapter]);

  const handleToggleVideo = () => {
    setIsPlayingVideo((prev) => !prev);
  };

  const handleOpenLiveChat = () => {
    openGlobalAlegriaChat({ prompt: subTriage.alegriaChatPrompt });
  };

  return (
    <motion.div
      key={door.id}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      id="painel-sra-alegria"
      data-testid="sra-alegria-studio-panel"
      className="scroll-mt-24 relative mt-8 rounded-[24px] bg-[#FFFDF9]/95 dark:bg-[#161C29]/95 border border-[#E5DEC9] dark:border-[#2A3447] overflow-clip shadow-[0_24px_60px_-24px_rgba(22,32,51,0.14)]"
    >
      {/* Subtle 3px official FPT petal ribbon at top */}
      <div
        className="h-1 w-full"
        style={{
          background:
            door.id === "oscs"
              ? "linear-gradient(90deg, #D71765 0%, #FEA917 30%, #FFBD0C 50%, #4EAD2B 74%, #00C2CB 100%)"
              : `linear-gradient(90deg, ${door.petal.hex} 0%, ${door.petal.hex}99 55%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Soft ambient Warm Prism aura kept strictly within container bounds */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-60 dark:opacity-30"
        style={{ background: door.petal.glowRgba }}
        aria-hidden="true"
      />

      <div className="relative p-5 sm:p-8 lg:p-10 space-y-7">
        {/* Studio Header Row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-[#ECE6D9] dark:border-[#263043]">
          <div className="flex items-start gap-4 min-w-0">
            <img
              src={sraAlegriaPortrait}
              alt="Sra. AlegrIA, guia de Inteligência Artificial do Instituto Felicidade para Todos"
              referrerPolicy="no-referrer"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover shrink-0 border border-[#E5DEC9] dark:border-slate-700"
            />
            <div className="space-y-1 min-w-0">
              <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                <span>Orientação personalizada</span>
                <span aria-hidden="true"> · </span>
                <span style={{ color: door.petal.inkHex }} className="dark:text-slate-200 font-semibold">
                  {door.petal.petalName}
                </span>
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#162033] dark:text-white leading-snug">
                Sra. Alegr
                <span style={{ color: door.petal.inkHex }} className="dark:text-[#FFBD0C]">
                  IA
                </span>{" "}
                para {door.shortTitle}
              </h3>
              <p className="text-sm text-[#4A5568] dark:text-slate-300 max-w-2xl leading-relaxed">
                {subTriage.alegriaOpening}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel de recomendações da Sra. AlegrIA"
            className="self-end md:self-start min-w-[44px] min-h-[44px] rounded-xl border border-[#E5DEC9] dark:border-slate-700 text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white hover:bg-[#F5F1E8] dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Sub-triage selector (functional segmented buttons) */}
        {door.subTriages.length > 1 && (
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#4A5568] dark:text-slate-300">
              Refine sua triagem em 1 toque:
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={`Refinar perfil em ${door.shortTitle}`}
            >
              {door.subTriages.map((option) => {
                const isSelected = option.id === subTriage.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSubTriageId(option.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap shrink-0 border ${
                      isSelected
                        ? "bg-[#162033] text-white border-[#162033] dark:bg-white dark:text-[#162033] dark:border-white shadow-sm"
                        : "bg-[#FAF9F5] dark:bg-[#1D2536] text-[#162033] dark:text-slate-200 border-[#E5DEC9] dark:border-slate-700 hover:border-[#162033]/40"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main 2-Column Studio Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (5 cols): Welcome Video Card + Scientific Highlight Quote */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl overflow-hidden border border-[#E5DEC9] dark:border-slate-700 bg-[#162033]">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={welcomeVideoFrame}
                  alt={`Vídeo de boas-vindas da Sra. AlegrIA para ${door.shortTitle}`}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover object-[center_18%] transition-transform duration-700 ${
                    isPlayingVideo && !shouldReduceMotion ? "scale-105" : "scale-100"
                  }`}
                />
                {/* Calibrated bottom scrim preserving full brightness on Sra. AlegrIA's face */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1626]/92 via-[#0D1626]/25 to-transparent"
                  aria-hidden="true"
                />

                {/* Top quiet bar inside player */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#0D1626]/65 text-xs font-medium text-white backdrop-blur-sm tabular-nums">
                    Boas-vindas · {activeChapter.timecode}
                  </span>
                  <button
                    type="button"
                    onClick={() => setVoiceEnabled((v) => !v)}
                    aria-label={voiceEnabled ? "Silenciar narração de voz" : "Ativar narração de voz"}
                    aria-pressed={voiceEnabled}
                    className="min-w-[36px] min-h-[36px] rounded-lg bg-[#0D1626]/65 hover:bg-[#0D1626]/85 text-white inline-flex items-center justify-center transition-colors backdrop-blur-sm"
                  >
                    {voiceEnabled ? (
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Bottom Synchronized Caption + Unobstructed Play/Pause Control */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11px] font-semibold text-[#FFBD0C]">
                      {activeChapter.heading}
                    </p>
                    <p className="text-xs sm:text-sm text-white leading-snug">
                      {activeChapter.caption}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleVideo}
                    aria-label={
                      isPlayingVideo
                        ? "Pausar boas-vindas da Sra. AlegrIA"
                        : "Assistir boas-vindas da Sra. AlegrIA"
                    }
                    className="w-11 h-11 rounded-full bg-[#FFFDF9]/95 hover:bg-white text-[#162033] shadow-lg inline-flex items-center justify-center shrink-0 transition-transform hover:scale-105"
                  >
                    {isPlayingVideo ? (
                      <Pause className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Play className="w-4 h-4 translate-x-0.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Chapter selector rail */}
              <div className="bg-[#FAF9F5] dark:bg-[#1B2334] px-3.5 py-2.5 flex items-center justify-between gap-2 border-t border-[#E5DEC9] dark:border-slate-700">
                <div className="flex items-center gap-1.5 flex-1">
                  {chapters.map((chapter, idx) => (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => {
                        setChapterIdx(idx);
                        setIsPlayingVideo(true);
                      }}
                      aria-label={`Ir para capítulo ${idx + 1}: ${chapter.heading}`}
                      className="flex-1 py-2 group focus-visible:outline-none"
                    >
                      <span
                        className="block h-1.5 rounded-full transition-colors"
                        style={{
                          backgroundColor:
                            idx === chapterIdx
                              ? door.petal.hex
                              : idx < chapterIdx
                                ? `${door.petal.hex}80`
                                : "#DDD6C7",
                        }}
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleToggleVideo}
                  className="text-xs font-semibold text-[#162033] dark:text-slate-100 hover:underline whitespace-nowrap shrink-0 pl-2"
                >
                  {isPlayingVideo ? "Pausar" : "Assistir guia"}
                </button>
              </div>
            </div>

            {/* Scientific / Normative Quoted Anchor */}
            {subTriage.highlightQuote && (
              <blockquote
                className="rounded-2xl p-5 border text-sm leading-relaxed space-y-2"
                style={{
                  backgroundColor: door.petal.softBg,
                  borderColor: door.petal.borderHex,
                }}
              >
                <p className="italic text-[#162033] font-medium">
                  {subTriage.highlightQuote.quote}
                </p>
                <footer className="text-xs text-[#4A5568]">
                  — {subTriage.highlightQuote.attribution}
                </footer>
              </blockquote>
            )}
          </div>

          {/* Right Column (7 cols): Futuristic-Warm Interactive Tabs */}
          <div className="lg:col-span-7 space-y-5">
            <div
              role="tablist"
              aria-label="Abas de orientação da Sra. AlegrIA"
              className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#F4F0E6] dark:bg-[#1E2638]"
            >
              {[
                { id: "recomendacoes" as const, label: "Recomendações da AlegrIA" },
                { id: "neuropratica" as const, label: "Experimente em 45s" },
                { id: "outras-acoes" as const, label: "Outras ações & Chat" },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={active}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-white dark:bg-[#121722] text-[#162033] dark:text-white shadow-sm"
                        : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "recomendacoes" && (
                <motion.div
                  key="recomendacoes"
                  id="panel-recomendacoes"
                  role="tabpanel"
                  aria-labelledby="tab-recomendacoes"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="divide-y divide-[#ECE6D9] dark:divide-[#263043] border-y border-[#ECE6D9] dark:border-[#263043]"
                >
                  {recommendations.map((item, idx) => (
                    <div
                      key={item.id}
                      className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 max-w-xl">
                        <p className="text-xs text-[#64748B] dark:text-slate-400">
                          <span className="font-mono tabular-nums font-semibold text-[#162033] dark:text-slate-200">
                            0{idx + 1}.
                          </span>
                          <span aria-hidden="true"> · </span>
                          <span>{item.tag}</span>
                        </p>
                        <h4 className="font-editorial text-lg font-semibold text-[#162033] dark:text-white leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <Link
                        to={item.route}
                        className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 border"
                        style={
                          idx === 0
                            ? {
                                backgroundColor: "#162033",
                                color: "#FFFFFF",
                                borderColor: "#162033",
                              }
                            : {
                                backgroundColor: "transparent",
                                color: door.petal.inkHex,
                                borderColor: door.petal.borderHex,
                              }
                        }
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "neuropratica" && (
                <motion.div
                  key="neuropratica"
                  id="panel-neuropratica"
                  role="tabpanel"
                  aria-labelledby="tab-neuropratica"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-5"
                >
                  <div className="space-y-1.5">
                    <h4 className="font-editorial text-lg sm:text-xl font-semibold text-[#162033] dark:text-white">
                      {door.neuroExercise.prompt}
                    </h4>
                    <p className="text-sm text-[#4A5568] dark:text-slate-300">
                      {door.neuroExercise.helper}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {door.neuroExercise.options.map((option) => {
                      const picked = selectedNeuroOptionId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={picked}
                          onClick={() => setSelectedNeuroOptionId(option.id)}
                          className={`w-full text-left min-h-[52px] px-4 py-3.5 rounded-xl border text-sm font-medium transition-all flex items-center justify-between gap-3 ${
                            picked
                              ? "bg-[#162033] text-white border-[#162033] dark:bg-white dark:text-[#162033]"
                              : "bg-[#FAF9F5] dark:bg-[#1B2334] text-[#162033] dark:text-slate-100 border-[#E5DEC9] dark:border-slate-700 hover:border-[#162033]/40"
                          }`}
                        >
                          <span>{option.label}</span>
                          {picked && <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>

                  {neuroFeedback && (
                    <div
                      data-testid="neuro-practice-feedback"
                      className="rounded-2xl p-5 border space-y-4"
                      style={{
                        backgroundColor: door.petal.softBg,
                        borderColor: door.petal.borderHex,
                      }}
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#4A5568]">
                          O que diz a Ciência da Felicidade
                        </p>
                        <p className="text-sm text-[#162033] leading-relaxed">
                          {neuroFeedback.neuroscienceInsight}
                        </p>
                      </div>

                      <div className="space-y-1 pt-3 border-t border-[#E5DEC9]">
                        <p className="text-xs font-semibold" style={{ color: door.petal.inkHex }}>
                          Micro-prática aplicada de 60 segundos
                        </p>
                        <p className="text-sm font-medium text-[#162033] leading-relaxed">
                          {neuroFeedback.microPractice60s}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <Link
                          to={neuroFeedback.recommendedRoute}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#162033] hover:bg-[#23324D] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                        >
                          <span>{neuroFeedback.recommendedLabel}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setSelectedNeuroOptionId(null)}
                          className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-[#4A5568] hover:text-[#162033] inline-flex items-center gap-1.5"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Testar outro cenário</span>
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "outras-acoes" && (
                <motion.div
                  key="outras-acoes"
                  id="panel-outras-acoes"
                  role="tabpanel"
                  aria-labelledby="tab-outras-acoes"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-5"
                >
                  <div className="divide-y divide-[#ECE6D9] dark:divide-[#263043] border-y border-[#ECE6D9] dark:border-[#263043]">
                    {door.complementaryActions.map((action) => (
                      <div
                        key={action.route}
                        className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <h4 className="font-semibold text-sm sm:text-base text-[#162033] dark:text-white">
                            {action.label}
                          </h4>
                          <p className="text-sm text-[#4A5568] dark:text-slate-300">
                            {action.detail}
                          </p>
                        </div>
                        <Link
                          to={action.route}
                          className="min-h-[40px] px-4 py-2 rounded-xl border border-[#E5DEC9] dark:border-slate-700 text-xs font-semibold text-[#162033] dark:text-slate-100 hover:bg-[#FAF9F5] dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                        >
                          <span>Explorar</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-sm text-[#4A5568] dark:text-slate-300 max-w-md">
                      Quer montar um plano personalizado ou tirar dúvidas específicas sobre{" "}
                      <strong className="text-[#162033] dark:text-white">{door.shortTitle}</strong>?
                    </p>
                    <button
                      type="button"
                      onClick={handleOpenLiveChat}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#162033] hover:bg-[#23324D] dark:bg-white dark:text-[#162033] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Conversar com a Sra. AlegrIA</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Quiet Action Footer */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B] dark:text-slate-400">
              <span>{door.freePromise} · Caráter educacional e preventivo</span>
              <button
                type="button"
                onClick={handleOpenLiveChat}
                className="font-semibold text-[#162033] dark:text-slate-200 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Perguntar à Sra. AlegrIA agora</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
