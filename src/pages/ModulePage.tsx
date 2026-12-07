import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Crown,
  ExternalLink,
  FlaskConical,
  Info,
  Layers,
  Lightbulb,
  Lock,
  Maximize2,
  MessageCircle,
  Play,
  Quote,
  Sparkles,
  Target,
  X,
  Zap,
} from "lucide-react";
import {
  evidenceItems,
  flashcards,
  modules,
  quizQuestions,
  videoLessons,
} from "@/data/courseData";
import {
  coDesignTemplates,
  debateTopics,
  moduleContents,
  poems,
  simulatorScenarios,
} from "@/data/moduleContents";
import {
  getModuleEditorialConfig,
  MODULE_ACTIVITIES_CATALOG,
  MODULE_ACTIVITY_PHASES,
  type LearningPhaseId,
} from "@/data/moduleEditorialConfig";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExternalResourceNotice from "@/components/learning/ExternalResourceNotice";
import { YouTubePtBrPlayer } from "@/components/learning/YouTubePtBrPlayer";
import { AlegriaFAB } from "@/components/AlegriaCTA";
import InlineActivities from "@/components/learning/InlineActivities";
import ModuleNarrativeBriefing from "@/components/youth-academy/ModuleNarrativeBriefing";
import { ProvinhaLaunchBanner } from "@/components/provinha/ProvinhaLaunchBanner";
import { ProvinhaNovidadePopoutModal } from "@/components/provinha/ProvinhaNovidadePopoutModal";
import { EducatorStudioModuleBanner } from "@/components/estudio-educador/EducatorStudioModuleBanner";
import CinemaMotionReelV2 from "@/components/wellbeing-science/CinemaMotionReelV2";
import ModuleLessonsZigZagSection from "@/components/learning/ModuleLessonsZigZagSection";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useProgress } from "@/hooks/useProgress";
import { useSubscription } from "@/hooks/useSubscription";
import { trackEngagement } from "@/lib/engagement";
import { supabase } from "@/integrations/supabase/client";
import { DemoModeBanner } from "@/components/conversion/ExperimentationOfferModal";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";
import alegriaStudioAvatar from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";

const auditStatusMeta = {
  verificado: {
    Icon: CheckCircle2,
    label: "Verificado",
    textClass: "text-emerald-700 dark:text-emerald-400",
  },
  parcial: {
    Icon: Info,
    label: "Evidência parcial",
    textClass: "text-amber-700 dark:text-amber-400",
  },
  simplificação: {
    Icon: AlertTriangle,
    label: "Simplificação didática",
    textClass: "text-rose-700 dark:text-rose-400",
  },
} as const;

function isActivityAvailableForModule(key: string, moduleId: string): boolean {
  switch (key) {
    case "quiz":
      return quizQuestions.some((q) => q.module === moduleId);
    case "flashcards":
      return flashcards.some((f) => f.module === moduleId);
    case "evidence":
      return evidenceItems.some((e) => e.module === moduleId);
    case "simulator":
      return simulatorScenarios.some((s) => s.module === moduleId);
    case "debate":
      return debateTopics.some((d) => d.module === moduleId);
    case "poetry":
      return poems.some((p) => p.module === moduleId);
    case "codesign":
      return coDesignTemplates.some((c) => c.module === moduleId);
    default:
      return true;
  }
}

