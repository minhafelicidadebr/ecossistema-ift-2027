import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  AlertCircle,
  BookOpen,
  Brain,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileDown,
  FileText,
  Headphones,
  Layers,
  Loader2,
  Maximize2,
  MessageSquare,
  Minimize2,
  Network,
  Plus,
  Presentation,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
} from "lucide-react";
import {
  AUDIENCE_META,
  getAllEducatorModules,
  type EducatorAudience,
} from "@/lib/estudio-educador/educatorPromptEngine";
import { getEducatorStudioToken } from "@/lib/estudio-educador/educatorStudioSession";
import {
  exportGeneratedDeckToPdf,
  exportGeneratedDeckToPptx,
  type GeneratedLiveDeck,
} from "@/lib/estudio-educador/slideDeckExporters";
import { VisualInfographicRenderer } from "@/components/estudio-educador/VisualInfographicRenderer";
import {
  INFOGRAPHIC_DETAIL_LEVELS,
  INFOGRAPHIC_ORIENTATIONS,
  INFOGRAPHIC_STYLES,
  type InfographicDetailLevel,
  type InfographicOrientation,
  type InfographicVisualStyleId,
} from "@/lib/estudio-educador/infographicStylePresets";
import { INFOGRAPHIC_STYLE_ART } from "@/components/estudio-educador/infographicStyleArt";
import { StudioCreativePromptComposer } from "@/components/estudio-educador/StudioCreativePromptComposer";
import type { ChampionSuperPrompt } from "@/lib/estudio-educador/studioPromptRepertoire30";
import type { StudioPrefillPayload } from "@/lib/estudio-educador/schoolIntelligenceEngine";

// Curated Hollywood Cinema Photography Library mapped to Gemini's visualTheme
import studioHeroImg from "@/assets/images/estudio_educador_hero_1796049012678.jpg";
import slideClassroomImg from "@/assets/images/slide_hollywood_descoberta_1796049014523.jpg";
import slideCampaignImg from "@/assets/images/slide_hollywood_campanha_1796049013787.jpg";
import natureCinemaImg from "@/assets/images/curso_hero_natureza_bemestar_cinema_1795466698532.jpg";
import scienceCinemaImg from "@/assets/images/youth_science_lab_articles_1795871011653.jpg";
import flowCinemaImg from "@/assets/images/perma_e_flow_cinema_1795883739450.jpg";
import relationsCinemaImg from "@/assets/images/perma_r_relations_cinema_1795883741769.jpg";
import leadershipCinemaImg from "@/assets/images/curso_hero_lideranca_proposito_cinema_1795466699552.jpg";
import vitalityCinemaImg from "@/assets/images/perma_v_vitality_cinema_1795883744428.jpg";
import podcastStudioCinemaImg from "@/assets/images/estudio_educador_podcast_cinema_1796442880461.jpg";

const THEME_IMAGES: Record<string, string> = {
  studio: studioHeroImg,
  classroom: slideClassroomImg,
  campaign: slideCampaignImg,
  nature: natureCinemaImg,
  science: scienceCinemaImg,
  flow: flowCinemaImg,
  relations: relationsCinemaImg,
  leadership: leadershipCinemaImg,
  vitality: vitalityCinemaImg,
};

type StudioTab = "slides" | "podcast" | "artifacts" | "chat";
type ArtifactType = "infographic" | "mind_map" | "study_guide" | "faq_briefing";

interface CustomSourceDoc {
  id: string;
  title: string;
  content: string;
}

interface GeneratedArtifactData {
  artifactType: ArtifactType;
  sourcesUsed: string[];
  title: string;
  subtitle: string;
  heroStat?: string;
  heroStatLabel?: string;
  executiveLead: string;
  sections: Array<{
    heading: string;
    tag: string;
    highlightStat?: string;
    summary: string;
    items: string[];
  }>;
  microPractice60s: string;
  citations: string[];
}

interface GeneratedPodcastData {
  episodeTitle: string;
  episodeSummary: string;
  sourcesUsed: string[];
  transcript: Array<{ speaker: string; line: string }>;
  citations: string[];
  audioUrl: string;
  mimeType: string;
}

interface NotebookChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: string[];
  followUps?: string[];
}

interface NotebookLmNativeStudioProps {
  onSessionExpired: () => void;
  selectedModuleKeys?: string[];
  onChangeModuleKeys?: (keys: string[]) => void;
  selectedLessonFocus?: string;
  audience?: EducatorAudience;
  onChangeAudience?: (aud: EducatorAudience) => void;
  schoolName?: string;
  onChangeSchoolName?: (val: string) => void;
  customGoal?: string;
  onChangeCustomGoal?: (val: string) => void;
  activeTab?: StudioTab;
  onChangeActiveTab?: (tab: StudioTab) => void;
  externalPrefill?: StudioPrefillPayload | null;
  prefillNonce?: number;
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || "audio/wav" });
  return URL.createObjectURL(blob);
}

