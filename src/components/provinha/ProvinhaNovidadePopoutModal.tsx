import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building2,
  Compass,
  Download,
  Gift,
  Heart,
  HeartHandshake,
  Image as ImageIcon,
  RotateCw,
  Sparkles,
  Square,
  Volume2,
  X,
} from "lucide-react";
import {
  BENEFIT_TIERS,
  MARKETING_PARTNERS,
  PEDAGOGICAL_ROADMAP_STEPS,
  PROVINHA_POPOUT_OPEN_EVENT,
  PROVINHA_POPOUT_VOICE_SCRIPT_PT_BR,
  getPartnerById,
  type ProvinhaPopoutTab,
} from "@/lib/provinha-da-alegria/provinhaAlegria2Engine";
import {
  downloadProvinhaDiplomaPdf,
  downloadProvinhaDiplomaPng,
} from "@/lib/provinha-da-alegria/provinhaDiplomaPdf";
import {
  loadProvinhaStore,
  setProvinhaStudentName,
} from "@/lib/provinha-da-alegria/provinhaStorage";
import {
  fetchStudioWavOrFallback,
  speakLivelyPtBr,
  stopLivelyPtBrSpeech,
} from "@/lib/audio/ptBrVoiceEngine";
import { PrestigeDiplomaCanvasPreview } from "./PrestigeDiplomaCanvasPreview";
import { ProvinhaImpactRoulette } from "./ProvinhaImpactRoulette";
import { PartnerEducationModal } from "./PartnerEducationModal";

interface ProvinhaNovidadePopoutModalProps {
  /** Tempo em ms para abertura automática (ex.: 75000 = 1min15s). Use 0 para desativar auto-open. */
  autoOpenDelayMs?: number;
  /** Chave de sessão para evitar reabertura repetitiva na mesma página */
  sessionKey?: string;
}

const EQUALIZER_BARS = [
  { color: "#00C2CB", h1: 5, h2: 15, dur: 0.45 },
  { color: "#4EAD2B", h1: 6, h2: 17, dur: 0.38 },
  { color: "#FFBD0C", h1: 4, h2: 16, dur: 0.52 },
  { color: "#FEA917", h1: 6, h2: 14, dur: 0.41 },
  { color: "#D71765", h1: 5, h2: 17, dur: 0.48 },
] as const;