export default function ModulePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { hasFeature, loading: subLoading } = useSubscription();
  const { trackActivity } = useProgress();

  const mod = modules.find((m) => m.id === id);
  const content = id ? moduleContents[id] : undefined;
  const videos = useMemo(
    () => (id ? videoLessons.filter((v) => v.module === id) : []),
    [id],
  );

  const [selectedVideo, setSelectedVideo] = useState<(typeof videoLessons)[0] | null>(null);
  const [showVideoPanel, setShowVideoPanel] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [watchedVideoIds, setWatchedVideoIds] = useState<string[]>([]);
  const [activePhase, setActivePhase] = useState<LearningPhaseId>("all");
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [hasSession, setHasSession] = useState<boolean | null>(null);

  // Reset image fallback & filter state when switching between modules
  useEffect(() => {
    setHeroImgFailed(false);
    setActivePhase("all");
    setShowVideoPanel(false);
    setSelectedVideo(null);
    setActiveVideoId(null);
  }, [id]);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (active) setHasSession(Boolean(session));
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setHasSession(Boolean(session));
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Gate de módulo: no modo demonstração (visitante) ou plano com "modules",
  // permite experimentação fluida sem bloqueio forçado de cadastro.
  const moduleAllowed =
    subLoading ||
    hasSession === false ||
    hasFeature("modules") ||
    (id === "mentiras" && hasFeature("module_1"));

  useEffect(() => {
    if (id && moduleAllowed && !subLoading) {
      void trackEngagement("module_view", { module_id: id });
    }
  }, [id, moduleAllowed, subLoading]);

  // Auto-open the video panel when returning from an activity via ?video=<youtubeId>
  useEffect(() => {
    const videoParam = searchParams.get("video");
    if (videoParam && !showVideoPanel) {
      const found = videos.find((x) => x.youtubeId === videoParam);
      if (found) {
        setSelectedVideo(found);
        setActiveVideoId(found.youtubeId);
        setShowVideoPanel(true);
        setTimeout(() => {
          document
            .getElementById("video-panel")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, videos.length]);

  const availableActivities = useMemo(() => {
    if (!id) return [];
    return MODULE_ACTIVITIES_CATALOG.filter((act) =>
      isActivityAvailableForModule(act.key, id),
    );
  }, [id]);

  const filteredActivities = useMemo(() => {
    if (activePhase === "all") return availableActivities;
    return availableActivities.filter((act) => act.phase === activePhase);
  }, [availableActivities, activePhase]);

  const phaseCounts = useMemo(() => {
    const counts: Record<LearningPhaseId, number> = {
      all: availableActivities.length,
      compreender: 0,
      treinar: 0,
      praticar: 0,
      criar: 0,
    };
    for (const act of availableActivities) {
      counts[act.phase] += 1;
    }
    return counts;
  }, [availableActivities]);

  // Premium lock state (authenticated free user accessing modules 2-5)
  if (!subLoading && !moduleAllowed) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-2xl mx-auto px-4 pt-28 pb-20 text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <Lock className="w-7 h-7 text-primary" aria-hidden="true" />
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground mb-3">
            Módulo exclusivo para assinantes
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-7">
            Este módulo integra a trilha completa de Ciência do Bem-Estar. Conheça os planos para
            desbloquear todos os 5 módulos, ferramentas avançadas e mentoria ilimitada com a
            AlegrIA.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => navigate("/#planos")}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-95 transition-opacity"
            >
              <Crown className="w-4 h-4" aria-hidden="true" />
              Ver Planos
            </button>
            <button
              type="button"
              onClick={() => navigate("/ciencia-do-bem-estar#modulos")}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl border border-border bg-card text-foreground font-semibold text-sm hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Voltar aos módulos
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!mod || !content || !id) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-xl mx-auto px-4 pt-28 pb-20 text-center">
          <h1 className="font-editorial text-2xl font-semibold text-foreground">
            Módulo não encontrado
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Escolha um dos 5 módulos disponíveis na trilha de Ciência do Bem-Estar.
          </p>
          <button
            type="button"
            onClick={() => navigate("/ciencia-do-bem-estar#modulos")}
            className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Voltar aos módulos do curso
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  const editorial = getModuleEditorialConfig(mod.id);
  const ModuleIcon = editorial.icon;
  const prevMod = mod.number > 1 ? modules[mod.number - 2] : null;
  const nextMod = mod.number < modules.length ? modules[mod.number] : null;

  const handleWatchVideo = (video: (typeof videoLessons)[0]) => {
    setSelectedVideo(video);
    setActiveVideoId(video.youtubeId);
    setShowVideoPanel(true);
    setWatchedVideoIds((prev) => (prev.includes(video.id) ? prev : [...prev, video.id]));
    const params = new URLSearchParams(searchParams);
    params.set("video", video.youtubeId);
    setSearchParams(params, { replace: true });
    trackActivity({
      moduleId: id,
      activityType: "video",
      activityId: video.id,
      data: { title: video.titlePt },
    });
    setTimeout(() => {
      document
        .getElementById("video-panel")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const closeVideoPanel = () => {
    setShowVideoPanel(false);
    const params = new URLSearchParams(searchParams);
    params.delete("video");
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-ui flex flex-col">
      <Navbar />

      {/* ─── 1. LUMINOUS "ESTÚDIO SOLAR PRISMÁTICO" EDITORIAL HERO BAND ─── */}
      <header
        className={`relative isolate overflow-hidden ${editorial.solarSurfaceClass} border-b border-[#E6DFD2] dark:border-[#242E42] pt-16`}
      >
        {/* Subtle Ambient Golden-Prism Sunrise Halo (never overpowering, pure airy warmth) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full opacity-35 dark:opacity-20 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${editorial.solarGlowHex}40 0%, rgba(0,194,203,0.14) 55%, transparent 75%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-[380px] h-[380px] rounded-full opacity-30 dark:opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(0,194,203,0.28) 0%, rgba(255,189,12,0.18) 50%, transparent 75%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-9 lg:pt-8 lg:pb-11">
          {/* Top Navigation Bar + Quick Module Switcher (moved cleanly up here so floating Sra. AlegrIA never overlaps!) */}
          <nav
            aria-label="Navegação do módulo"
            className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-4 border-b border-[#EAE2D3]/80 dark:border-white/10 text-xs"
          >
            <Link
              to="/ciencia-do-bem-estar#modulos"
              className="inline-flex items-center gap-2 font-semibold text-[#334155] dark:text-slate-200 hover:text-[#162033] dark:hover:text-white transition-colors min-h-[36px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] rounded-lg"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Voltar aos módulos de Ciência do Bem-Estar</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <div className="hidden md:flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B6475] dark:text-slate-400 tabular-nums">
                <span>Ciência do Bem-Estar</span>
                <span aria-hidden="true">/</span>
                <span className="text-[#162033] dark:text-white font-bold">
                  Módulo {editorial.numberLabel} de 0{modules.length}
                </span>
              </div>

              <div
                className="flex items-center gap-1 shrink-0"
                aria-label="Trocar de módulo"
              >
                {modules.map((m) => {
                  const isCurrent = m.id === mod.id;
                  return (
                    <Link
                      key={m.id}
                      to={`/module/${m.id}`}
                      aria-current={isCurrent ? "page" : undefined}
                      title={`Módulo ${m.number}: ${m.title}`}
                      className={`min-w-[34px] min-h-[34px] px-2 rounded-lg font-mono text-xs font-bold tabular-nums inline-flex items-center justify-center transition-all ${
                        isCurrent
                          ? "text-white shadow-xs"
                          : "bg-white/85 dark:bg-white/10 text-[#334155] dark:text-slate-200 hover:bg-white dark:hover:bg-white/20 border border-[#E4DDD0] dark:border-white/15"
                      }`}
                      style={isCurrent ? { backgroundColor: editorial.accentHex } : undefined}
                    >
                      0{m.number}
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>

          {/* Two-Column Luminous Cinema Stage: Left Editorial Lockup | Right Interactive Cinema Reel V2.0 */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              {/* Kicker with Luminous Icon Tile + 5-Petal Institute Equalizer Accent */}
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#334155] dark:text-slate-200 mb-4">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white dark:bg-white/10 border border-[#E4DDD0] dark:border-white/15 shadow-2xs shrink-0"
                  style={{ color: editorial.accentHex }}
                >
                  <ModuleIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{editorial.kicker}</span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[3.05rem] font-bold leading-[1.09] tracking-tight text-[#162033] dark:text-white [text-wrap:balance]">
                {editorial.headlinePrimary}{" "}
                <span className={editorial.badgeClass}>
                  {editorial.headlineAccent}
                </span>
              </h1>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569] dark:text-slate-300 max-w-xl">
                {mod.subtitle}
              </p>

              {/* Clean Unboxed Metadata Line */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#475569] dark:text-slate-300 tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-[#162033] dark:text-white font-bold">
                  <Clock className="w-3.5 h-3.5" style={{ color: editorial.accentHex }} aria-hidden="true" />
                  {mod.duration}
                </span>
                <span aria-hidden="true">·</span>
                <span>{videos.length} aulas em vídeo</span>
                <span aria-hidden="true">·</span>
                <span>{availableActivities.length} dinâmicas ativas</span>
                <span aria-hidden="true">·</span>
                <span>{content.scientificNotes.length} notas auditadas</span>
              </div>

              {/* Dominant Focal CTA + Tactile Luminous Secondary Action */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {videos.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleWatchVideo(videos[0])}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl text-sm font-bold text-white shadow-md hover:opacity-95 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                    style={{ backgroundColor: editorial.accentHex }}
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Assistir Aula 1</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}

                <a
                  href="#dinamicas-modulo"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl text-sm font-bold text-[#162033] dark:text-white bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 border border-[#DFD7C8] dark:border-white/20 shadow-2xs transition-colors whitespace-nowrap"
                >
                  <Layers className="w-4 h-4 text-[#0B6E75] dark:text-[#2DD4BF]" aria-hidden="true" />
                  <span>Explorar {availableActivities.length} Dinâmicas</span>
                </a>
              </div>
            </div>

            {/* Right Showcase Stage: CinemaMotionReelV2 (Module 01) or Luminous Solar Prism Frame (Modules 02–05) */}
            <div className="lg:col-span-6">
              {editorial.welcomeDeckId ? (
                <CinemaMotionReelV2
                  deckId={editorial.welcomeDeckId}
                  onPrimaryAction={
                    videos.length > 0 ? () => handleWatchVideo(videos[0]) : undefined
                  }
                />
              ) : (
                <div
                  className="rounded-[26px] p-[1.5px] shadow-[0_24px_60px_-20px_rgba(22,32,51,0.18)]"
                  style={{
                    background:
                      "linear-gradient(135deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
                  }}
                >
                  <div className="relative rounded-[24.5px] overflow-hidden aspect-[16/10] bg-[#FAF6EE] dark:bg-[#171F30]">
                    {!heroImgFailed && (
                      <img
                        src={editorial.heroImage}
                        alt={editorial.heroImageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgFailed(true)}
                        className={`w-full h-full object-cover ${editorial.heroObjectPosition}`}
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101828]/70 via-transparent to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFBD0C]">
                        Semana {mod.week} · Ciência da Felicidade
                      </p>
                      <p className="font-display font-bold text-base sm:text-lg leading-snug mt-0.5">
                        {mod.title}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Clean Integrated Editorial Concepts Rail */}
          <div className="mt-8 pt-4 border-t border-[#EAE2D3]/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#475569] dark:text-slate-300">
              <span className="inline-flex items-end gap-0.5 h-3 mr-1" aria-hidden="true">
                <span className="w-[3px] h-1.5 rounded-full bg-[#00C2CB]" />
                <span className="w-[3px] h-2 rounded-full bg-[#4EAD2B]" />
                <span className="w-[3px] h-2.5 rounded-full bg-[#FFBD0C]" />
                <span className="w-[3px] h-3 rounded-full bg-[#D71765]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5B6475] dark:text-slate-400">
                Conceitos-chave:
              </span>
              {mod.concepts.map((concept, idx) => (
                <span key={concept} className="inline-flex items-center gap-2.5">
                  <span className="text-[#162033] dark:text-slate-100 font-semibold">{concept}</span>
                  {idx < mod.concepts.length - 1 && (
                    <span className="text-[#94A3B8]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Continuous 5-Petal Institute Rainbow Horizon Hairline */}
        <div
          className="h-1 w-full"
          style={{
            background:
              "linear-gradient(90deg, #00C2CB 0%, #4EAD2B 26%, #FFBD0C 52%, #FEA917 76%, #D71765 100%)",
          }}
          aria-hidden="true"
        />
      </header>

      {/* ─── MAIN EDITORIAL CONTENT ─── */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
        {/* Guest Demo Mode Banner */}
        {hasSession === false && (
          <DemoModeBanner
            programLabel={`Ciência do Bem-Estar · Módulo 0${mod.number}`}
            redirectPath={`/module/${id}`}
          />
        )}

        {/* ─── PERSISTENT SPLIT VIDEO + INLINE ACTIVITIES STUDIO ─── */}
        <AnimatePresence>
          {showVideoPanel && activeVideoId && selectedVideo && (
            <motion.section
              id="video-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-card border border-border overflow-hidden scroll-mt-24 shadow-sm"
              aria-label="Painel da aula em vídeo"
            >
              <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-border bg-muted/30">
                <div className="min-w-0 flex-1">
                  <p
                    className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${editorial.badgeClass}`}
                  >
                    Assistindo agora · Aula 0{selectedVideo.order}
                    {selectedVideo.duration ? ` · ${selectedVideo.duration}` : ""}
                  </p>
                  <h2 className="font-editorial text-lg sm:text-xl font-semibold text-foreground truncate mt-0.5">
                    {selectedVideo.titlePt}
                  </h2>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted border border-border transition-colors whitespace-nowrap"
                    aria-label="Abrir vídeo no YouTube em nova aba"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>YouTube</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeVideoPanel}
                    className="min-w-[36px] min-h-[36px] rounded-lg inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    aria-label="Fechar painel do vídeo"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5">
                <div className="lg:col-span-3 p-5 sm:p-6">
                  <YouTubePtBrPlayer lesson={selectedVideo} />
                  <ExternalResourceNotice
                    title={selectedVideo.titlePt}
                    platform="YouTube"
                    sourceUrl={`https://www.youtube.com/watch?v=${activeVideoId}&hl=pt&cc_load_policy=1&cc_lang_pref=pt`}
                  />
                  <button
                    type="button"
                    onClick={closeVideoPanel}
                    className="mt-3 w-full lg:hidden inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-xl bg-muted text-foreground text-xs font-semibold hover:bg-muted/80 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Fechar aula e voltar ao módulo</span>
                  </button>
                </div>

                <div className="lg:col-span-2 p-5 sm:p-6 lg:border-l border-t lg:border-t-0 border-border bg-muted/20 flex flex-col justify-between gap-4">
                  <InlineActivities
                    moduleId={id}
                    backHref={`/module/${id}?video=${activeVideoId}`}
                    backLabel={`Aula ${selectedVideo.order}: ${selectedVideo.titlePt}`}
                  />
                  <button
                    type="button"
                    onClick={closeVideoPanel}
                    className="hidden lg:inline-flex w-full items-center justify-center gap-2 min-h-[40px] px-4 rounded-xl border border-border bg-card text-foreground text-xs font-semibold hover:bg-muted transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Recolher painel de vídeo</span>
                  </button>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ─── 1. PROTAGONIST IMMEDIATELY AFTER HERO: ZIG-ZAG SOLAR PRISM VIDEO LESSONS ─── */}
        <ModuleLessonsZigZagSection
          videos={videos}
          moduleDuration={mod.duration}
          activeVideoId={activeVideoId}
          showVideoPanel={showVideoPanel}
          watchedVideoIds={watchedVideoIds}
          fallbackHeroImage={editorial.heroImage}
          fallbackHeroAlt={editorial.heroImageAlt}
          moduleAccentHex={editorial.accentHex}
          moduleBadgeClass={editorial.badgeClass}
          onSelectVideo={handleWatchVideo}
        />

        {/* ─── 2. LUMINOUS SOLAR PRISM DEEP-DIVE: INSIGHT-CHAVE + REWIREMENT + NARRATIVE LAB ─── */}
        <section aria-labelledby="deep-dive-heading" className="space-y-6 pt-2">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                <span className="w-[3px] h-1.5 rounded-full bg-[#00C2CB]" />
                <span className="w-[3px] h-2 rounded-full bg-[#4EAD2B]" />
                <span className="w-[3px] h-2.5 rounded-full bg-[#FFBD0C]" />
                <span className="w-[3px] h-3 rounded-full bg-[#D71765]" />
              </span>
              <p className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${editorial.badgeClass}`}>
                02 · Síntese Científica, Prática &amp; Laboratório
              </p>
            </div>
            <h2
              id="deep-dive-heading"
              className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-[#162033] dark:text-white"
            >
              Aprofunde, Teste e Coloque em Ação
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Key Insight — Solar Prism Frame */}
            <div
              className="lg:col-span-7 rounded-[26px] p-[1.5px] shadow-[0_14px_34px_-16px_rgba(22,32,51,0.14)]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,194,203,0.5) 0%, rgba(78,173,43,0.38) 28%, rgba(255,189,12,0.55) 55%, rgba(215,23,101,0.45) 100%)",
              }}
            >
              <article className="h-full rounded-[24.5px] bg-gradient-to-br from-white via-[#FFFDF8] to-[#FFF6EB] dark:from-[#161F31] dark:via-[#182236] dark:to-[#1F1E2E] p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-9 w-9 rounded-xl border border-[#E8DFCE] dark:border-white/15 bg-white dark:bg-white/10 inline-flex items-center justify-center shrink-0 shadow-2xs"
                        style={{ color: editorial.accentHex }}
                        aria-hidden="true"
                      >
                        <Lightbulb className="w-4 h-4 dark:hidden" />
                        <Lightbulb
                          className="w-4 h-4 hidden dark:inline"
                          style={{ color: editorial.accentLightHex }}
                        />
                      </span>
                      <p
                        className={`font-mono text-xs font-extrabold uppercase tracking-[0.14em] ${editorial.badgeClass}`}
                      >
                        Insight-Chave do Módulo
                      </p>
                    </div>

                    <span className="inline-flex items-end gap-0.5 h-3.5" aria-hidden="true">
                      <span className="w-[3px] h-1.5 rounded-full bg-[#00C2CB]" />
                      <span className="w-[3px] h-2 rounded-full bg-[#4EAD2B]" />
                      <span className="w-[3px] h-2.5 rounded-full bg-[#FFBD0C]" />
                      <span className="w-[3px] h-3.5 rounded-full bg-[#D71765]" />
                    </span>
                  </div>

                  <blockquote className="font-editorial text-xl sm:text-2xl font-bold text-[#162033] dark:text-white leading-snug [text-wrap:balance]">
                    “{content.keyInsight}”
                  </blockquote>
                </div>

                <p className="pt-4 border-t border-[#EAE2D3] dark:border-white/10 text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                  Síntese conceitual curada pelo Instituto Felicidade para Todos com foco em
                  transferência prática para o cotidiano escolar e pessoal.
                </p>
              </article>
            </div>

            {/* Rewirement Weekly Action Challenge — Solar Prism Mint/Warm Frame */}
            <div
              className="lg:col-span-5 rounded-[26px] p-[1.5px] shadow-[0_14px_34px_-16px_rgba(11,110,117,0.16)]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(11,110,117,0.48) 0%, rgba(78,173,43,0.45) 45%, rgba(255,189,12,0.5) 100%)",
              }}
            >
              <article className="h-full rounded-[24.5px] bg-gradient-to-br from-white via-[#F9FEFE] to-[#EFFCFC] dark:from-[#161F31] dark:via-[#152433] dark:to-[#12292E] p-6 sm:p-8 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-9 w-9 rounded-xl border border-[#DCEEEB] dark:border-white/15 bg-white dark:bg-white/10 text-[#0B6E75] dark:text-[#2DD4BF] inline-flex items-center justify-center shrink-0 shadow-2xs"
                      aria-hidden="true"
                    >
                      <Zap className="w-4 h-4" />
                    </span>
                    <p className="font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-[#0B6E75] dark:text-[#2DD4BF]">
                      Rewirement · Desafio de Ação
                    </p>
                  </div>

                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#162033] dark:text-white leading-snug">
                    {content.rewirement.theme}
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#5B6475] dark:text-slate-400">
                    Prática: <strong className="text-[#162033] dark:text-white">{content.rewirement.action}</strong>
                  </p>
                  <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                    {content.rewirement.challenge}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DFECEA] dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold tabular-nums text-[#475569] dark:text-slate-300">
                    Ação intencional · 5 min/dia
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(`/challenge21?module=${id}`)}
                    className="min-h-[36px] px-3.5 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Registrar hábito</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </div>
          </div>

          {/* Harmonized Instructional Narrative + PERMA+V + Animated Lab + Arsenal + Passport */}
          <ModuleNarrativeBriefing moduleId={id} />
        </section>

        {/* ─── 3. ACTIVE LEARNING ECOSYSTEM (FILTERABLE BY PEDAGOGICAL PHASE) ─── */}
        <section
          id="dinamicas-modulo"
          aria-labelledby="activities-heading"
          className="space-y-6 scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p
                className={`font-mono text-xs font-bold uppercase tracking-[0.14em] mb-1.5 ${editorial.badgeClass}`}
              >
                03 · Ecossistema de Aprendizagem Ativa
              </p>
              <h2
                id="activities-heading"
                className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
              >
                {availableActivities.length} Dinâmicas Práticas deste Módulo
              </h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Cada atividade concluída soma{" "}
                <strong className="font-mono tabular-nums text-foreground font-semibold">
                  +5 XP
                </strong>{" "}
                e consolida a teoria em hábito real. Filtre por etapa cognitiva ou explore
                livremente.
              </p>
            </div>

            {/* Clean Segmented Filter Control (allowed functional filter tabs) */}
            <div
              role="tablist"
              aria-label="Filtrar dinâmicas por ciclo cognitivo"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-muted/70 border border-border self-start lg:self-auto"
            >
              {MODULE_ACTIVITY_PHASES.map((phase) => {
                const isSelected = activePhase === phase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePhase(phase.id)}
                    className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      isSelected
                        ? "bg-card text-foreground shadow-xs border border-border"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {phase.label} ({phaseCounts[phase.id]})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredActivities.map((act) => {
              const ActIcon = act.Icon;
              return (
                <button
                  key={act.key}
                  type="button"
                  onClick={() => navigate(`${act.path}?module=${id}`)}
                  aria-label={`Abrir ${act.title} para o módulo ${mod.number}`}
                  className="group rounded-2xl bg-card border border-border hover:border-foreground/30 p-5 text-left flex flex-col justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      {act.key === "alegria" ? (
                        <img
                          src={alegriaStudioAvatar}
                          alt=""
                          aria-hidden="true"
                          className="h-10 w-10 rounded-xl object-cover object-top border border-border shrink-0"
                        />
                      ) : (
                        <span
                          className="h-10 w-10 rounded-xl bg-muted/70 border border-border flex items-center justify-center text-foreground group-hover:bg-muted transition-colors shrink-0"
                          aria-hidden="true"
                        >
                          <ActIcon className="w-4 h-4" strokeWidth={1.85} />
                        </span>
                      )}
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        {act.phaseLabel}
                      </span>
                    </div>

                    <h3 className="font-ui font-semibold text-sm sm:text-base text-foreground leading-snug">
                      {act.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {act.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                    <span>Abrir prática</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ─── 4.5. PROVINHA DA ALEGRIA (AVALIAÇÃO ONLINE + DIPLOMINHA + PRÊMIOS) ─── */}
        {id && <ProvinhaLaunchBanner track="bem-estar" moduleId={id} />}

        {/* ─── 5. EDITORIAL OVERVIEW + LEARNING OBJECTIVES (ASYMMETRIC 7/5 SPLIT) ─── */}
        <section
          aria-labelledby="overview-heading"
          className="pt-4 border-t border-border"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p
                  className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 ${editorial.badgeClass}`}
                >
                  03 · Fundamentação & Contexto
                </p>
                <h2
                  id="overview-heading"
                  className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
                >
                  Visão Geral do Módulo
                </h2>
                <p className="mt-4 text-base text-muted-foreground leading-relaxed max-w-[68ch]">
                  {content.overview}
                </p>
              </div>

              {/* Guided Reflection Block */}
              <div className="rounded-2xl bg-muted/40 dark:bg-card border border-border p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2.5">
                  <Quote className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pergunta Reflexiva</span>
                </div>
                <p className="font-editorial text-lg sm:text-xl text-foreground leading-relaxed">
                  {content.reflectionQuestion}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-card border border-border p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
                <Target className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Objetivos de Aprendizagem</span>
              </div>
              <ol className="space-y-4">
                {content.learningObjectives.map((obj, idx) => (
                  <li key={obj} className="flex items-start gap-3.5">
                    <span
                      className="h-7 w-7 rounded-lg border border-border bg-muted/60 font-mono text-xs font-bold tabular-nums inline-flex items-center justify-center shrink-0 mt-0.5 text-foreground"
                      aria-hidden="true"
                    >
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-foreground/90 leading-relaxed">{obj}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ─── 6. SCIENTIFIC AUDIT (DUAL-CODED PROTOCOL) ─── */}
        <section
          aria-labelledby="audit-heading"
          className="pt-4 border-t border-border space-y-6"
        >
          <div className="max-w-2xl">
            <p
              className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 ${editorial.badgeClass}`}
            >
              04 · Protocolo Anti-Alucinação
            </p>
            <h2
              id="audit-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-foreground flex items-center gap-2.5"
            >
              <FlaskConical className="w-6 h-6 text-muted-foreground shrink-0" aria-hidden="true" />
              <span>Auditoria Científica das Fontes</span>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Transparência metodológica: cada afirmação central do módulo é classificada quanto ao
              grau de consenso empírico, com nuances e referências originais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {content.scientificNotes.map((note) => {
              const meta = auditStatusMeta[note.status];
              const StatusIcon = meta.Icon;
              return (
                <article
                  key={note.claim}
                  className="rounded-2xl bg-card border border-border p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    {/* Dual-coded status indicator: explicit icon + text label */}
                    <div
                      className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] ${meta.textClass}`}
                    >
                      <StatusIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{meta.label}</span>
                    </div>

                    <p className="text-sm font-medium text-foreground leading-relaxed">
                      “{note.claim}”
                    </p>

                    {note.correction && (
                      <div className="rounded-xl bg-muted/50 border border-border/80 p-3.5">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-1">
                          Nuance / Atualização recomendada
                        </p>
                        <p className="text-xs text-foreground/90 leading-relaxed">
                          {note.correction}
                        </p>
                      </div>
                    )}
                  </div>

                  {note.source && (
                    <a
                      href={note.source.startsWith("http") ? note.source : "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pt-3 border-t border-border/70 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline truncate"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{note.source.replace(/^https?:\/\//, "")}</span>
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* ─── 6B. ESTÚDIO EDUCADOR COM IA · CONTEXTUAL MODULE CTA + EXPLANATORY MODAL ─── */}
        <section aria-label="Estúdio Educador com IA para professores" className="pt-2">
          <EducatorStudioModuleBanner
            variant="editorial"
            moduleKey={`bem-estar:${mod.id}`}
            moduleLabel={`Módulo ${editorial.numberLabel} · Ciência do Bem-Estar`}
            moduleTitle={mod.title}
            programLabel="Ciência do Bem-Estar para Estudantes"
            headline={`Quer dar uma aula ou criar mídias sobre o Módulo ${editorial.numberLabel}?`}
            description="Abra o Estúdio Educador com IA já preparado com toda a ciência deste módulo para gerar 15 slides em PowerPoint/PDF, Podcast-Aula em 2 vozes, infográficos e roteiros prontos para estudantes."
          />
        </section>

        {/* ─── 7. HIGH-CONTRAST INSTITUTIONAL FINAL CTA PANEL (SOL & LUA) ─── */}
        <section aria-label="Mentoria AlegrIA e próximo passo" className="pt-2">
          <div className="rounded-2xl bg-slate-900 dark:bg-card border border-slate-800 dark:border-border p-7 sm:p-9 lg:p-10 overflow-hidden relative">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1"
              style={{ backgroundColor: editorial.accentLightHex }}
            />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 max-w-2xl">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl overflow-hidden border border-white/20 shrink-0 bg-slate-800">
                  <img
                    src={alegriaStudioAvatar}
                    alt="AlegrIA — Mentora do Ecossistema Minha Felicidade"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <p
                    className="font-mono text-xs font-semibold uppercase tracking-[0.14em] mb-1.5"
                    style={{ color: editorial.accentLightHex }}
                  >
                    Mentoria AlegrIA · Módulo {editorial.numberLabel}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white dark:text-foreground leading-tight">
                    {editorial.finalCtaTitle}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300 dark:text-muted-foreground leading-relaxed">
                    {editorial.finalCtaDescription}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    openGlobalAlegriaChat({
                      prompt: editorial.alegriaPrompt,
                      tab: "pagina",
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl text-sm font-semibold bg-white text-slate-950 hover:bg-slate-100 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Perguntar à AlegrIA</span>
                </button>

                {nextMod ? (
                  <Link
                    to={`/module/${nextMod.id}`}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl text-sm font-semibold text-white dark:text-foreground bg-white/10 hover:bg-white/20 dark:bg-muted dark:hover:bg-muted/80 border border-white/20 dark:border-border transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Próximo: Módulo 0{nextMod.number}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    to="/ciencia-da-felicidade/eixo-1"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl text-sm font-semibold text-white dark:text-foreground bg-white/10 hover:bg-white/20 dark:bg-muted dark:hover:bg-muted/80 border border-white/20 dark:border-border transition-colors whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Continuar nos 7 Eixos</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Seamless Prev / Next Module Navigation */}
          <nav
            aria-label="Navegação entre módulos"
            className="mt-8 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4 text-sm"
          >
            {prevMod ? (
              <Link
                to={`/module/${prevMod.id}`}
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-mono text-xs mr-1.5 tabular-nums">
                    Módulo 0{prevMod.number}
                  </span>
                  <strong className="font-medium text-foreground">{prevMod.title}</strong>
                </span>
              </Link>
            ) : (
              <Link
                to="/ciencia-do-bem-estar#modulos"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ver todos os 5 módulos</span>
              </Link>
            )}

            {nextMod ? (
              <Link
                to={`/module/${nextMod.id}`}
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors ml-auto"
              >
                <span className="text-right">
                  <span className="font-mono text-xs mr-1.5 tabular-nums">
                    Módulo 0{nextMod.number}
                  </span>
                  <strong className="font-medium text-foreground">{nextMod.title}</strong>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                to="/ciencia-da-felicidade"
                className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors ml-auto"
              >
                <span>Explorar Curso Ciência da Felicidade (7 Eixos)</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </section>
      </main>

      {/* Video Modal Fallback */}
      <Dialog
        open={Boolean(selectedVideo && !showVideoPanel)}
        onOpenChange={() => setSelectedVideo(null)}
      >
        <DialogContent className="max-w-3xl p-0 overflow-hidden rounded-2xl">
          {selectedVideo && (
            <>
              <DialogHeader className="p-6 pb-0">
                <DialogTitle className="font-editorial text-lg">
                  Aula 0{selectedVideo.order}: {selectedVideo.titlePt}
                </DialogTitle>
                <DialogDescription className="text-sm">
                  {selectedVideo.summary}
                </DialogDescription>
              </DialogHeader>
              <div className="p-6">
                <YouTubePtBrPlayer lesson={selectedVideo} compact />
                <ExternalResourceNotice
                  title={selectedVideo.titlePt}
                  platform="YouTube"
                  sourceUrl={`https://www.youtube.com/watch?v=${selectedVideo.youtubeId}&hl=pt&cc_load_policy=1&cc_lang_pref=pt`}
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <ProvinhaNovidadePopoutModal
        autoOpenDelayMs={id === "mentiras" ? 75_000 : 0}
        sessionKey="ift_provinha_novidade_mod1_v2"
      />
      <AlegriaFAB moduleId={id} />
      <Footer />
    </div>
  );
}