export function NotebookLmNativeStudio({
  onSessionExpired,
  selectedModuleKeys: controlledModuleKeys,
  onChangeModuleKeys,
  selectedLessonFocus = "",
  audience: controlledAudience,
  onChangeAudience,
  schoolName: controlledSchoolName,
  onChangeSchoolName,
  customGoal: controlledCustomGoal,
  onChangeCustomGoal,
  activeTab: controlledActiveTab,
  onChangeActiveTab,
  externalPrefill = null,
  prefillNonce = 0,
}: NotebookLmNativeStudioProps) {
  const allModules = useMemo(() => getAllEducatorModules(), []);

  // Source state (supports both controlled synced state from Page and standalone fallback)
  const [internalModuleKeys, setInternalModuleKeys] = useState<string[]>(() =>
    allModules[0] ? [allModules[0].key] : [],
  );
  const selectedModuleKeys = controlledModuleKeys ?? internalModuleKeys;
  const setSelectedModuleKeys = (updater: string[] | ((prev: string[]) => string[])) => {
    const next = typeof updater === "function" ? updater(selectedModuleKeys) : updater;
    if (onChangeModuleKeys) {
      onChangeModuleKeys(next);
    } else {
      setInternalModuleKeys(next);
    }
  };

  const [moduleSearch, setModuleSearch] = useState("");
  const [moduleTrackFilter, setModuleTrackFilter] = useState<"all" | "bem-estar" | "felicidade">(
    "all",
  );
  const [internalAudience, setInternalAudience] = useState<EducatorAudience>("adolescentes");
  const audience = controlledAudience ?? internalAudience;
  const setAudience = onChangeAudience ?? setInternalAudience;

  const [internalSchoolName, setInternalSchoolName] = useState("");
  const schoolName = controlledSchoolName ?? internalSchoolName;
  const setSchoolName = onChangeSchoolName ?? setInternalSchoolName;

  const [internalCustomGoal, setInternalCustomGoal] = useState("");
  const customGoal = controlledCustomGoal ?? internalCustomGoal;
  const setCustomGoal = onChangeCustomGoal ?? setInternalCustomGoal;

  const [customSources, setCustomSources] = useState<CustomSourceDoc[]>([]);
  const [addingNote, setAddingNote] = useState(false);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Active Studio Workspace Tab
  const [internalActiveTab, setInternalActiveTab] = useState<StudioTab>("slides");
  const activeTab = controlledActiveTab ?? internalActiveTab;
  const setActiveTab = onChangeActiveTab ?? setInternalActiveTab;

  // 1. Live 15-Slide Presentation state
  const [liveDeck, setLiveDeck] = useState<GeneratedLiveDeck | null>(null);
  const [liveDeckSources, setLiveDeckSources] = useState<string[]>([]);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loadingSlides, setLoadingSlides] = useState(false);
  const [exportingPptx, setExportingPptx] = useState(false);
  const [slidesError, setSlidesError] = useState<string | null>(null);

  // 2. Audio Overview (Podcast 2 Vozes) state
  const [podcast, setPodcast] = useState<GeneratedPodcastData | null>(null);
  const [loadingPodcast, setLoadingPodcast] = useState(false);
  const [podcastError, setPodcastError] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 3. Studio Artifacts & Visual Infographic Studio state
  const [activeArtifact, setActiveArtifact] = useState<GeneratedArtifactData | null>(null);
  const [loadingArtifactType, setLoadingArtifactType] = useState<ArtifactType | null>(null);
  const [artifactError, setArtifactError] = useState<string | null>(null);
  const [infographicStyle, setInfographicStyle] =
    useState<InfographicVisualStyleId>("argila_3d");
  const [infographicOrientation, setInfographicOrientation] =
    useState<InfographicOrientation>("portrait");
  const [infographicDetailLevel, setInfographicDetailLevel] =
    useState<InfographicDetailLevel>("equilibrado");

  // 4. Source-Grounded Chat state
  const [chatMessages, setChatMessages] = useState<NotebookChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [loadingChat, setLoadingChat] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [radarPrefillBanner, setRadarPrefillBanner] = useState<string | null>(null);
  const [freePrompt, setFreePrompt] = useState("");
  const [selectedSuperPromptId, setSelectedSuperPromptId] = useState<string | null>(null);

  // Sync visual style, freePrompt & contextual confirmation banner when Educator clicks 1-click Radar recommendation
  useEffect(() => {
    if (!externalPrefill || prefillNonce <= 0) return;
    setInfographicStyle(externalPrefill.recommendedVisualStyle);
    if (externalPrefill.customGoal) {
      setFreePrompt(externalPrefill.customGoal);
      setSelectedSuperPromptId(null);
    }
    setArtifactError(null);
    setSlidesError(null);
    setPodcastError(null);
    setRadarPrefillBanner(
      `${externalPrefill.moduleLabel} · ${externalPrefill.lessonFocus}`,
    );
  }, [externalPrefill, prefillNonce]);

  // Clean up object URL for podcast audio on unmount/change
  useEffect(() => {
    return () => {
      if (podcast?.audioUrl) {
        URL.revokeObjectURL(podcast.audioUrl);
      }
    };
  }, [podcast?.audioUrl]);

  // Keyboard navigation in Fullscreen Projection Mode
  useEffect(() => {
    if (!isFullscreen || !liveDeck) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        setSlideIdx((prev) => (prev < liveDeck.slides.length - 1 ? prev + 1 : prev));
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSlideIdx((prev) => (prev > 0 ? prev - 1 : prev));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen, liveDeck]);

  // Sync audio playback rate
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, podcast]);

  const filteredModules = useMemo(() => {
    const q = moduleSearch.trim().toLowerCase();
    return allModules.filter((m) => {
      if (moduleTrackFilter !== "all" && m.track !== moduleTrackFilter) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.numberLabel.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q)
      );
    });
  }, [allModules, moduleSearch, moduleTrackFilter]);

  const selectedModules = useMemo(
    () => allModules.filter((m) => selectedModuleKeys.includes(m.key)),
    [allModules, selectedModuleKeys],
  );

  const toggleModuleKey = (key: string) => {
    setSelectedModuleKeys((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev; // Keep at least 1 active source
        return prev.filter((k) => k !== key);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), key];
      }
      return [...prev, key];
    });
  };

  const handleUploadTextFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customSources.length >= 3) return;
    try {
      const text = (await file.text()).trim().slice(0, 8000);
      if (!text) return;
      setCustomSources((prev) => [
        ...prev,
        {
          id: `doc-${Date.now()}`,
          title: file.name.slice(0, 80),
          content: text,
        },
      ]);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSaveManualNote = () => {
    const t = noteTitle.trim();
    const c = noteContent.trim();
    if (!t || !c || customSources.length >= 3) return;
    setCustomSources((prev) => [
      ...prev,
      { id: `note-${Date.now()}`, title: t.slice(0, 100), content: c.slice(0, 8000) },
    ]);
    setNoteTitle("");
    setNoteContent("");
    setAddingNote(false);
  };

  const handleApplySuperPrompt = (item: ChampionSuperPrompt, hydratedText: string) => {
    setFreePrompt(hydratedText);
    setSelectedSuperPromptId(item.id);
    setActiveTab(item.targetTab);
    if (item.recommendedVisualStyle) {
      setInfographicStyle(item.recommendedVisualStyle);
    }
  };

  const buildRequestPayload = () => ({
    moduleKeys: selectedModuleKeys,
    audience,
    schoolName,
    customGoal,
    lessonFocus: selectedLessonFocus,
    freePrompt,
    superPromptId: selectedSuperPromptId ?? "",
    customSources: customSources.map((s) => ({ title: s.title, content: s.content })),
  });

  const callStudioEndpoint = async <T,>(endpoint: string, body: Record<string, unknown>): Promise<T> => {
    const token = getEducatorStudioToken();
    if (!token) {
      onSessionExpired();
      throw new Error("Sessão expirada. Digite a senha novamente.");
    }

    const executeRequest = async (): Promise<Response> =>
      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

    let res: Response | null = null;
    let lastNetworkErr: unknown = null;

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        res = await executeRequest();
        // Retry once automatically on transient gateway/upstream proxy hiccups (502/503/504)
        if (attempt === 0 && (res.status === 502 || res.status === 503 || res.status === 504)) {
          await new Promise((resolve) => window.setTimeout(resolve, 750));
          continue;
        }
        break;
      } catch (networkErr) {
        lastNetworkErr = networkErr;
        if (attempt === 0) {
          await new Promise((resolve) => window.setTimeout(resolve, 750));
          continue;
        }
      }
    }

    if (!res) {
      throw new Error(
        lastNetworkErr instanceof Error
          ? "Conexão instável com o servidor do Estúdio. Tente clicar novamente em alguns segundos."
          : "Não foi possível conectar ao Estúdio IA agora. Tente novamente.",
      );
    }

    const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
    if (res.status === 401) {
      onSessionExpired();
      throw new Error(data.error || "Sua sessão do Estúdio expirou. Digite a senha institucional novamente.");
    }
    if (res.status === 429) {
      throw new Error(
        data.error || "Muitas criações simultâneas no Estúdio. Aguarde alguns segundos e clique novamente.",
      );
    }
    if (!res.ok) {
      throw new Error(
        data.error ||
          "A IA demorou mais que o esperado para montar este material. Clique novamente para gerar agora.",
      );
    }
    return data;
  };

  const handleGenerateLiveSlides = async () => {
    setLoadingSlides(true);
    setSlidesError(null);
    try {
      const data = await callStudioEndpoint<{
        ok: boolean;
        sourcesUsed: string[];
        deck: GeneratedLiveDeck;
      }>("/api/educator-studio/generate-slides", buildRequestPayload());
      setLiveDeck(data.deck);
      setLiveDeckSources(data.sourcesUsed || []);
      setSlideIdx(0);
    } catch (err) {
      setSlidesError(err instanceof Error ? err.message : "Erro ao gerar os 15 slides.");
    } finally {
      setLoadingSlides(false);
    }
  };

  const handleGeneratePodcast = async () => {
    setLoadingPodcast(true);
    setPodcastError(null);
    try {
      const data = await callStudioEndpoint<{
        ok: boolean;
        sourcesUsed: string[];
        episodeTitle: string;
        episodeSummary: string;
        transcript: Array<{ speaker: string; line: string }>;
        citations: string[];
        audioBase64: string;
        mimeType: string;
      }>("/api/educator-studio/generate-podcast", buildRequestPayload());

      if (podcast?.audioUrl) {
        URL.revokeObjectURL(podcast.audioUrl);
      }
      const audioUrl = base64ToBlobUrl(data.audioBase64, data.mimeType);
      setPodcast({
        episodeTitle: data.episodeTitle,
        episodeSummary: data.episodeSummary,
        sourcesUsed: data.sourcesUsed || [],
        transcript: data.transcript || [],
        citations: data.citations || [],
        audioUrl,
        mimeType: data.mimeType || "audio/wav",
      });
    } catch (err) {
      setPodcastError(err instanceof Error ? err.message : "Erro ao gerar o Podcast-Aula.");
    } finally {
      setLoadingPodcast(false);
    }
  };

  const handleGenerateArtifact = async (artifactType: ArtifactType) => {
    setLoadingArtifactType(artifactType);
    setArtifactError(null);
    try {
      const data = await callStudioEndpoint<{
        ok: boolean;
        artifactType: ArtifactType;
        sourcesUsed: string[];
        artifact: Omit<GeneratedArtifactData, "artifactType" | "sourcesUsed">;
      }>("/api/educator-studio/generate-artifact", {
        ...buildRequestPayload(),
        artifactType,
        visualStyle: infographicStyle,
        orientation: infographicOrientation,
        detailLevel: infographicDetailLevel,
      });
      setActiveArtifact({
        artifactType,
        sourcesUsed: data.sourcesUsed || [],
        ...data.artifact,
      });
    } catch (err) {
      setArtifactError(err instanceof Error ? err.message : "Erro ao gerar o material do estúdio.");
    } finally {
      setLoadingArtifactType(null);
    }
  };

  const sendNotebookQuestion = async (questionText: string) => {
    const q = questionText.trim();
    if (!q || loadingChat) return;
    setChatError(null);
    const userMsg: NotebookChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: q,
    };
    const nextHistory = [...chatMessages, userMsg];
    setChatMessages(nextHistory);
    setChatInput("");
    setLoadingChat(true);

    try {
      const data = await callStudioEndpoint<{
        ok: boolean;
        answerMarkdown: string;
        citations: string[];
        suggestedFollowUps: string[];
      }>("/api/educator-studio/chat", {
        ...buildRequestPayload(),
        question: q,
        history: chatMessages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
      });
      setChatMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.answerMarkdown,
          citations: data.citations,
          followUps: data.suggestedFollowUps,
        },
      ]);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : "Erro ao consultar as fontes do caderno.");
    } finally {
      setLoadingChat(false);
    }
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendNotebookQuestion(chatInput);
  };

  const handleCopyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleExportPptx = async () => {
    if (!liveDeck) return;
    setExportingPptx(true);
    try {
      await exportGeneratedDeckToPptx(liveDeck);
    } finally {
      setExportingPptx(false);
    }
  };

  const currentLiveSlide = liveDeck?.slides[slideIdx] ?? null;
  const currentSlideImage = currentLiveSlide
    ? THEME_IMAGES[currentLiveSlide.visualTheme] || studioHeroImg
    : studioHeroImg;

  return (
    <section
      id="oficina-criacao"
      aria-labelledby="oficina-criacao-heading"
      data-testid="notebooklm-native-studio"
      className="space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5DEC9] dark:border-slate-800 pb-5">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
            Passo 02 · Oficina Criativa ao Vivo
          </p>
          <h2
            id="oficina-criacao-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight"
          >
            Crie 15 Slides, Podcast-Aula, Infográficos e Consulte a Aula direto aqui
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Tudo já está conectado à aula que você escolheu acima. Clique na aba desejada para gerar{" "}
            <strong>15 slides prontos em PowerPoint (.pptx) e PDF</strong>, um{" "}
            <strong>Podcast-Aula em português com 2 vozes</strong>, <strong>infográficos</strong>,{" "}
            <strong>planos de 50 min</strong> ou tirar dúvidas pedagógicas sobre o material.
          </p>
        </div>

        <div className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2 shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
          <span className="font-mono tabular-nums font-semibold">
            {selectedModules.length} módulo(s) ativo(s)
            {customSources.length > 0 ? ` + ${customSources.length} doc(s) escolar(es)` : ""}
          </span>
        </div>
      </div>

      {radarPrefillBanner && (
        <div
          data-testid="radar-prefill-confirmation"
          role="status"
          className="rounded-xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E]/35 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
        >
          <div className="flex items-center gap-2 text-[#0F172A] dark:text-white">
            <Sparkles className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
            <span>
              <strong>Recomendação do Radar aplicada:</strong> {radarPrefillBanner} — pronta para
              gerar em 1 clique abaixo!
            </span>
          </div>
          <button
            type="button"
            onClick={() => setRadarPrefillBanner(null)}
            className="text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline cursor-pointer"
          >
            Dispensar aviso
          </button>
        </div>
      )}

      {/* Main 12-Column Live Creation Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT RAIL: Active Lesson Materials & Optional School Docs (4 cols) */}
        <aside className="xl:col-span-4 rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 p-5 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span>Conteúdo da Aula</span>
            </h3>
            <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {selectedModuleKeys.length}/3 módulos
            </span>
          </div>

          {selectedLessonFocus && (
            <div className="px-3 py-2 rounded-xl bg-[#D96B16]/10 border border-[#D96B16]/30 text-xs">
              <span className="block text-[10px] font-semibold uppercase tracking-wide text-[#D96B16] dark:text-amber-400">
                Tópico em Foco
              </span>
              <span className="font-semibold text-[#0F172A] dark:text-white">
                {selectedLessonFocus}
              </span>
            </div>
          )}

          {/* Active Selected Sources Summary */}
          <div className="space-y-1.5">
            {selectedModules.map((mod) => (
              <div
                key={mod.key}
                className="px-3 py-2 rounded-xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E]/30 flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-semibold text-[#0F766E] dark:text-[#2DD4BF] block text-[11px]">
                    {mod.numberLabel}
                  </span>
                  <span className="font-medium text-[#0F172A] dark:text-white truncate block">
                    {mod.title}
                  </span>
                </div>
                {selectedModuleKeys.length > 1 && (
                  <button
                    type="button"
                    onClick={() => toggleModuleKey(mod.key)}
                    aria-label={`Remover fonte ${mod.title}`}
                    className="text-slate-500 hover:text-rose-600 p-1 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Search & Filter across all 40 Real Modules */}
          <div className="space-y-2.5 pt-2 border-t border-[#EFE9DC] dark:border-slate-800">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={moduleSearch}
                onChange={(e) => setModuleSearch(e.target.value)}
                placeholder="Filtrar entre os 40 módulos..."
                aria-label="Filtrar módulos do caderno"
                className="w-full min-h-[38px] pl-8 pr-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#D4CBB8] dark:border-slate-700 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>

            <div className="grid grid-cols-3 gap-1 text-[11px]">
              {(
                [
                  { id: "all", label: "Todos (40)" },
                  { id: "bem-estar", label: "Bem-Estar (5)" },
                  { id: "felicidade", label: "7 Eixos (35)" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setModuleTrackFilter(f.id)}
                  className={`min-h-[32px] rounded-lg font-semibold border transition-colors cursor-pointer ${
                    moduleTrackFilter === f.id
                      ? "bg-[#0F766E] text-white border-[#0F766E]"
                      : "bg-[#FAF8F3] dark:bg-[#0B1220] text-slate-600 dark:text-slate-300 border-[#DFD7C8] dark:border-slate-700"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="max-h-52 overflow-y-auto space-y-1 pr-1">
              {filteredModules.map((mod) => {
                const checked = selectedModuleKeys.includes(mod.key);
                return (
                  <button
                    key={mod.key}
                    type="button"
                    onClick={() => toggleModuleKey(mod.key)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors flex items-start gap-2 cursor-pointer ${
                      checked
                        ? "bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border-[#0F766E]/40 text-[#0F172A] dark:text-white"
                        : "bg-transparent border-transparent hover:bg-[#FAF8F3] dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                        checked
                          ? "bg-[#0F766E] border-[#0F766E] text-white"
                          : "border-slate-400 dark:border-slate-600"
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="min-w-0 leading-snug">
                      <strong className="block text-[11px] text-[#0F766E] dark:text-[#2DD4BF]">
                        {mod.numberLabel}
                      </strong>
                      <span className="line-clamp-1">{mod.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upload / Paste Custom School Sources */}
          <div className="pt-3 border-t border-[#EFE9DC] dark:border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#0F172A] dark:text-slate-200">
                Documentos da Escola (opcional)
              </span>
              <span className="text-[11px] font-mono tabular-nums text-slate-500">
                {customSources.length}/3
              </span>
            </div>

            {customSources.length > 0 && (
              <div className="space-y-1.5">
                {customSources.map((doc) => (
                  <div
                    key={doc.id}
                    className="px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#DFD7C8] dark:border-slate-700 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="inline-flex items-center gap-1.5 truncate text-slate-700 dark:text-slate-200">
                      <FileText className="w-3.5 h-3.5 text-[#D96B16] shrink-0" />
                      <span className="truncate">{doc.title}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setCustomSources((prev) => prev.filter((item) => item.id !== doc.id))
                      }
                      aria-label={`Remover documento ${doc.title}`}
                      className="text-slate-500 hover:text-rose-600 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.csv"
                onChange={handleUploadTextFile}
                className="hidden"
              />
              <button
                type="button"
                disabled={customSources.length >= 3}
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[36px] px-2.5 rounded-lg border border-[#D4CBB8] dark:border-slate-700 hover:border-[#0F766E] disabled:opacity-50 text-xs font-semibold text-[#0F172A] dark:text-slate-200 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                <span>Subir .txt/.md</span>
              </button>

              <button
                type="button"
                disabled={customSources.length >= 3}
                onClick={() => setAddingNote((v) => !v)}
                className="min-h-[36px] px-2.5 rounded-lg border border-[#D4CBB8] dark:border-slate-700 hover:border-[#0F766E] disabled:opacity-50 text-xs font-semibold text-[#0F172A] dark:text-slate-200 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#D96B16]" />
                <span>Colar nota</span>
              </button>
            </div>

            {addingNote && (
              <div className="p-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#D4CBB8] dark:border-slate-700 space-y-2">
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Título (ex.: Perfil da Turma 9º B)"
                  className="w-full min-h-[36px] px-2.5 rounded-lg bg-white dark:bg-[#111B30] border border-[#D4CBB8] dark:border-slate-700 text-xs text-[#0F172A] dark:text-white"
                />
                <textarea
                  rows={3}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Cole anotações do PPP, metas da escola ou contexto da turma..."
                  className="w-full p-2.5 rounded-lg bg-white dark:bg-[#111B30] border border-[#D4CBB8] dark:border-slate-700 text-xs text-[#0F172A] dark:text-white"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setAddingNote(false)}
                    className="text-xs font-medium text-slate-500 px-2 py-1 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveManualNote}
                    className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
                  >
                    Adicionar ao Caderno
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Target Audience & School Context */}
          <div className="pt-3 border-t border-[#EFE9DC] dark:border-slate-800 space-y-3">
            <div className="space-y-1">
              <label
                htmlFor="native-audience-select"
                className="text-xs font-semibold text-[#0F172A] dark:text-slate-200 block"
              >
                Público-Alvo
              </label>
              <select
                id="native-audience-select"
                value={audience}
                onChange={(e) => setAudience(e.target.value as EducatorAudience)}
                className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#D4CBB8] dark:border-slate-700 text-xs text-[#0F172A] dark:text-white"
              >
                {(Object.keys(AUDIENCE_META) as EducatorAudience[]).map((k) => (
                  <option key={k} value={k}>
                    {AUDIENCE_META[k].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="Nome da escola (opcional)"
                aria-label="Nome da escola"
                className="w-full min-h-[38px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#D4CBB8] dark:border-slate-700 text-xs text-[#0F172A] dark:text-white"
              />
              <input
                type="text"
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                placeholder="Objetivo específico (ex.: Reunião de pais 40 min)"
                aria-label="Objetivo específico"
                className="w-full min-h-[38px] px-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#D4CBB8] dark:border-slate-700 text-xs text-[#0F172A] dark:text-white"
              />
            </div>
          </div>
        </aside>

        {/* RIGHT WORKSPACE: 4 Live Creation Modes (8 cols) */}
        <div className="xl:col-span-8 rounded-2xl bg-white dark:bg-[#111B30] border border-[#E5DEC9] dark:border-slate-800 overflow-hidden flex flex-col">
          {/* 4-Mode Studio Tab Bar */}
          <div
            role="tablist"
            aria-label="Modos de Criação da Oficina"
            className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#E5DEC9] dark:border-slate-800 bg-[#FAF8F3] dark:bg-[#0D1526]"
          >
            {(
              [
                { id: "slides", label: "15 Slides ao Vivo", icon: Presentation },
                { id: "podcast", label: "Podcast-Aula", icon: Headphones },
                { id: "artifacts", label: "Infográfico & Plano", icon: Network },
                { id: "chat", label: "Perguntar à Aula", icon: MessageSquare },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-testid={`native-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[48px] px-3 py-2.5 text-xs font-semibold inline-flex items-center justify-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                    selected
                      ? "border-[#0F766E] text-[#0F766E] dark:text-[#2DD4BF] bg-white dark:bg-[#111B30]"
                      : "border-transparent text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Prompt Criativo Livre + Repertório de 30 Super Prompts Campeões (Evolução 6.0) */}
          {activeTab !== "chat" && (
            <StudioCreativePromptComposer
              freePrompt={freePrompt}
              onChangeFreePrompt={(val) => {
                setFreePrompt(val);
                if (selectedSuperPromptId) setSelectedSuperPromptId(null);
              }}
              selectedSuperPromptId={selectedSuperPromptId}
              onApplySuperPrompt={handleApplySuperPrompt}
              activeModuleTitle={selectedModules[0]?.title ?? "Ciência do Bem-Estar"}
              activeAudienceLabel={AUDIENCE_META[audience].label}
              lessonFocus={selectedLessonFocus}
            />
          )}

          {/* ── TAB 1: LIVE 15-SLIDE PRESENTATION STUDIO ── */}
          {activeTab === "slides" && (
            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h3 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white">
                    Criador de Apresentação Completa (15 Slides)
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Cria 15 slides originais sobre os módulos escolhidos, com fala do professor,
                    infográficos e download em <strong>PowerPoint (.pptx)</strong> e <strong>PDF 16:9</strong>.
                  </p>
                </div>

                <button
                  type="button"
                  data-testid="generate-live-slides-btn"
                  disabled={loadingSlides}
                  onClick={handleGenerateLiveSlides}
                  className="min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  {loadingSlides ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Criando seus 15 Slides...</span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4" />
                      <span>{liveDeck ? "Criar Nova Versão (15 Slides)" : "Criar 15 Slides Agora"}</span>
                    </>
                  )}
                </button>
              </div>

              {slidesError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{slidesError}</span>
                </div>
              )}

              {!liveDeck && !loadingSlides && (
                <div className="rounded-2xl border border-dashed border-[#D4CBB8] dark:border-slate-700 bg-[#FAF8F3] dark:bg-[#0B1220] p-8 text-center space-y-3">
                  <Presentation className="w-8 h-8 text-[#0F766E] dark:text-[#2DD4BF] mx-auto" />
                  <div className="space-y-1 max-w-md mx-auto">
                    <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                      Pronto para montar sua aula de 15 slides em segundos
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      Clique em <strong>“Criar 15 Slides Agora”</strong>. A oficina organiza o
                      conteúdo dos {selectedModules.length} módulo(s) escolhido(s) com no máximo 35
                      palavras por tela, infográfico limpo, fala sugerida e direção de fotografia
                      estilo estúdio de Hollywood — pronto para projetar ou baixar em PowerPoint e PDF.
                    </p>
                  </div>
                </div>
              )}

              {liveDeck && currentLiveSlide && (
                <div className="space-y-4" data-testid="live-generated-deck-ready">
                  {/* Deck Action Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 p-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0D1526] border border-[#E5DEC9] dark:border-slate-800">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate">
                        {liveDeck.deckTitle}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {liveDeck.durationLabel} · Fontes: {liveDeckSources.join(" + ")}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        data-testid="export-pptx-btn"
                        disabled={exportingPptx}
                        onClick={handleExportPptx}
                        className="min-h-[36px] px-3 rounded-lg bg-[#D96B16] hover:bg-[#B85710] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>{exportingPptx ? "Exportando..." : "Baixar PowerPoint (.pptx)"}</span>
                      </button>

                      <button
                        type="button"
                        data-testid="export-pdf-btn"
                        onClick={() => exportGeneratedDeckToPdf(liveDeck)}
                        className="min-h-[36px] px-3 rounded-lg bg-[#0F172A] hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Baixar PDF 16:9</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsFullscreen(true)}
                        className="min-h-[36px] px-3 rounded-lg border border-[#D4CBB8] dark:border-slate-700 hover:border-[#0F766E] text-xs font-semibold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Projetar</span>
                      </button>
                    </div>
                  </div>

                  {/* Live 16:9 Slide Stage with Embedded Real Infographic */}
                  <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] dark:border-slate-700 bg-[#0B1220] shadow-lg">
                    <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden">
                      <img
                        src={currentSlideImage}
                        alt={currentLiveSlide.headline}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-[#07101C]/95 via-[#07101C]/82 to-[#07101C]/72"
                        aria-hidden="true"
                      />

                      <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between text-white">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wide text-[#2DD4BF]">
                          <span>{currentLiveSlide.block}</span>
                          <span className="font-mono tabular-nums text-white/90">
                            SLIDE {String(currentLiveSlide.slideNumber).padStart(2, "0")} /{" "}
                            {String(liveDeck.slides.length).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-auto py-2">
                          {/* Left: Headline & Bullets */}
                          <div className="md:col-span-7 space-y-3">
                            <h4
                              data-testid="live-generated-slide-headline"
                              className="font-editorial text-xl sm:text-2xl lg:text-[1.7rem] font-bold leading-tight text-white"
                            >
                              {currentLiveSlide.headline}
                            </h4>
                            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-100">
                              {currentLiveSlide.onScreenBullets.map((b, i) => (
                                <li key={i} className="flex items-start gap-2 leading-snug">
                                  <span
                                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Right: Live Structured Infographic Panel */}
                          <div className="md:col-span-5 rounded-xl bg-[#0D1A2D]/90 border border-white/15 p-3.5 space-y-2 backdrop-blur-sm">
                            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-amber-300 inline-flex items-center gap-1.5">
                              <Layers className="w-3 h-3" />
                              <span>{currentLiveSlide.infographicTitle}</span>
                            </p>
                            <div className="space-y-1.5">
                              {currentLiveSlide.infographicItems.slice(0, 3).map((item, idx) => (
                                <div
                                  key={idx}
                                  className="px-2.5 py-1.5 rounded-lg bg-white/8 border border-white/10"
                                >
                                  <span className="block text-[10px] font-semibold text-[#2DD4BF]">
                                    {item.label}
                                  </span>
                                  <span className="block text-xs text-white leading-snug">
                                    {item.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-white/15 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-slate-300">
                          <span className="truncate">
                            Fonte PAA v4.0: {currentLiveSlide.sourceCitation}
                          </span>
                          <span className="shrink-0 hidden sm:inline">
                            Instituto Felicidade para Todos
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Slide Navigation Footer */}
                    <div className="px-4 py-2.5 bg-[#0F172A] border-t border-slate-800 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((p) => (p > 0 ? p - 1 : liveDeck.slides.length - 1))
                        }
                        className="min-h-[36px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" /> Anterior
                      </button>
                      <span className="text-xs font-mono tabular-nums text-slate-300">
                        {String(slideIdx + 1).padStart(2, "0")} /{" "}
                        {String(liveDeck.slides.length).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((p) => (p < liveDeck.slides.length - 1 ? p + 1 : 0))
                        }
                        className="min-h-[36px] px-3 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        Próximo <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Step Selector 01..15 */}
                  <div className="grid grid-cols-5 sm:grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5">
                    {liveDeck.slides.map((s, idx) => (
                      <button
                        key={s.slideNumber}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        className={`min-h-[34px] rounded-lg text-xs font-mono font-semibold tabular-nums border transition-colors cursor-pointer ${
                          idx === slideIdx
                            ? "bg-[#0F766E] text-white border-[#0F766E]"
                            : "bg-[#FAF8F3] dark:bg-[#0B1220] text-slate-700 dark:text-slate-300 border-[#DFD7C8] dark:border-slate-700"
                        }`}
                      >
                        {String(s.slideNumber).padStart(2, "0")}
                      </button>
                    ))}
                  </div>

                  {/* Educator Notes & Hollywood Prompt Strip */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-800 p-4 space-y-1.5">
                      <span className="font-semibold text-[#0F766E] dark:text-[#2DD4BF] block">
                        Narrativa do Professor (incluída nas notas do .pptx)
                      </span>
                      <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                        “{currentLiveSlide.teacherNarrative}”
                      </p>
                      <p className="text-[11px] text-[#D96B16] dark:text-amber-400 pt-1">
                        <strong>Neuroaprendizagem:</strong> {currentLiveSlide.neuroPrinciple}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#0F172A] text-slate-200 border border-slate-800 p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-amber-300 inline-flex items-center gap-1.5">
                          <Camera className="w-3.5 h-3.5" />
                          Prompt Fotográfico Hollywood
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(currentLiveSlide.hollywoodImagePrompt, "live-img-prompt")
                          }
                          className="text-[11px] font-semibold text-[#2DD4BF] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === "live-img-prompt" ? (
                            <>
                              <Check className="w-3 h-3" /> Copiado
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Copiar
                            </>
                          )}
                        </button>
                      </div>
                      <p className="font-mono text-[11px] text-slate-300 leading-relaxed">
                        {currentLiveSlide.hollywoodImagePrompt}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── TAB 2: PODCAST-AULA CRIATIVO EM 2 VOZES ── */}
          {activeTab === "podcast" && (
            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h3 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white">
                    Podcast-Aula · Conversa Criativa em 2 Vozes
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Cria um episódio em áudio (`.wav`) entre <strong>Prof. Clara</strong> e{" "}
                    <strong>Prof. Lucas</strong> conversando de forma leve e envolvente sobre a aula
                    escolhida — perfeito para enviar à turma ou abrir o debate em sala.
                  </p>
                </div>

                <button
                  type="button"
                  data-testid="generate-podcast-btn"
                  disabled={loadingPodcast}
                  onClick={handleGeneratePodcast}
                  className="min-h-[44px] px-5 rounded-xl bg-[#D96B16] hover:bg-[#B85710] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  {loadingPodcast ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Gravando Podcast-Aula...</span>
                    </>
                  ) : (
                    <>
                      <Headphones className="w-4 h-4" />
                      <span>{podcast ? "Criar Novo Episódio" : "Criar Podcast-Aula Agora"}</span>
                    </>
                  )}
                </button>
              </div>

              {podcastError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{podcastError}</span>
                </div>
              )}

              {!podcast && !loadingPodcast && (
                <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] dark:border-slate-700 bg-[#FAF8F3] dark:bg-[#0B1220] grid grid-cols-1 md:grid-cols-12 items-stretch">
                  <div className="md:col-span-5 relative min-h-[190px] bg-[#0B1520]">
                    <img
                      src={podcastStudioCinemaImg}
                      alt="Professora Clara e Professor Lucas gravando um episódio de Podcast-Aula em estúdio iluminado"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-7 p-6 flex flex-col justify-center space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B16] dark:text-amber-400">
                      Estúdio de Áudio Pedagógico · PT-BR
                    </p>
                    <p className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                      Transforme sua aula em um Podcast-Aula que desperta curiosidade
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Ao clicar em <strong>“Criar Podcast-Aula Agora”</strong>, nossa oficina escreve
                      o diálogo vivo com gancho inicial, descoberta científica e pausa prática de 30s
                      — e gera o áudio em duas vozes brasileiras pronto para ouvir ou baixar.
                    </p>
                  </div>
                </div>
              )}

              {podcast && (
                <div className="space-y-4" data-testid="podcast-player-ready">
                  <div className="rounded-2xl bg-[#0B1220] text-white border border-slate-800 overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                      <div className="md:col-span-4 relative min-h-[160px] bg-[#08101C]">
                        <img
                          src={podcastStudioCinemaImg}
                          alt="Capa do Podcast-Aula com Prof. Clara e Prof. Lucas"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/80 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="md:col-span-8 p-5 space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-300">
                              Podcast-Aula · Prof. Clara & Prof. Lucas
                            </span>
                            <h4 className="font-editorial text-xl font-bold text-white leading-snug">
                              {podcast.episodeTitle}
                            </h4>
                            <p className="text-xs text-slate-300">{podcast.episodeSummary}</p>
                          </div>

                          <a
                            href={podcast.audioUrl}
                            download="podcast-aula-estudio-educador.wav"
                            className="min-h-[36px] px-3.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Baixar áudio (.wav)</span>
                          </a>
                        </div>

                        <audio
                          ref={audioRef}
                          controls
                          src={podcast.audioUrl}
                          className="w-full h-11"
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 pt-1">
                          <span className="truncate">Aula: {podcast.sourcesUsed.join(" + ")}</span>
                          <div className="inline-flex items-center gap-1.5">
                            <span className="text-slate-400">Ritmo:</span>
                            {[0.9, 1, 1.15, 1.3].map((rate) => (
                              <button
                                key={rate}
                                type="button"
                                onClick={() => setPlaybackRate(rate)}
                                className={`px-2 py-0.5 rounded font-mono text-[11px] cursor-pointer ${
                                  playbackRate === rate
                                    ? "bg-[#D96B16] text-white"
                                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                                }`}
                              >
                                {rate}x
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Transcript */}
                  <div className="rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-800 p-4 space-y-3 max-h-72 overflow-y-auto">
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-white">
                      Transcrição do Podcast-Aula (para acompanhar em sala ou incluir estudantes)
                    </p>
                    <div className="space-y-2.5 text-xs">
                      {podcast.transcript.map((turn, idx) => (
                        <div key={idx} className="leading-relaxed">
                          <strong
                            className={
                              turn.speaker === "Clara"
                                ? "text-[#0F766E] dark:text-[#2DD4BF]"
                                : "text-[#D96B16] dark:text-amber-400"
                            }
                          >
                            Prof. {turn.speaker}:{" "}
                          </strong>
                          <span className="text-slate-700 dark:text-slate-200">{turn.line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── TAB 3: VISUAL INFOGRAPHIC STUDIO (6 STYLES), MIND MAP, LESSON PLAN & FAQ ── */}
          {activeTab === "artifacts" && (
            <div className="p-5 sm:p-6 space-y-5">
              <div className="space-y-1">
                <h3 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white">
                  Estúdio de Infográficos Visuais & Planos Prontos
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Escolha o estilo visual, o formato e clique abaixo para gerar a imagem pronta a
                  partir dos {selectedModules.length} módulo(s) escolhido(s) — com download em PNG
                  em alta resolução.
                </p>
              </div>

              {/* 6-Style Visual Picker + Orientation + Detail Level */}
              <div className="rounded-2xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-800 p-4 space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-bold text-[#0F172A] dark:text-white">
                    1. Escolha o estilo visual do infográfico
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                    {INFOGRAPHIC_STYLES.map((st) => {
                      const active = st.id === infographicStyle;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          data-testid={`studio-style-card-${st.id}`}
                          aria-pressed={active}
                          onClick={() => setInfographicStyle(st.id)}
                          className={`group rounded-xl border text-left overflow-hidden transition-all cursor-pointer flex flex-col ${
                            active
                              ? "bg-[#0F766E] text-white border-[#0F766E] ring-2 ring-[#0F766E]/30 shadow-sm"
                              : "bg-white dark:bg-[#111B30] text-[#0F172A] dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#FAF8F3] border-b border-black/5">
                            <img
                              src={INFOGRAPHIC_STYLE_ART[st.id]}
                              alt={`Prévia do estilo visual ${st.label}`}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="p-2 space-y-0.5">
                            <span className="block text-[11px] font-bold leading-tight truncate">
                              {st.label.split(" ")[0]}
                            </span>
                            <span
                              className={`block text-[10px] leading-snug line-clamp-1 ${
                                active ? "text-teal-100" : "text-slate-500 dark:text-slate-400"
                              }`}
                            >
                              {st.shortTag}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#E5DEC9] dark:border-slate-800">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block">
                      2. Formato da Imagem
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {INFOGRAPHIC_ORIENTATIONS.map((ori) => (
                        <button
                          key={ori.id}
                          type="button"
                          onClick={() => setInfographicOrientation(ori.id)}
                          className={`px-2.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                            infographicOrientation === ori.id
                              ? "bg-[#0F172A] text-white border-[#0F172A] dark:bg-[#0F766E] dark:border-[#0F766E]"
                              : "bg-white dark:bg-[#111B30] text-[#0F172A] dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                          }`}
                        >
                          <span className="block text-[11px] font-bold">
                            {ori.label.split(" ")[0]}
                          </span>
                          <span className="block text-[10px] opacity-75">{ori.hint}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block">
                      3. Nível de Detalhe
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {INFOGRAPHIC_DETAIL_LEVELS.map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setInfographicDetailLevel(lvl.id)}
                          className={`px-2.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                            infographicDetailLevel === lvl.id
                              ? "bg-[#0F172A] text-white border-[#0F172A] dark:bg-[#0F766E] dark:border-[#0F766E]"
                              : "bg-white dark:bg-[#111B30] text-[#0F172A] dark:text-slate-200 border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                          }`}
                        >
                          <span className="block text-[11px] font-bold">{lvl.label}</span>
                          <span className="block text-[10px] opacity-75">{lvl.hint}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {(
                  [
                    {
                      id: "infographic",
                      title: "Gerar Infográfico Visual",
                      desc: "Pôster ilustrado + PNG",
                      icon: Layers,
                    },
                    {
                      id: "mind_map",
                      title: "Mapa Visual",
                      desc: "4 ramos conectados + PNG",
                      icon: Network,
                    },
                    {
                      id: "study_guide",
                      title: "Plano de 50 min",
                      desc: "Roteiro cronometrado BNCC",
                      icon: Brain,
                    },
                    {
                      id: "faq_briefing",
                      title: "Guia p/ Famílias",
                      desc: "Perguntas e respostas claras",
                      icon: FileText,
                    },
                  ] as const
                ).map((btn) => {
                  const Icon = btn.icon;
                  const isLoading = loadingArtifactType === btn.id;
                  const isActive = activeArtifact?.artifactType === btn.id;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      data-testid={`generate-artifact-${btn.id}`}
                      disabled={loadingArtifactType !== null}
                      onClick={() => handleGenerateArtifact(btn.id)}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer disabled:opacity-60 space-y-1 ${
                        isActive
                          ? "bg-[#0F766E] text-white border-[#0F766E]"
                          : "bg-[#FAF8F3] dark:bg-[#0B1220] text-[#0F172A] dark:text-white border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Icon
                          className={`w-4 h-4 ${
                            isActive ? "text-amber-300" : "text-[#0F766E] dark:text-[#2DD4BF]"
                          }`}
                        />
                        {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      </div>
                      <p className="text-xs font-bold">{btn.title}</p>
                      <p
                        className={`text-[11px] ${
                          isActive ? "text-teal-100" : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {btn.desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              {artifactError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{artifactError}</span>
                </div>
              )}

              {activeArtifact && (
                <div data-testid="generated-artifact-board">
                  <VisualInfographicRenderer
                    data={activeArtifact}
                    styleId={infographicStyle}
                    orientation={infographicOrientation}
                    onChangeStyle={setInfographicStyle}
                    onChangeOrientation={setInfographicOrientation}
                  />
                </div>
              )}
            </div>
          )}

          {/* ── TAB 4: ASSISTENTE PEDAGÓGICO DA AULA ── */}
          {activeTab === "chat" && (
            <div className="p-5 sm:p-6 flex flex-col gap-4 min-h-[460px]">
              <div className="space-y-1">
                <h3 className="font-editorial text-lg font-bold text-[#0F172A] dark:text-white">
                  Tire Dúvidas e Adapte Ideias sobre esta Aula
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Converse diretamente com o material científico dos {selectedModules.length} módulo(s)
                  escolhido(s) {customSources.length > 0 ? `+ ${customSources.length} doc(s) da escola` : ""} para
                  criar perguntas, dinâmicas e exemplos sob medida.
                </p>
              </div>

              {/* Starter Suggestions */}
              {chatMessages.length === 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-auto">
                  {[
                    "Quais são os 3 conceitos mais importantes destas fontes para explicar em 15 minutos?",
                    "Crie 3 perguntas socráticas para abrir um debate com adolescentes sobre este tema.",
                    "Como apresentar este conteúdo em uma reunião de pais sem tom moralista?",
                    "Que evidência científica destas fontes posso destacar no mural da escola?",
                  ].map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => void sendNotebookQuestion(q)}
                      className="p-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E] text-left text-xs text-[#0F172A] dark:text-slate-200 leading-snug transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] mb-1.5" />
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Messages List */}
              {chatMessages.length > 0 && (
                <div className="flex-1 space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`rounded-xl p-4 text-xs sm:text-sm space-y-2 ${
                        msg.role === "user"
                          ? "bg-[#0F766E] text-white ml-8"
                          : "bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#E5DEC9] dark:border-slate-800 text-[#0F172A] dark:text-slate-100 mr-4"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <p className="leading-relaxed">{msg.content}</p>
                      ) : (
                        <>
                          <div className="prose prose-sm dark:prose-invert max-w-none leading-relaxed">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                          </div>
                          {msg.citations && msg.citations.length > 0 && (
                            <p className="text-[11px] text-[#0F766E] dark:text-[#2DD4BF] pt-1 border-t border-[#E5DEC9] dark:border-slate-800">
                              <strong>Fontes citadas:</strong> {msg.citations.join(" · ")}
                            </p>
                          )}
                          {msg.followUps && msg.followUps.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {msg.followUps.map((f, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={() => void sendNotebookQuestion(f)}
                                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#111B30] border border-[#DFD7C8] dark:border-slate-700 hover:border-[#0F766E] text-[11px] font-medium text-slate-700 dark:text-slate-300 cursor-pointer text-left"
                                >
                                  {f}
                                </button>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                  {loadingChat && (
                    <div className="flex items-center gap-2 text-xs text-slate-500 px-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0F766E]" />
                      <span>Consultando as fontes do caderno...</span>
                    </div>
                  )}
                </div>
              )}

              {chatError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{chatError}</span>
                </div>
              )}

              <form onSubmit={handleChatSubmit} className="flex items-center gap-2 pt-2 border-t border-[#E5DEC9] dark:border-slate-800">
                <input
                  type="text"
                  data-testid="notebook-chat-input"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Pergunte algo sobre as fontes selecionadas..."
                  className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1220] border border-[#D4CBB8] dark:border-slate-700 text-xs sm:text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                />
                <button
                  type="submit"
                  data-testid="notebook-chat-submit"
                  disabled={loadingChat || !chatInput.trim()}
                  className="min-h-[44px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Perguntar</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Projection Overlay for Live Generated 15 Slides */}
      {isFullscreen && liveDeck && currentLiveSlide && (
        <div
          className="fixed inset-0 z-[95] bg-[#060C16] text-white flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Modo Projeção 15 Slides"
        >
          <div className="px-6 py-3 bg-[#0B1220] border-b border-slate-800 flex items-center justify-between gap-4 text-xs">
            <span className="font-semibold text-[#2DD4BF]">
              {liveDeck.deckTitle} · Slide {String(currentLiveSlide.slideNumber).padStart(2, "0")} /{" "}
              {String(liveDeck.slides.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((p) => (p > 0 ? p - 1 : liveDeck.slides.length - 1))
                }
                className="min-h-[34px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 font-semibold cursor-pointer"
              >
                ← Anterior
              </button>
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((p) => (p < liveDeck.slides.length - 1 ? p + 1 : 0))
                }
                className="min-h-[34px] px-3 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] font-semibold cursor-pointer"
              >
                Próximo →
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="min-h-[34px] px-3 rounded-lg bg-white text-[#0F172A] hover:bg-rose-500 hover:text-white font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Sair (Esc)</span>
              </button>
            </div>
          </div>

          <div className="flex-1 relative overflow-hidden flex items-center justify-center p-6 sm:p-12">
            <img
              src={currentSlideImage}
              alt={currentLiveSlide.headline}
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#060C16]/95 via-[#060C16]/85 to-[#060C16]/75"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-[#2DD4BF]">
                  {currentLiveSlide.block}
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight text-white">
                  {currentLiveSlide.headline}
                </h2>
                <ul className="space-y-3 text-base sm:text-xl text-slate-100">
                  {currentLiveSlide.onScreenBullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2.5 w-2 h-2 rounded-full bg-[#F59E0B] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 rounded-2xl bg-[#0D1A2D]/90 border border-white/15 p-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
                  {currentLiveSlide.infographicTitle}
                </p>
                <div className="space-y-3">
                  {currentLiveSlide.infographicItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white/8 border border-white/10 space-y-0.5"
                    >
                      <span className="text-xs font-semibold text-[#2DD4BF] block">
                        {item.label}
                      </span>
                      <span className="text-base text-white block">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-3 bg-[#0B1220] border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between gap-4">
            <span>
              <strong>Fala sugerida:</strong> {currentLiveSlide.teacherNarrative}
            </span>
            <span className="shrink-0 text-slate-400">{currentLiveSlide.sourceCitation}</span>
          </div>
        </div>
      )}
    </section>
  );
}