export function ProvinhaNovidadePopoutModal({
  autoOpenDelayMs = 75_000,
  sessionKey = "ift_provinha_novidade_seen_v2",
}: ProvinhaNovidadePopoutModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ProvinhaPopoutTab>("metodo");
  const [liveName, setLiveName] = useState<string>(() => loadProvinhaStore().studentName || "");
  const [partnerId, setPartnerId] = useState<string>("cultura-viva");

  // Áudio IA PT-BR de acessibilidade + Modal Parceiros da Educação
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const openedViaUserGestureRef = useRef(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);

  const activePartner = getPartnerById(partnerId);
  const issuedAtIso = useRef<string>(new Date().toISOString()).current;

  const stopAudio = useCallback(() => {
    stopLivelyPtBrSpeech();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsSpeaking(false);
    setAudioLoading(false);
  }, []);

  const handleClose = useCallback(() => {
    stopAudio();
    setOpen(false);
    try {
      sessionStorage.setItem(sessionKey, "1");
    } catch {
      // Ignore storage failures
    }
  }, [sessionKey, stopAudio]);

  // Suporte a ?popout=provinha para abertura imediata sob demanda / QA
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("popout") === "provinha") {
      setOpen(true);
    }
  }, []);

  // Escuta evento global para abrir a janela via botões "Entenda melhor o método"
  useEffect(() => {
    const onOpenEvent = (event: Event) => {
      const custom = event as CustomEvent<{ tab?: ProvinhaPopoutTab }>;
      if (custom.detail?.tab) {
        setActiveTab(custom.detail.tab);
      }
      openedViaUserGestureRef.current = true;
      setOpen(true);
    };
    window.addEventListener(PROVINHA_POPOUT_OPEN_EVENT, onOpenEvent);
    return () => window.removeEventListener(PROVINHA_POPOUT_OPEN_EVENT, onOpenEvent);
  }, []);

  // Abertura automática após ~1 minuto e pouco (75s), 1x por sessão, sem atropelar outros modais
  useEffect(() => {
    if (!autoOpenDelayMs || autoOpenDelayMs <= 0) return;
    try {
      if (sessionStorage.getItem(sessionKey) === "1") return;
    } catch {
      // Continue safely
    }

    const timer = window.setTimeout(() => {
      // Não interrompe se outro modal/dialog já estiver aberto
      if (document.querySelector('[role="dialog"]')) return;
      try {
        sessionStorage.setItem(sessionKey, "1");
      } catch {
        // Ignore
      }
      setOpen(true);
    }, autoOpenDelayMs);

    return () => window.clearTimeout(timer);
  }, [autoOpenDelayMs, sessionKey]);

  // Trava scroll e fecha com ESC quando aberto
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [handleClose, open]);

  // Cleanup do Object URL ao desmontar
  useEffect(() => {
    return () => {
      stopLivelyPtBrSpeech();
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
      }
    };
  }, []);

  const startVoiceExplainer = useCallback(async () => {
    setAudioLoading(true);
    let url = audioUrlRef.current;
    if (!url) {
      url = await fetchStudioWavOrFallback("/api/wellbeing-reel/provinha-intro-audio");
      if (url) audioUrlRef.current = url;
    }
    setAudioLoading(false);

    if (url && audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.currentTime = 0;
      try {
        await audioRef.current.play();
        setIsSpeaking(true);
        return;
      } catch {
        // Segue para voz PT-BR natural sem lançar erros
      }
    }

    try {
      setIsSpeaking(true);
      speakLivelyPtBr(PROVINHA_POPOUT_VOICE_SCRIPT_PT_BR, {
        rate: 1,
        onEnd: () => setIsSpeaking(false),
        onUnavailable: () => setIsSpeaking(false),
      });
    } catch {
      setIsSpeaking(false);
    }
  }, []);

  // Auto-play amigável da explicação em áudio PT-BR quando o usuário abre a janela pelo clique
  useEffect(() => {
    if (!open) return;
    if (!openedViaUserGestureRef.current) return;
    openedViaUserGestureRef.current = false;
    const timer = window.setTimeout(() => {
      void startVoiceExplainer();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [open, startVoiceExplainer]);

  const handleToggleVoiceExplainer = async () => {
    if (isSpeaking || audioLoading) {
      stopAudio();
      return;
    }
    await startVoiceExplainer();
  };

  const handleNameChange = (val: string) => {
    const next = val.slice(0, 64);
    setLiveName(next);
    setProvinhaStudentName(next.replace(/\s+/g, " ").trim());
  };

  const sampleDiplomaPayload = {
    studentName: liveName.trim() || "Estudante do Florescimento",
    track: "bem-estar" as const,
    trackLabel: "Formação em Ciência do Bem-Estar (Jovens e Adolescentes)",
    moduleTitle: "As Grandes Mentiras Sobre Ser Feliz",
    gradeTen: 10,
    scorePercent: 100,
    xpEarned: 125,
    certificateCode: "IFT-PA-2026-SOLAR",
    issuedAtIso,
    distinction: true,
    partnerName: activePartner.name,
    partnerCategory: activePartner.category,
    partnerMonogram: activePartner.sealMonogram,
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <div
            key="provinha-novidade-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="provinha-novidade-title"
            className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-5 bg-slate-950/75"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <audio
            ref={audioRef}
            preload="none"
            onEnded={() => setIsSpeaking(false)}
            onError={() => setIsSpeaking(false)}
          />

          {/* Moldura Externa Prisma Solar */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="w-full max-w-5xl max-h-[92vh] rounded-[28px] p-[2px] shadow-[0_32px_90px_-20px_rgba(15,23,42,0.55)] flex flex-col"
            style={{
              background:
                "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
            }}
          >
            <div className="bg-[#FFFDF8] dark:bg-[#0D1524] rounded-[26px] overflow-hidden flex flex-col max-h-[calc(92vh-4px)]">
              {/* Cabeçalho Luminoso + Botão de Voz IA Acessível */}
              <header className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#EDE4D2] dark:border-slate-800 bg-gradient-to-r from-[#FFFDF7] via-[#FEF9EC] to-[#EFFCFC] dark:from-[#0E1728] dark:via-[#121D32] dark:to-[#0E2126] shrink-0 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D71765] dark:text-[#F472B6]">
                      Novidades na Jornada · Provinha da Alegria 2.0
                    </p>
                    <h2
                      id="provinha-novidade-title"
                      className="font-editorial text-2xl sm:text-[28px] font-bold text-[#162033] dark:text-white leading-tight"
                    >
                      Conclua as aulas, crie seu Diplominha ao vivo e gire a Roleta do Bem-Estar!
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Fechar janela de novidades da Provinha da Alegria"
                    className="w-10 h-10 rounded-xl border border-[#E4DAC6] dark:border-slate-700 bg-white/90 dark:bg-slate-900 hover:bg-[#F5EFE2] dark:hover:bg-slate-800 text-[#162033] dark:text-slate-200 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Barra de Acessibilidade em Áudio PT-BR + Abas Funcionais */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  {/* Botão de Áudio IA Acessível */}
                  <button
                    type="button"
                    onClick={() => void handleToggleVoiceExplainer()}
                    aria-pressed={isSpeaking}
                    className={`inline-flex items-center gap-2.5 min-h-[42px] px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      isSpeaking
                        ? "bg-[#162033] text-white border-[#162033] shadow-sm"
                        : "bg-white dark:bg-slate-900 text-[#0B6E75] dark:text-[#2DD4BF] border-[#0B6E75]/35 hover:bg-[#EFFCFC] dark:hover:bg-teal-950/30"
                    }`}
                  >
                    {isSpeaking ? (
                      <Square className="w-3.5 h-3.5 fill-current text-[#FFBD0C]" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {audioLoading
                        ? "Preparando narração PT-BR..."
                        : isSpeaking
                          ? "Pausar explicação em áudio"
                          : "Ouvir explicação em áudio (Acessibilidade PT-BR)"}
                    </span>
                    <span className="inline-flex items-end gap-[2px] h-3.5 ml-0.5" aria-hidden="true">
                      {EQUALIZER_BARS.map((bar, idx) => (
                        <motion.span
                          key={idx}
                          className="w-[3px] rounded-full"
                          style={{ backgroundColor: bar.color }}
                          animate={
                            isSpeaking && !shouldReduceMotion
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
                  </button>

                  {/* 3 Abas Funcionais do Pop-out */}
                  <div
                    role="tablist"
                    aria-label="Explorar novidades da Provinha da Alegria"
                    className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F2ECE0] dark:bg-slate-900 border border-[#E5DAC5] dark:border-slate-800"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "metodo"}
                      onClick={() => setActiveTab("metodo")}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "metodo"
                          ? "bg-white dark:bg-slate-800 text-[#162033] dark:text-white shadow-xs"
                          : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                      }`}
                    >
                      <Compass className="w-3.5 h-3.5 text-[#00B4BE]" aria-hidden="true" />
                      <span>1. Como Funciona</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "diploma"}
                      onClick={() => setActiveTab("diploma")}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "diploma"
                          ? "bg-white dark:bg-slate-800 text-[#162033] dark:text-white shadow-xs"
                          : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                      }`}
                    >
                      <Award className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                      <span>2. Diplominha Ao Vivo</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "roleta"}
                      onClick={() => setActiveTab("roleta")}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "roleta"
                          ? "bg-white dark:bg-slate-800 text-[#162033] dark:text-white shadow-xs"
                          : "text-[#5B6475] dark:text-slate-400 hover:text-[#162033] dark:hover:text-white"
                      }`}
                    >
                      <Gift className="w-3.5 h-3.5 text-[#D71765]" aria-hidden="true" />
                      <span>3. Testar Roleta</span>
                    </button>
                  </div>
                </div>
              </header>

              {/* Corpo Rolável */}
              <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-6">
                {/* ─── ABA 1: INFOGRÁFICO 4 PASSOS + PARCEIROS DA EDUCAÇÃO + NÍVEIS ─── */}
                {activeTab === "metodo" && (
                  <div className="space-y-6">
                    {/* Infográfico Gráfico-Instrucional 4 Passos (com destaque interativo no Passo 03 · Roleta) */}
                    <div className="space-y-3">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                        Jornada Pedagógica em 4 Passos · Neuroaprendizagem &amp; Alegria
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {PEDAGOGICAL_ROADMAP_STEPS.map((step) => {
                          const isRouletteStep = step.stepNumber === "03";
                          return (
                            <div
                              key={step.stepNumber}
                              data-testid={isRouletteStep ? "step-03-roulette-spotlight" : undefined}
                              className={`relative rounded-2xl border p-4 space-y-2 shadow-xs overflow-hidden transition-all ${
                                isRouletteStep
                                  ? "bg-gradient-to-br from-[#FFFBF0] via-[#FFFDF8] to-[#FDF0F5] dark:from-[#1B1928] dark:via-[#151E32] dark:to-[#241322] border-[#E83E8C]/50 ring-2 ring-[#F59E0B]/25"
                                  : "bg-white dark:bg-[#131C2E] border-[#EAE2D1] dark:border-slate-800"
                              }`}
                            >
                              <span
                                className="absolute inset-x-0 top-0 h-1"
                                style={{ backgroundColor: step.accentHex }}
                                aria-hidden="true"
                              />
                              <div className="flex items-center justify-between gap-2">
                                <p
                                  className="font-mono text-xs font-extrabold uppercase tracking-wider"
                                  style={{ color: step.accentHex }}
                                >
                                  Passo {step.stepNumber}
                                </p>
                                {isRouletteStep && (
                                  <div
                                    className={`w-9 h-9 rounded-full p-[2px] shadow-sm shrink-0 ${
                                      shouldReduceMotion ? "" : "animate-[spin_6s_linear_infinite]"
                                    }`}
                                    style={{
                                      background:
                                        "conic-gradient(#00B4BE 0deg 72deg, #D71765 72deg 144deg, #4EAD2B 144deg 216deg, #F59E0B 216deg 288deg, #7C3AED 288deg 360deg)",
                                    }}
                                    aria-hidden="true"
                                  >
                                    <div className="w-full h-full rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center">
                                      <span className="w-2.5 h-2.5 rounded-full bg-[#162033] border border-[#FFBD0C]" />
                                    </div>
                                  </div>
                                )}
                              </div>
                              <h3 className="font-display font-bold text-sm text-[#162033] dark:text-white leading-snug">
                                {step.title}
                              </h3>
                              <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                                {step.description}
                              </p>
                              {isRouletteStep && (
                                <button
                                  type="button"
                                  data-testid="step-03-spin-cta"
                                  onClick={() => setActiveTab("roleta")}
                                  className="mt-1 w-full inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 rounded-xl bg-gradient-to-r from-[#D71765] to-[#F59E0B] hover:opacity-95 text-white text-[11px] font-extrabold shadow-xs cursor-pointer"
                                >
                                  <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Clique para girar agora →</span>
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Bloco Reconhecimentos · Parceiros da Educação + Escala de Benefícios */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                      <div className="lg:col-span-7 rounded-2xl border border-[#E6D5A9] dark:border-amber-800/40 bg-[#FAF6EC] dark:bg-amber-950/20 p-5 space-y-3">
                        <div className="flex items-center gap-2 text-[#0B6E75] dark:text-[#2DD4BF]">
                          <HeartHandshake className="w-4 h-4 shrink-0 text-[#E83E8C]" aria-hidden="true" />
                          <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em]">
                            Reconhecimentos · Parceiros da Educação
                          </span>
                        </div>
                        <h3 className="font-editorial text-xl font-bold text-[#162033] dark:text-white leading-snug">
                          Sua escola ou empresa ajuda a tornar a Ciência da Felicidade cada vez mais gratuita!
                        </h3>
                        <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                          Escolas, livrarias, teatros, empresas e projetos sociais apoiam benefícios
                          educativos com a chancela{" "}
                          <strong className="text-[#162033] dark:text-white">
                            “Oferecimento · Parceiro da Educação”
                          </strong>
                          . Com esse apoio, o Instituto democratiza os cursos até alcançarem
                          gratuidade total, gerando impacto real na família, na escola e na comunidade.
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            data-testid="popout-open-partner-modal-btn"
                            onClick={() => setPartnerModalOpen(true)}
                            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-gradient-to-r from-[#00B4D8] via-[#0B6E75] to-[#E83E8C] hover:opacity-95 text-white text-xs font-extrabold shadow-sm transition-all cursor-pointer"
                          >
                            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                            <span>Quero ser Parceiro da Educação · Saiba como funciona →</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab("diploma")}
                            className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl bg-white dark:bg-slate-900 border border-[#0B6E75]/35 hover:bg-[#EFFCFC] text-[#0B6E75] dark:text-[#2DD4BF] text-xs font-bold transition-colors cursor-pointer"
                          >
                            <Award className="w-4 h-4" aria-hidden="true" />
                            <span>Digitar meu nome no Diplominha</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab("roleta")}
                            className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl bg-[#D71765] hover:bg-[#B81356] text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <Gift className="w-4 h-4" aria-hidden="true" />
                            <span>Girar a Roleta agora</span>
                          </button>
                        </div>
                      </div>

                      {/* Escala de Níveis de Benefício */}
                      <div className="lg:col-span-5 rounded-2xl border border-[#EAE2D1] dark:border-slate-800 bg-white dark:bg-[#131C2E] p-5 space-y-3">
                        <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                          Níveis de Benefícios · Quanto mais aprende, maior o impacto
                        </p>
                        <div className="space-y-2.5">
                          {BENEFIT_TIERS.map((tier) => (
                            <div
                              key={tier.id}
                              className="flex items-start gap-3 p-2.5 rounded-xl bg-[#FAF8F2] dark:bg-slate-900/70 border border-[#EFE8DA] dark:border-slate-800"
                            >
                              <span
                                className="w-3 h-3 rounded-full mt-1 shrink-0"
                                style={{ backgroundColor: tier.accentHex }}
                                aria-hidden="true"
                              />
                              <div>
                                <p className="text-xs font-bold text-[#162033] dark:text-white">
                                  {tier.label}{" "}
                                  <span className="font-normal text-[#5B6475] dark:text-slate-400">
                                    · {tier.modulesRequiredLabel}
                                  </span>
                                </p>
                                <p className="text-[11px] text-[#475569] dark:text-slate-300">
                                  {tier.subtitle}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ─── ABA 2: ATELIER DO DIPLOMINHA AO VIVO + SIMULADOR PARCEIROS DA EDUCAÇÃO ─── */}
                {activeTab === "diploma" && (
                  <div className="space-y-5">
                    <div className="rounded-2xl border border-[#E6D5A9] dark:border-slate-800 bg-white dark:bg-[#131C2E] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                      <div className="md:col-span-7 space-y-1.5">
                        <label
                          htmlFor="popout-live-diploma-name"
                          className="flex items-center gap-1.5 text-xs font-bold text-[#162033] dark:text-white"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                          <span>Digite seu nome e veja seu Diplominha ganhar vida agora</span>
                        </label>
                        <input
                          id="popout-live-diploma-name"
                          type="text"
                          value={liveName}
                          onChange={(e) => handleNameChange(e.target.value)}
                          maxLength={64}
                          placeholder="Escreva seu nome aqui (ex.: Marina Oliveira)"
                          className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-[#FFFDF8] dark:bg-slate-900 text-sm font-semibold text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                        />
                      </div>

                      <div className="md:col-span-5 space-y-1.5">
                        <label
                          htmlFor="popout-partner-select"
                          className="flex items-center gap-1.5 text-xs font-bold text-[#162033] dark:text-white"
                        >
                          <Building2 className="w-3.5 h-3.5 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                          <span>Simular Parceiro da Educação · Oferecimento de:</span>
                        </label>
                        <select
                          id="popout-partner-select"
                          value={partnerId}
                          onChange={(e) => setPartnerId(e.target.value)}
                          className="w-full min-h-[44px] px-3 rounded-xl border border-[#D8CEB8] dark:border-slate-700 bg-[#FFFDF8] dark:bg-slate-900 text-xs sm:text-sm font-medium text-[#162033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75] cursor-pointer"
                        >
                          {MARKETING_PARTNERS.map((partner) => (
                            <option key={partner.id} value={partner.id}>
                              {partner.name} · {partner.shortBadge}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="max-w-3xl mx-auto">
                      <PrestigeDiplomaCanvasPreview
                        studentName={liveName}
                        track="bem-estar"
                        trackLabel="Formação em Ciência do Bem-Estar (Jovens e Adolescentes)"
                        moduleTitle="As Grandes Mentiras Sobre Ser Feliz"
                        gradeTen={10}
                        scorePercent={100}
                        xpEarned={125}
                        certificateCode="IFT-PA-2026-SOLAR"
                        issuedAtIso={issuedAtIso}
                        distinction
                        partnerName={activePartner.name}
                        partnerCategory={activePartner.category}
                        partnerMonogram={activePartner.sealMonogram}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveTab("roleta")}
                        className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#D71765] hover:bg-[#B81356] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
                      >
                        <Gift className="w-4 h-4" aria-hidden="true" />
                        <span>Próximo passo: Girar a Roleta do Bem-Estar</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => downloadProvinhaDiplomaPng(sampleDiplomaPayload)}
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl border border-[#D4B15C]/80 bg-[#FFF9EB] hover:bg-[#FCEFD2] text-[#7A5410] text-xs font-bold transition-colors cursor-pointer"
                        >
                          <ImageIcon className="w-4 h-4" aria-hidden="true" />
                          <span>Baixar Prévia PNG</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadProvinhaDiplomaPdf(sampleDiplomaPayload)}
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#0B6E75] hover:bg-[#095A60] text-white text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>Baixar Prévia PDF 300 DPI</span>
                        </button>
                      </div>
                    </div>

                    {/* Atalho de Gratidão no Diplominha: Mural de Gentilezas (Kudos) */}
                    <div className="rounded-2xl border border-[#D71765]/25 bg-gradient-to-r from-[#FDF0F5] via-[#FFFDF8] to-[#EFFCFC] dark:from-pink-950/25 dark:via-[#131C2E] dark:to-teal-950/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="shrink-0 w-9 h-9 rounded-xl bg-[#D71765]/12 text-[#D71765] dark:text-pink-300 flex items-center justify-center">
                          <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                        </span>
                        <div className="space-y-0.5">
                          <p className="text-xs sm:text-sm font-bold text-[#162033] dark:text-white">
                            Quer celebrar sua conquista enviando um Kudo?
                          </p>
                          <p className="text-xs text-[#475569] dark:text-slate-300">
                            Deixe um cartão de gratidão para um professor, colega ou familiar no Mural de Gentilezas.
                          </p>
                        </div>
                      </div>
                      <Link
                        to="/mural-gentilezas"
                        onClick={handleClose}
                        data-testid="popout-diploma-kudos-cta"
                        className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#D71765] hover:bg-[#B81356] text-white text-xs font-extrabold shadow-xs transition-colors whitespace-nowrap shrink-0"
                      >
                        <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Abrir Mural de Gentilezas</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}

                {/* ─── ABA 3: ROLETA DO BEM-ESTAR & IMPACTO POSITIVO ─── */}
                {activeTab === "roleta" && (
                  <ProvinhaImpactRoulette
                    studentName={liveName}
                    partnerId={partnerId}
                    compact
                  />
                )}
              </div>

              {/* Rodapé com CTA Direto para a Provinha Real */}
              <footer className="px-5 sm:px-7 py-3.5 border-t border-[#EDE4D2] dark:border-slate-800 bg-[#FAF6EC] dark:bg-[#0B1220] flex flex-wrap items-center justify-between gap-3 shrink-0">
                <p className="text-xs text-[#5B6475] dark:text-slate-400">
                  Gratuito · Sem cadastro obrigatório · Diplominha 300 DPI + Roleta do Impacto
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="min-h-[40px] px-4 rounded-xl text-xs font-semibold text-[#475569] dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Continuar explorando
                  </button>
                  <Link
                    to="/mural-gentilezas"
                    onClick={handleClose}
                    data-testid="popout-footer-kudos-cta"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl border border-[#D71765]/35 bg-white dark:bg-slate-900 hover:bg-[#FDF0F5] dark:hover:bg-pink-950/30 text-[#9F1249] dark:text-pink-300 text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <Heart className="w-3.5 h-3.5 text-[#D71765]" aria-hidden="true" />
                    <span>Mural de Gentilezas</span>
                  </Link>
                  <Link
                    to="/provinha-da-alegria/bem-estar/mentiras"
                    onClick={handleClose}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-[#0B6E75] hover:bg-[#095A60] text-white text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
                  >
                    <span>Fazer Provinha do Módulo 01</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </footer>
            </div>
          </motion.div>
        </div>
      )}
      </AnimatePresence>
      <PartnerEducationModal
        open={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        sourcePage={typeof window !== "undefined" ? window.location.pathname : "/"}
      />
    </>
  );
}
