import { useState, useEffect, useMemo, useRef, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Flame,
  FlaskConical,
  Globe,
  GraduationCap,
  Heart,
  Leaf,
  Library,
  Loader2,
  Mail,
  MapPin,
  Maximize2,
  MessageSquare,
  Minimize2,
  Network,
  Phone,
  Quote,
  Radar,
  RefreshCw,
  RotateCcw,
  Scale,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Smile,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Volume2,
  VolumeX,
  Wind,
  X,
} from "lucide-react";
import alegriaAvatar from "@/assets/images/sra_alegria_hollywood_cta_1796273626201.jpg";
import presencialBannerImg from "@/assets/images/projetos_faixa_hollywood_1796273627952.jpg";
import FloatingCourseCTA from "@/components/landing/FloatingCourseCTA";
import {
  buildMessageFromCuratedEntry,
  requestAlegriaStructuredReply,
  resolveClientPageContext,
  type ChatMenuTab,
  type CognitiveDepth,
  type GlobalAlegriaStudioTab,
  type UnifiedChatMessage,
  type UnifiedCta,
} from "@/lib/alegria-page-context";
import {
  CURATED_KNOWLEDGE_BANK,
  getCuratedEntriesForPage,
  type CuratedKnowledgeEntry,
  type KnowledgeEntryIconKey,
} from "@/lib/alegria-knowledge-bank";
import {
  buildFacilitatorMailtoHref,
  buildFacilitatorWhatsAppHref,
  getActiveFacilitatorConfig,
} from "@/lib/alegria-facilitator-config";
import { supabase } from "@/integrations/supabase/client";

type StudioViewTab = "mentoria" | "guia" | "salvos" | "facilitador";

const THINK_STAGES = [
  "Identificando o tema desta página...",
  "Consultando o acervo científico verificado...",
  "Estruturando explicação, referências e próximos passos...",
];

const DEPTH_OPTIONS: Array<{ id: CognitiveDepth; label: string; hint: string }> = [
  { id: "direto", label: "Objetivo", hint: "Síntese clara e direta" },
  { id: "academico", label: "Aprofundado", hint: "Estudos, metodologia e nuances" },
  { id: "pratico", label: "Prático", hint: "Passo a passo para o dia a dia" },
];

const SLASH_SHORTCUTS: Array<{ cmd: string; label: string; prompt: (pageLabel: string) => string }> = [
  {
    cmd: "Tabela",
    label: "Resumir em tabela",
    prompt: (p) => `Sintetize os pontos-chave de ${p} em uma tabela comparativa clara.`,
  },
  {
    cmd: "Prática",
    label: "Prática de 1 min",
    prompt: (p) => `Me ensine uma micro-prática científica de 60 segundos conectada a ${p}.`,
  },
  {
    cmd: "Fontes",
    label: "Estudos e autores",
    prompt: (p) => `Quais estudos, autores e cuidados científicos fundamentam ${p}?`,
  },
  {
    cmd: "7 Eixos",
    label: "Mapa dos 7 Eixos",
    prompt: () => "Mostre o mapa completo dos 7 Eixos da Formação em Ciência da Felicidade em tabela.",
  },
];

const FACILITATOR_TOPICS = [
  "VitalOS · NR-1",
  "Game da Felicidade",
  "Escolas & Educação",
  "Cidades · FIB & ODS",
  "Consultoria / Mentoria FPT",
  "Dúvida nos 7 Eixos",
] as const;

const ATTENDANCE_MODALITIES = [
  {
    id: "presencial-bsb",
    label: "Presencial · Brasília",
    detail: "Impact HUB Brasília (Asa Norte)",
  },
  {
    id: "in-company",
    label: "Visita Técnica / In-Company",
    detail: "Escolas, empresas e cidades no Brasil",
  },
  {
    id: "online",
    label: "Reunião Online Guiada",
    detail: "Diagnóstico com especialista FPT",
  },
] as const;

const BOOKMARKS_STORAGE_KEY = "mf_alegria_bookmarks_v1";

function renderSemanticIcon(key: KnowledgeEntryIconKey, className = "w-4 h-4") {
  switch (key) {
    case "brain":
      return <Brain className={className} aria-hidden />;
    case "leaf":
      return <Leaf className={className} aria-hidden />;
    case "trending":
      return <TrendingUp className={className} aria-hidden />;
    case "graduation":
      return <GraduationCap className={className} aria-hidden />;
    case "scale":
      return <Scale className={className} aria-hidden />;
    case "briefcase":
      return <Briefcase className={className} aria-hidden />;
    case "globe":
      return <Globe className={className} aria-hidden />;
    case "wind":
      return <Wind className={className} aria-hidden />;
    case "radar":
      return <Radar className={className} aria-hidden />;
    case "heart":
      return <Heart className={className} aria-hidden />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden />;
    case "network":
      return <Network className={className} aria-hidden />;
    case "smile":
      return <Smile className={className} aria-hidden />;
    case "flame":
      return <Flame className={className} aria-hidden />;
    case "flask":
      return <FlaskConical className={className} aria-hidden />;
    case "users":
      return <Users className={className} aria-hidden />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden />;
    case "book":
      return <BookOpen className={className} aria-hidden />;
    default:
      return <Compass className={className} aria-hidden />;
  }
}

function shouldHideDockOnPath(pathname: string): boolean {
  const path = pathname.toLowerCase();
  if (path === "/alegria" || path.startsWith("/alegria/")) return true;
  if (path === "/auth" || path.startsWith("/auth/")) return true;
  if (path === "/playbook-nr1" || path.startsWith("/playbook-nr1/")) return true;
  if (/^\/ciencia-da-felicidade\/eixo-\d+\/aprender/.test(path)) return true;
  return false;
}

function loadBookmarks(): UnifiedChatMessage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UnifiedChatMessage[]) : [];
  } catch {
    return [];
  }
}

export default function UnifiedAlegriaDock() {
  const location = useLocation();
  const navigate = useNavigate();

  const hidden = shouldHideDockOnPath(location.pathname);
  const pageCtx = resolveClientPageContext(location.pathname);
  const facilitator = useMemo(() => getActiveFacilitatorConfig(), []);
  const isBemEstarLanding =
    location.pathname === "/ciencia-do-bem-estar" || location.pathname === "/ciencia-do-bem-estar/";
  const isHomeRoute = location.pathname === "/" || location.pathname === "";

  const [open, setOpen] = useState(false);
  const [hideLauncherInHomeHero, setHideLauncherInHomeHero] = useState<boolean>(isHomeRoute);
  const [expandedWidth, setExpandedWidth] = useState(true);
  const [contextBannerCollapsed, setContextBannerCollapsed] = useState(true);
  const [studioTab, setStudioTab] = useState<StudioViewTab>("mentoria");
  const [depth, setDepth] = useState<CognitiveDepth>("direto");

  const [contextPath, setContextPath] = useState<string>(location.pathname);
  const [messages, setMessages] = useState<UnifiedChatMessage[]>(() => [pageCtx.welcomeMessage]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [thinkStage, setThinkStage] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);

  // Curated Knowledge Explorer state
  const [guideScope, setGuideScope] = useState<"pagina" | "integral">("pagina");
  const [guideSearch, setGuideSearch] = useState("");

  // Bookmarks, Copy, Speech & Export states
  const [bookmarks, setBookmarks] = useState<UnifiedChatMessage[]>(loadBookmarks);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [exportedFeedback, setExportedFeedback] = useState(false);

  // Human Facilitator & In-Person Attendance state
  const [attendanceModality, setAttendanceModality] = useState<string>(ATTENDANCE_MODALITIES[0].label);
  const [facilitatorTopic, setFacilitatorTopic] = useState<string>(FACILITATOR_TOPICS[0]);
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSegment, setLeadSegment] = useState<"individual" | "school" | "company">("individual");
  const [leadConsent, setLeadConsent] = useState(false);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<UnifiedChatMessage[]>(messages);
  messagesRef.current = messages;

  // Persist bookmarks
  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks.slice(0, 24)));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  // Stop speech when drawer closes
  useEffect(() => {
    if (!open && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
  }, [open]);

  // Auto-sync welcome state when route changes and user hasn't conversed yet
  useEffect(() => {
    const nextCtx = resolveClientPageContext(location.pathname);
    if (messagesRef.current.length <= 1) {
      setMessages([nextCtx.welcomeMessage]);
      setContextPath(location.pathname);
    }
  }, [location.pathname]);

  // Listen for global open requests (from LandingPage, Project Modals, LabShell, etc.)
  useEffect(() => {
    const onOpenEvent = (event: Event) => {
      const detail = (
        event as CustomEvent<{
          prompt?: string;
          tab?: ChatMenuTab;
          studioTab?: GlobalAlegriaStudioTab;
          facilitatorTopic?: string;
        }>
      ).detail;
      setOpen(true);
      setExpandedWidth(true);
      setShowTooltip(false);
      if (detail?.facilitatorTopic) {
        setFacilitatorTopic(detail.facilitatorTopic);
      }
      if (detail?.studioTab) {
        setStudioTab(detail.studioTab);
      } else {
        setStudioTab("mentoria");
      }
      if (detail?.prompt && detail?.studioTab !== "facilitador") {
        void handleSendMessage(detail.prompt, detail.tab ?? "pagina");
      }
    };
    window.addEventListener("mf:open-alegria", onOpenEvent);
    return () => window.removeEventListener("mf:open-alegria", onOpenEvent);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, depth]);

  // On Home (`/`), keep Section 1 (Hero video + interactive glass card) completely unobstructed;
  // reveal the floating Sra. AlegrIA CTA smoothly once the user reaches Section 2 onward.
  useEffect(() => {
    if (!isHomeRoute || typeof window === "undefined") {
      setHideLauncherInHomeHero(false);
      return;
    }

    const evaluateHeroVisibility = () => {
      const heroBand =
        document.querySelector<HTMLElement>('[data-testid="hero-cinema-video-band"]') ??
        document.getElementById("nosso-principio");

      if (!heroBand) {
        setHideLauncherInHomeHero(window.scrollY < 460);
        return;
      }

      const rect = heroBand.getBoundingClientRect();
      // Hide while the Hero cinema band still occupies the lower/middle viewport;
      // reveal as soon as Section 2 comes cleanly into view.
      const stillInHero = rect.bottom > 180;
      setHideLauncherInHomeHero(stillInHero);
    };

    evaluateHeroVisibility();
    const raf = window.requestAnimationFrame(evaluateHeroVisibility);
    window.addEventListener("scroll", evaluateHeroVisibility, { passive: true });
    window.addEventListener("resize", evaluateHeroVisibility, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", evaluateHeroVisibility);
      window.removeEventListener("resize", evaluateHeroVisibility);
    };
  }, [isHomeRoute]);

  // Non-intrusive delayed tooltip
  useEffect(() => {
    if (open || hidden || hideLauncherInHomeHero) {
      setShowTooltip(false);
      return;
    }
    try {
      if (sessionStorage.getItem("alegria_dock_tooltip_v3") === "1") return;
    } catch {
      // ignore
    }
    const timer = window.setTimeout(() => setShowTooltip(true), 14000);
    return () => window.clearTimeout(timer);
  }, [open, hidden, hideLauncherInHomeHero]);

  // Rotate thinking stages
  useEffect(() => {
    if (!thinking) {
      setThinkStage(0);
      return;
    }
    const timer = window.setInterval(() => {
      setThinkStage((prev) => (prev + 1) % THINK_STAGES.length);
    }, 1150);
    return () => window.clearInterval(timer);
  }, [thinking]);

  // Escape closes drawer
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!open || studioTab !== "mentoria") return;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, thinking, open, studioTab]);

  // Filtered Curated Knowledge Entries
  const pageCuratedEntries = useMemo(
    () => getCuratedEntriesForPage(location.pathname),
    [location.pathname],
  );

  const visibleGuideEntries = useMemo(() => {
    const base = guideScope === "pagina" ? pageCuratedEntries : CURATED_KNOWLEDGE_BANK;
    const q = guideSearch.trim().toLowerCase();
    if (!q) return base;
    return CURATED_KNOWLEDGE_BANK.filter((item) =>
      `${item.question} ${item.shortTitle} ${item.tags.join(" ")} ${item.body} ${item.citations.join(" ")}`
        .toLowerCase()
        .includes(q),
    );
  }, [guideScope, guideSearch, pageCuratedEntries]);

  if (hidden) return null;

  const dismissTooltip = () => {
    setShowTooltip(false);
    try {
      sessionStorage.setItem("alegria_dock_tooltip_v3", "1");
    } catch {
      // ignore
    }
  };

  const handleSyncToCurrentPage = () => {
    const freshCtx = resolveClientPageContext(location.pathname);
    setContextPath(location.pathname);
    setStudioTab("mentoria");
    setMessages((prev) => [
      ...prev,
      {
        ...freshCtx.welcomeMessage,
        id: `sync-${Date.now()}`,
      },
    ]);
  };

  const handleResetChat = () => {
    const freshCtx = resolveClientPageContext(location.pathname);
    setContextPath(location.pathname);
    setStudioTab("mentoria");
    setMessages([freshCtx.welcomeMessage]);
    setInput("");
  };

  const handleSendMessage = async (text: string, overrideTab: ChatMenuTab = "pagina") => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    if (trimmed.toLowerCase() === "/facilitador") {
      setInput("");
      setStudioTab("facilitador");
      return;
    }

    setStudioTab("mentoria");
    const userMsg: UnifiedChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      body: trimmed,
    };

    const compactHistory = messagesRef.current
      .slice(-8)
      .map((m) => ({
        role: m.role,
        content: m.empathyLead ? `${m.empathyLead}\n${m.body}` : m.body,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);
    setContextPath(location.pathname);

    const reply = await requestAlegriaStructuredReply({
      message: trimmed,
      pathname: location.pathname,
      activeTab: overrideTab,
      depth,
      history: compactHistory,
    });

    setMessages((prev) => [...prev, reply]);
    setThinking(false);
  };

  const handleSelectCuratedEntry = (entry: CuratedKnowledgeEntry) => {
    const userMsg: UnifiedChatMessage = {
      id: `user-guide-${Date.now()}`,
      role: "user",
      body: entry.question,
    };
    const reply = buildMessageFromCuratedEntry(entry, pageCtx);
    setMessages((prev) => [...prev, userMsg, reply]);
    setStudioTab("mentoria");
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleSendMessage(input);
  };

  const handleCtaAction = (cta: UnifiedCta) => {
    if (cta.actionType === "lead") {
      const target = document.getElementById("captacao-leads");
      if (target) {
        setOpen(false);
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
      setStudioTab("facilitador");
      return;
    }

    if (cta.actionType === "scroll" && cta.to.startsWith("#")) {
      const target = document.getElementById(cta.to.slice(1));
      if (target) {
        setOpen(false);
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    setOpen(false);
    navigate(cta.to);
  };

  const handleCopyMessage = async (msg: UnifiedChatMessage) => {
    const text = [
      msg.empathyLead ?? "",
      msg.body,
      msg.citations?.length ? `Fontes: ${msg.citations.join(" · ")}` : "",
      msg.learningCard
        ? `Micro-prática (${msg.learningCard.duration}): ${msg.learningCard.practice}`
        : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === msg.id ? null : curr)), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleToggleSpeak = (msg: UnifiedChatMessage) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speakingId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const cleanText = `${msg.empathyLead ?? ""}. ${msg.body.replace(/\*\*/g, "")}`;
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "pt-BR";
    utterance.rate = 1.02;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleBookmark = (msg: UnifiedChatMessage) => {
    setBookmarks((prev) => {
      const exists = prev.some((item) => item.id === msg.id);
      if (exists) return prev.filter((item) => item.id !== msg.id);
      return [msg, ...prev];
    });
  };

  const handleExportMarkdown = () => {
    const lines = [
      `# Diário de Mentoria AlegrIA — ${pageCtx.pageLabel}`,
      `Data: ${new Date().toLocaleString("pt-BR")}`,
      `Sub-Skill: ${pageCtx.skillTitle} (${pageCtx.evidenceBadge})`,
      "",
      ...messages.map((m) => {
        if (m.role === "user") return `## Pergunta\n${m.body}\n`;
        const parts = [`## AlegrIA (${m.skillBadge ?? pageCtx.skillTitle})`];
        if (m.empathyLead) parts.push(`**${m.empathyLead}**`);
        parts.push(m.body);
        if (m.table) {
          parts.push(`\n### ${m.table.caption}`);
          parts.push(`| ${m.table.headers.join(" | ")} |`);
          parts.push(`| ${m.table.headers.map(() => "---").join(" | ")} |`);
          m.table.rows.forEach((r) => parts.push(`| ${r.join(" | ")} |`));
        }
        if (m.learningCard) {
          parts.push(
            `\n> **Micro-prática (${m.learningCard.duration}) — ${m.learningCard.concept}:** ${m.learningCard.practice} _(${m.learningCard.evidence})_`,
          );
        }
        if (m.citations?.length) {
          parts.push(`\nFontes PAA: ${m.citations.join(" · ")}`);
        }
        return parts.join("\n") + "\n";
      }),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mentoria-alegria-${new Date().toISOString().slice(0, 10)}.md`;
    link.click();
    URL.revokeObjectURL(url);
    setExportedFeedback(true);
    window.setTimeout(() => setExportedFeedback(false), 2000);
  };

  const handleInlineLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLeadError(null);
    const trimmedName = leadName.trim();
    const trimmedEmail = leadEmail.trim();
    if (!trimmedName || !trimmedEmail.includes("@")) {
      setLeadError("Informe seu nome e um e-mail válido.");
      return;
    }
    if (!leadConsent) {
      setLeadError("Confirme o consentimento LGPD para continuar.");
      return;
    }

    setLeadSubmitting(true);
    try {
      const { error } = await supabase.from("leads").insert({
        name: trimmedName,
        email: trimmedEmail,
        organization: `${facilitatorTopic} · ${pageCtx.pageLabel}`,
        segment: leadSegment,
        city: null,
      });
      if (error) throw error;
      setLeadSubmitted(true);
      setStudioTab("mentoria");
      setMessages((prev) => [
        ...prev,
        {
          id: `lead-ok-${Date.now()}`,
          role: "assistant",
          empathyLead: `Pronto, ${trimmedName.split(" ")[0]}! Sua solicitação foi encaminhada ao Facilitador Pedagógico.`,
          body: `Registramos seu contexto (**${pageCtx.pageLabel}** · *${facilitatorTopic}*). Se desejar resposta ainda mais ágil agora, utilize o botão verde de **WhatsApp do Facilitador** na aba Facilitador.`,
          ctas: [
            { label: "Explorar Mapa dos 7 Eixos", to: "/ciencia-da-felicidade/curso", variant: "primary", actionType: "route" },
            { label: "Abrir Laboratório Científico", to: "/ciencia-da-felicidade/lab", variant: "outline", actionType: "route" },
          ],
          skillBadge: `${pageCtx.skillTitle} · Escalonamento Humano`,
        },
      ]);
    } catch {
      setLeadError("Não foi possível enviar pelo formulário agora. Utilize o WhatsApp ou E-mail direto acima.");
    } finally {
      setLeadSubmitting(false);
    }
  };

  const routeChangedSinceLastTurn = contextPath !== location.pathname && messages.length > 1;
  const lastUserQuestion = [...messages].reverse().find((m) => m.role === "user")?.body;

  const facilitatorWhatsAppHref = buildFacilitatorWhatsAppHref(facilitator, {
    pageLabel: pageCtx.pageLabel,
    topic: `${attendanceModality} · ${facilitatorTopic}`,
    lastQuestion: lastUserQuestion,
  });

  const facilitatorMailtoHref = buildFacilitatorMailtoHref(facilitator, {
    pageLabel: pageCtx.pageLabel,
    topic: `${attendanceModality} · ${facilitatorTopic}`,
    lastQuestion: lastUserQuestion,
  });

  const renderMessageCard = (msg: UnifiedChatMessage, compact = false) => {
    const isBookmarked = bookmarks.some((b) => b.id === msg.id);
    const isSpeaking = speakingId === msg.id;

    return (
      <article
        key={msg.id}
        className={`rounded-2xl border p-4 space-y-3.5 text-sm leading-relaxed transition-colors ${
          msg.isCrisisGuardrail
            ? "bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800"
            : "bg-white dark:bg-[#131C30] border-[#E4DDD0] dark:border-slate-800 shadow-[0_2px_10px_rgba(11,16,27,0.04)]"
        }`}
      >
        {/* Message Instructional Header & Action Micro-Toolbar */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-1.5 min-w-0">
            <Sparkles className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0F766E] dark:text-[#2DD4BF] truncate">
              {msg.skillBadge ?? pageCtx.skillTitle}
            </span>
          </div>
          {!compact && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => handleToggleSpeak(msg)}
                aria-label={isSpeaking ? "Pausar leitura em voz alta" : "Ouvir resposta em voz alta"}
                title={isSpeaking ? "Pausar áudio" : "Ouvir em voz alta (PT-BR)"}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  isSpeaking
                    ? "bg-[#0F766E] text-white"
                    : "text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => void handleCopyMessage(msg)}
                aria-label="Copiar resposta"
                title="Copiar texto e fontes"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {copiedId === msg.id ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleToggleBookmark(msg)}
                aria-label={isBookmarked ? "Remover dos salvos" : "Salvar insight de estudo"}
                title={isBookmarked ? "Remover dos salvos" : "Salvar nos meus insights"}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  isBookmarked
                    ? "text-[#D97706] bg-amber-50 dark:bg-amber-950/40"
                    : "text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {isBookmarked ? (
                  <BookmarkCheck className="w-3.5 h-3.5" />
                ) : (
                  <Bookmark className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Transparent API Status Notice when serving Curated RAG Rescue */}
        {msg.apiErrorNotice && (
          <div className="rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300/80 dark:border-amber-700/60 px-3 py-2.5 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden />
            <p className="leading-snug">{msg.apiErrorNotice}</p>
          </div>
        )}

        {/* Empathy Lead */}
        {msg.empathyLead && (
          <p className="font-semibold text-[15px] text-[#162033] dark:text-white flex items-start gap-2 leading-snug">
            {msg.isCrisisGuardrail && (
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            )}
            <span>{msg.empathyLead}</span>
          </p>
        )}

        {/* Markdown Body */}
        <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none text-[14.5px] leading-[1.68] text-slate-700 dark:text-slate-200 prose-strong:text-[#162033] dark:prose-strong:text-white prose-p:my-2 prose-ul:my-2 prose-li:my-0.5">
          <ReactMarkdown>{msg.body}</ReactMarkdown>
        </div>

        {/* Clean Unboxed Scientific Citations */}
        {msg.citations && msg.citations.length > 0 && (
          <div className="flex items-start gap-1.5 text-[11px] font-mono text-[#0F766E] dark:text-[#2DD4BF] pt-0.5">
            <Quote className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden />
            <span>Fontes auditadas PAA: {msg.citations.join(" · ")}</span>
          </div>
        )}

        {/* Structured Graphic Instructional Table */}
        {msg.table && (
          <div className="rounded-xl border border-[#E4DDD0] dark:border-slate-700/80 overflow-hidden bg-[#FAF8F4] dark:bg-[#0D1424]">
            <div className="px-3.5 py-2 border-b border-[#E4DDD0] dark:border-slate-700/80 bg-[#F4F0E8] dark:bg-slate-800/70 flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-[#162033] dark:text-slate-100">
                {msg.table.caption}
              </p>
              <span className="font-mono text-[10px] text-[#64748B] dark:text-slate-400 tabular-nums">
                {msg.table.rows.length} itens
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E4DDD0] dark:border-slate-700/70">
                    {msg.table.headers.map((head) => (
                      <th
                        key={head}
                        scope="col"
                        className="px-3.5 py-2 font-semibold text-[#162033] dark:text-slate-200 whitespace-nowrap"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECE6DA] dark:divide-slate-800">
                  {msg.table.rows.map((row, rIdx) => (
                    <tr
                      key={`${msg.id}-r-${rIdx}`}
                      className="odd:bg-white/60 dark:odd:bg-slate-900/30"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={`${msg.id}-c-${rIdx}-${cIdx}`}
                          className={`px-3.5 py-2 align-top tabular-nums ${
                            cIdx === 0
                              ? "font-semibold text-[#162033] dark:text-white"
                              : "text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Micro-Practice Learning Card */}
        {msg.learningCard && (
          <div className="rounded-xl bg-[#F5F0E6] dark:bg-[#19233A] border border-amber-600/25 dark:border-amber-400/25 p-3.5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold text-[#B45309] dark:text-[#F59E0B] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden />
                <span>{msg.learningCard.concept}</span>
              </p>
              <span className="font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 shrink-0">
                <Clock className="w-3 h-3" aria-hidden />
                {msg.learningCard.duration}
              </span>
            </div>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              <strong className="font-semibold">Micro-prática:</strong> {msg.learningCard.practice}
            </p>
            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Evidência: {msg.learningCard.evidence}
            </p>
          </div>
        )}

        {/* Retry Gemini + Escalate to Human Facilitator when API notice is present */}
        {msg.retryPrompt && !compact && (
          <div className="flex flex-wrap gap-2 pt-0.5">
            <button
              type="button"
              disabled={thinking}
              onClick={() => void handleSendMessage(msg.retryPrompt!)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#162033] dark:bg-[#F8FAFC] text-white dark:text-[#0F172A] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden />
              Tentar novamente com Gemini
            </button>
            <button
              type="button"
              onClick={() => setStudioTab("facilitador")}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5" aria-hidden />
              Falar com Facilitador Humano
            </button>
          </div>
        )}

        {/* Contextual Page CTAs — Compact Single-Band Strip */}
        {msg.ctas && msg.ctas.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {msg.ctas.map((cta) => (
              <button
                key={`${msg.id}-${cta.label}`}
                type="button"
                onClick={() => handleCtaAction(cta)}
                className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  cta.variant === "primary"
                    ? "bg-[#D96B16] hover:bg-[#B8570F] text-white"
                    : cta.variant === "secondary"
                      ? "bg-[#0F766E] hover:bg-[#0D5F59] text-white"
                      : "border border-slate-300 dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <span className="truncate max-w-[240px]">{cta.label}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden />
              </button>
            ))}
          </div>
        )}

        {/* Follow-up Quick Replies */}
        {!compact && msg.quickReplies && msg.quickReplies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {msg.quickReplies.map((qr) => (
              <button
                key={`${msg.id}-${qr}`}
                type="button"
                disabled={thinking}
                onClick={() => void handleSendMessage(qr)}
                className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] dark:bg-slate-800/80 border border-[#E4DDD0] dark:border-slate-700 text-[11px] font-medium text-[#162033] dark:text-slate-200 hover:border-[#0F766E] hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors disabled:opacity-50 cursor-pointer"
              >
                {qr}
              </button>
            ))}
          </div>
        )}

        {/* Source Transparency Footer */}
        {msg.sourceNote && (
          <p className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400 pt-1">
            {msg.sourceNote}
          </p>
        )}
      </article>
    );
  };

  return (
    <>
      {/* Bottom-Right Hollywood-Lit Sra. AlegrIA Floating CTA (Hidden in Home Section 1 Hero, Smoothly Revealed from Section 2 Onward) */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-2.5 pointer-events-none">
        <AnimatePresence>
          {showTooltip && !open && !hideLauncherInHomeHero && (
            <motion.div
              key="dock-tooltip"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              role="status"
              className="pointer-events-auto hidden sm:block w-76 rounded-2xl bg-[#FFFDF9] dark:bg-[#131C30] text-[#162033] dark:text-slate-100 border border-[#E4DDD0] dark:border-slate-700/80 shadow-[0_18px_42px_rgba(22,32,51,0.18)] p-3.5 text-xs leading-relaxed"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[#4A5568] dark:text-slate-200">
                  Olá! Eu sou a{" "}
                  <strong className="font-semibold text-[#162033] dark:text-white">
                    Sra. AlegrIA
                  </strong>
                  . Conheço todas as trilhas gratuitas, projetos e o{" "}
                  <strong className="font-semibold text-[#0B6E75] dark:text-[#2DD4BF]">
                    Atendimento Presencial
                  </strong>
                  . Como posso ajudar hoje?
                </p>
                <button
                  type="button"
                  onClick={dismissTooltip}
                  aria-label="Dispensar dica"
                  className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(true);
                  dismissTooltip();
                }}
                className="mt-2 inline-flex items-center gap-1 font-semibold text-[#0B6E75] dark:text-[#2DD4BF] hover:underline cursor-pointer"
              >
                Abrir Estúdio Sra. AlegrIA <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isBemEstarLanding && !open && (
            <div className="pointer-events-auto">
              <FloatingCourseCTA embedded />
            </div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!open && !hideLauncherInHomeHero && (
            <motion.div
              key="sra-alegria-floating-launcher"
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.94 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative pointer-events-auto"
            >
              {/* Soft Warm Prism FPT 5-Petal Halo Beneath Floating CTA */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-full blur-md opacity-55"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(215,23,101,0.34), rgba(254,169,23,0.42), rgba(255,189,12,0.44), rgba(78,173,43,0.34), rgba(0,194,203,0.42))",
                }}
              />
              <motion.button
                type="button"
                data-testid="sra-alegria-floating-cta"
                onClick={() => {
                  setOpen(true);
                  dismissTooltip();
                }}
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.975 }}
                aria-expanded={open}
                aria-controls="alegria-unified-panel"
                aria-label={`Abrir Estúdio Sra. AlegrIA (${pageCtx.pageLabel})`}
                className="relative group flex items-center gap-3 min-h-[56px] sm:min-h-[62px] pl-1.5 pr-4 sm:pr-5 py-1.5 rounded-full bg-[#FFFDF9] dark:bg-[#141D2F] text-[#162033] dark:text-white border border-[#DED5C3] dark:border-slate-700 shadow-[0_18px_42px_-12px_rgba(22,32,51,0.32)] hover:border-[#0B6E75] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E75] focus-visible:ring-offset-2"
              >
                {/* Hollywood-Lit Sra. AlegrIA Portrait inside 5-Petal Solar Ring */}
                <span
                  className="relative p-[2px] rounded-full shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #D71765 0%, #FEA917 28%, #FFBD0C 52%, #4EAD2B 76%, #00C2CB 100%)",
                  }}
                >
                  <span className="block w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-[#162033] ring-2 ring-[#FFFDF9] dark:ring-[#141D2F]">
                    <img
                      src={alegriaAvatar}
                      alt="Sra. AlegrIA — Guia Inteligente do Instituto Felicidade para Todos"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </span>
                </span>
                <span className="flex flex-col items-start text-left leading-tight">
                  <span className="font-editorial text-sm sm:text-[15px] font-semibold tracking-tight text-[#162033] dark:text-white flex items-center gap-1.5 whitespace-nowrap">
                    <span>
                      Sra. Alegr<span className="text-[#0B6E75] dark:text-[#2DD4BF]">IA</span>
                    </span>
                    <MessageSquare className="w-3.5 h-3.5 text-[#D96B16] dark:text-[#FFBD0C]" aria-hidden />
                  </span>
                  <span className="text-[11px] text-[#4A5568] dark:text-slate-300 font-medium max-w-[164px] sm:max-w-[192px] truncate whitespace-nowrap">
                    Guia do Ecossistema · Atendimento
                  </span>
                </span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Backdrop (Mobile + Wide Desktop Studio) */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="alegria-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[60] bg-[#0B1220]/50 backdrop-blur-[3px] transition-colors"
            onClick={() => setOpen(false)}
            aria-hidden
          />
        )}
      </AnimatePresence>

      {/* Clean Wide Instructional Studio Window (840px <-> 640px) */}
      <AnimatePresence>
        {open && (
          <motion.aside
            key="alegria-panel"
            id="alegria-unified-panel"
            data-testid="sra-alegria-wide-studio"
            role="dialog"
            aria-modal="true"
            aria-label="Sra. AlegrIA — Estúdio Instrucional & Atendimento"
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed inset-0 sm:inset-auto sm:bottom-3 sm:right-3 z-[70] flex flex-col h-[100dvh] sm:h-[min(860px,calc(100dvh-24px))] rounded-none sm:rounded-[22px] bg-[#FAF8F4] dark:bg-[#0D1424] text-[#162033] dark:text-slate-100 border-0 sm:border border-[#DFD7C8] dark:border-slate-700/90 shadow-[0_32px_90px_rgba(8,21,30,0.44)] overflow-hidden transition-[width] duration-200 ${
              expandedWidth
                ? "sm:w-[min(840px,calc(100vw-24px))]"
                : "sm:w-[min(640px,calc(100vw-24px))]"
            }`}
          >
            {/* 3px Prismatic FPT 5-Petal Signature Hairline */}
            <div
              className="h-[3px] w-full shrink-0"
              style={{
                background:
                  "linear-gradient(90deg, #D71765 0%, #FEA917 26%, #FFBD0C 50%, #4EAD2B 74%, #00C2CB 100%)",
              }}
              aria-hidden
            />

            {/* Compact Single-Line Executive Header + High-Contrast Fechar */}
            <div className="px-4 sm:px-5 py-2.5 bg-[#FFFDF9] dark:bg-[#111A2E] border-b border-[#E4DDD0] dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="p-[1.5px] rounded-full shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #D71765, #FEA917, #FFBD0C, #4EAD2B, #00C2CB)",
                  }}
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-[#162033] ring-2 ring-[#FFFDF9] dark:ring-[#111A2E]">
                    <img
                      src={alegriaAvatar}
                      alt="Retrato de estúdio da Sra. AlegrIA"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-editorial text-base sm:text-lg font-semibold tracking-tight text-[#162033] dark:text-white leading-none">
                      Sra. Alegr<span className="text-[#0B6E75] dark:text-[#2DD4BF]">IA</span>
                    </h2>
                    <span className="text-xs text-[#64748B] dark:text-slate-400 truncate hidden sm:inline">
                      · {pageCtx.pageLabel}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#4A5568] dark:text-slate-400 font-medium truncate mt-0.5">
                    {pageCtx.skillTitle}
                  </p>
                </div>
              </div>

              {/* Compact Utilities + High-Contrast Always-Visible Close Button */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleExportMarkdown}
                  aria-label="Exportar diário de mentoria"
                  title={exportedFeedback ? "Diário baixado (.md)!" : "Baixar conversa (.md)"}
                  className="min-w-[34px] min-h-[34px] flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {exportedFeedback ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedWidth((w) => !w)}
                  aria-label={expandedWidth ? "Compactar largura da janela" : "Ampliar janela da AlegrIA"}
                  title={expandedWidth ? "Largura padrão (680px)" : "Estúdio amplo (940px)"}
                  className="hidden sm:flex min-w-[34px] min-h-[34px] items-center justify-center rounded-lg text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {expandedWidth ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={handleResetChat}
                  aria-label="Reiniciar conversa"
                  title="Nova conversa"
                  className="min-w-[34px] min-h-[34px] flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  data-testid="alegria-close-btn"
                  onClick={() => setOpen(false)}
                  aria-label="Fechar janela da AlegrIA"
                  title="Fechar AlegrIA (Esc)"
                  className="ml-1 min-h-[36px] px-3 rounded-xl bg-[#0F172A] hover:bg-rose-600 text-white dark:bg-white dark:text-[#0F172A] dark:hover:bg-rose-500 dark:hover:text-white shadow-xs inline-flex items-center gap-1.5 text-xs font-bold tracking-tight transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-1"
                >
                  <X className="w-4 h-4 stroke-[2.6]" aria-hidden />
                  <span>Fechar</span>
                </button>
              </div>
            </div>

            {/* Clean Focused Instructional Studio Body */}
            <div className="flex-1 min-h-0 flex overflow-hidden">
              {/* Active Instructional Stage */}
              <div className="flex-1 min-w-0 flex flex-col overflow-hidden bg-[#FAF8F4] dark:bg-[#0D1424]">
                {/* Single Unified Functional Strip: Studio Modes + Response Style + On-Demand Context */}
                <div className="px-3.5 sm:px-4 py-1.5 bg-[#F4F0E8] dark:bg-[#0A101D] border-b border-[#E4DDD0] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
                  {/* Compact 4-Area Switcher */}
                  <div
                    role="tablist"
                    aria-label="Áreas da Mentora Sra. AlegrIA"
                    className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-white/80 dark:bg-[#131C30] border border-[#E4DDD0] dark:border-slate-700/80"
                  >
                    {(
                      [
                        { id: "mentoria", label: "Chat IA", icon: MessageSquare },
                        { id: "guia", label: "Guias", icon: Library },
                        {
                          id: "salvos",
                          label: bookmarks.length > 0 ? `Salvos (${bookmarks.length})` : "Salvos",
                          icon: Bookmark,
                        },
                        { id: "facilitador", label: "Presencial & Humano", icon: UserCheck },
                      ] as const
                    ).map((tab) => {
                      const Icon = tab.icon;
                      const active = studioTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setStudioTab(tab.id)}
                          className={`min-h-[30px] px-2.5 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? "bg-[#162033] text-white dark:bg-[#2DD4BF] dark:text-[#08151E] shadow-xs"
                              : "text-slate-600 dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

              {/* Inline Response Depth + On-Demand Page Context Drawer Trigger */}
              {studioTab === "mentoria" && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  <div
                    role="group"
                    aria-label="Estilo da resposta"
                    className="inline-flex items-center p-0.5 rounded-lg bg-white/80 dark:bg-[#131C30] border border-[#E4DDD0] dark:border-slate-700/80"
                  >
                    {DEPTH_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={depth === opt.id}
                        title={opt.hint}
                        onClick={() => setDepth(opt.id)}
                        className={`min-h-[28px] px-2 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                          depth === opt.id
                            ? "bg-[#0F766E] text-white"
                            : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setContextBannerCollapsed((c) => !c)}
                    aria-expanded={!contextBannerCollapsed}
                    aria-label={contextBannerCollapsed ? "Mostrar temas desta página" : "Ocultar temas desta página"}
                    title="Temas rápidos da página atual"
                    className={`min-h-[30px] px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                      !contextBannerCollapsed
                        ? "bg-[#0F766E]/10 border-[#0F766E]/40 text-[#0F766E] dark:text-[#2DD4BF]"
                        : "bg-white dark:bg-[#131C30] border-[#E4DDD0] dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0F766E]"
                    }`}
                  >
                    {renderSemanticIcon(pageCtx.pageIcon, "w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]")}
                    <span>Temas</span>
                    {contextBannerCollapsed ? (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden />
                    ) : (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden />
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* On-Demand Collapsible Page-Awareness Drawer (Hidden by default so Reading Area dominates) */}
            {!contextBannerCollapsed && studioTab === "mentoria" && (
              <div className="bg-[#FAF6EE] dark:bg-[#111B30] border-b border-[#E4DDD0] dark:border-slate-800 px-3.5 sm:px-4 py-2.5 space-y-2 shrink-0">
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                  <strong className="text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                    {pageCtx.pageLabel}:
                  </strong>{" "}
                  {pageCtx.pageTagline}
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {pageCtx.pageTags.map((tag) => (
                    <button
                      key={tag.label}
                      type="button"
                      disabled={thinking}
                      onClick={() => {
                        setContextBannerCollapsed(true);
                        void handleSendMessage(tag.prompt);
                      }}
                      className="min-h-[28px] px-2.5 py-0.5 rounded-lg bg-white dark:bg-[#162033] border border-[#DFD7C8] dark:border-slate-700 text-[11px] font-semibold text-[#162033] dark:text-slate-200 hover:border-[#0F766E] hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                    >
                      <span className="text-[#0F766E] dark:text-[#2DD4BF]">#</span>
                      {tag.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Route-Change Context Sync Banner */}
            {routeChangedSinceLastTurn && (
              <div className="px-3.5 sm:px-4 py-1.5 bg-emerald-50/90 dark:bg-emerald-950/40 border-b border-emerald-200/80 dark:border-emerald-900/60 flex items-center justify-between gap-2 text-xs shrink-0">
                <span className="text-emerald-900 dark:text-emerald-200 truncate">
                  Você navegou para <strong>{pageCtx.pageLabel}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleSyncToCurrentPage}
                  className="shrink-0 font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Adaptar contexto
                </button>
              </div>
            )}

            {/* TAB 1: MENTORIA (Maximized Reading Viewport + Streamlined Single-Band Composer) */}
            {studioTab === "mentoria" && (
              <>
                {/* Maximized Scrollable Message Stream */}
                <div
                  ref={scrollRef}
                  data-testid="alegria-reading-viewport"
                  aria-live="polite"
                  className="flex-1 min-h-0 overflow-y-auto px-3.5 sm:px-5 pt-3.5 pb-5 space-y-3.5 scroll-smooth"
                >
                  {messages.map((msg) => {
                    if (msg.role === "user") {
                      return (
                        <div key={msg.id} className="flex justify-end">
                          <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#08151E] dark:bg-[#D96B16] text-white px-4 py-2.5 text-sm leading-relaxed shadow-sm">
                            {msg.body}
                          </div>
                        </div>
                      );
                    }
                    return renderMessageCard(msg);
                  })}

                  {thinking && (
                    <div className="rounded-2xl border border-[#E4DDD0] dark:border-slate-800 bg-white dark:bg-[#131C30] p-4 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                      <Loader2 className="w-4 h-4 animate-spin text-[#0F766E] dark:text-[#2DD4BF] shrink-0" />
                      <span>{THINK_STAGES[thinkStage]}</span>
                    </div>
                  )}
                </div>

                {/* Compact Single-Band Shortcuts + Composer Footer */}
                <div className="px-3.5 sm:px-4 pt-2 pb-2.5 bg-white dark:bg-[#111A2E] border-t border-[#E4DDD0] dark:border-slate-800 space-y-1.5 shrink-0">
                  <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                    {SLASH_SHORTCUTS.map((s) => (
                      <button
                        key={s.cmd}
                        type="button"
                        disabled={thinking}
                        onClick={() => void handleSendMessage(s.prompt(pageCtx.pageLabel))}
                        className="shrink-0 px-2.5 py-1 rounded-md bg-[#FAF7F2] dark:bg-[#0D1424] border border-[#E4DDD0] dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:border-[#0F766E] hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={pageCtx.placeholder}
                      disabled={thinking}
                      aria-label="Digite sua pergunta para a AlegrIA"
                      className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#0D1424] border border-[#DCD4C6] dark:border-slate-700 text-sm text-[#162033] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40"
                    />
                    <button
                      type="submit"
                      disabled={thinking || !input.trim()}
                      aria-label="Enviar mensagem"
                      className="min-w-[42px] min-h-[42px] rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] hover:opacity-90 disabled:opacity-40 flex items-center justify-center transition-opacity cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>

                  <p className="text-[10px] text-center text-slate-500 dark:text-slate-400">
                    Conteúdo educacional verificado — não substitui atendimento clínico · Apoio 24h:{" "}
                    <strong className="text-[#0F766E] dark:text-[#2DD4BF]">CVV 188</strong>
                  </p>
                </div>
              </>
            )}

            {/* TAB 2: GUIAS RÁPIDOS (Curated Built-in Q&A Knowledge Bank — Instant & Resilient) */}
            {studioTab === "guia" && (
              <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-[#162033] dark:text-white">
                        Guias Rápidos · Respostas Imediatas
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Perguntas frequentes estruturadas com tabelas, ícones e fontes verificadas — disponíveis mesmo offline.
                      </p>
                    </div>
                    <div className="inline-flex p-0.5 rounded-lg bg-[#EFEAE0] dark:bg-slate-800 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setGuideScope("pagina")}
                        className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                          guideScope === "pagina"
                            ? "bg-white dark:bg-[#131C30] text-[#162033] dark:text-white shadow-xs"
                            : "text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        Desta Página
                      </button>
                      <button
                        type="button"
                        onClick={() => setGuideScope("integral")}
                        className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                          guideScope === "integral"
                            ? "bg-white dark:bg-[#131C30] text-[#162033] dark:text-white shadow-xs"
                            : "text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        Todos os temas ({CURATED_KNOWLEDGE_BANK.length})
                      </button>
                    </div>
                  </div>

                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden
                    />
                    <input
                      type="text"
                      value={guideSearch}
                      onChange={(e) => setGuideSearch(e.target.value)}
                      placeholder="Filtrar por tema, autor (Kral, Seligman, PEC 19, NR-1, Suspiro)..."
                      className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-white dark:bg-[#131C30] border border-[#E4DDD0] dark:border-slate-700 text-xs outline-none focus:ring-2 focus:ring-[#0F766E]/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {visibleGuideEntries.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => handleSelectCuratedEntry(entry)}
                      className="w-full text-left rounded-2xl p-3.5 bg-white dark:bg-[#131C30] border border-[#E4DDD0] dark:border-slate-800 hover:border-[#0F766E] dark:hover:border-[#2DD4BF] transition-colors group cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#FAF7F2] dark:bg-[#0D1424] border border-[#E4DDD0] dark:border-slate-700 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
                          {renderSemanticIcon(entry.icon, "w-4 h-4")}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0F766E] dark:text-[#2DD4BF]">
                              {entry.category} · {entry.evidenceLevel}
                            </span>
                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F766E] shrink-0" />
                          </div>
                          <p className="text-sm font-semibold text-[#162033] dark:text-white leading-snug mt-0.5">
                            {entry.question}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                            {entry.tags.map((t) => `#${t}`).join("  ")}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                  {visibleGuideEntries.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center space-y-2">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Nenhuma pergunta curada corresponde exatamente a "{guideSearch}".
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const q = guideSearch;
                          setGuideSearch("");
                          void handleSendMessage(q);
                        }}
                        className="min-h-[36px] px-4 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold cursor-pointer"
                      >
                        Continuar esta conversa com a AlegrIA
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: SALVOS (Bookmarked Scientific Insights) */}
            {studioTab === "salvos" && (
              <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#162033] dark:text-white">
                      Meus Insights Salvos ({bookmarks.length})
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Toque no ícone de marcador em qualquer resposta da AlegrIA para montar seu caderno pessoal.
                    </p>
                  </div>
                  {bookmarks.length > 0 && (
                    <button
                      type="button"
                      onClick={handleExportMarkdown}
                      className="min-h-[34px] px-3 rounded-lg border border-[#E4DDD0] dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Exportar .md
                    </button>
                  )}
                </div>

                {bookmarks.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#D8D0C2] dark:border-slate-700 p-8 text-center space-y-2">
                    <Bookmark className="w-7 h-7 text-slate-400 mx-auto" />
                    <p className="text-sm font-semibold text-[#162033] dark:text-white">
                      Nenhum insight salvo ainda
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                      Salve tabelas comparativas, citações PAA ou micro-práticas de 60s durante sua conversa para revisar depois.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {bookmarks.map((saved) => (
                      <div key={saved.id} className="relative">
                        {renderMessageCard(saved, true)}
                        <button
                          type="button"
                          onClick={() => handleToggleBookmark(saved)}
                          className="mt-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                        >
                          Remover dos salvos
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: ATENDIMENTO PRESENCIAL & HUMANO (Architectural Instructional Layout) */}
            {studioTab === "facilitador" && (
              <div
                data-testid="alegria-presencial-panel"
                className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-5"
              >
                {/* Hollywood-Lit Institutional Banner */}
                <div className="relative rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-slate-800 bg-[#162033]">
                  <img
                    src={presencialBannerImg}
                    alt="Atendimento Presencial e Especialistas do Instituto Felicidade para Todos"
                    referrerPolicy="no-referrer"
                    className="w-full h-36 sm:h-40 object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#0F1826]/90 via-[#0F1826]/70 to-[#0F1826]/35"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-end text-white">
                    <p className="text-[11px] font-semibold text-[#FFBD0C]">
                      Instituto Felicidade para Todos · Atendimento Presencial & Especialistas
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold leading-tight mt-0.5">
                      Do digital ao encontro humano real
                    </h3>
                    <p className="text-xs text-white/85 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#00C2CB]" aria-hidden />
                        Impact HUB Brasília (Asa Norte)
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-[#FFBD0C]" aria-hidden />
                        Visitas Técnicas & In-Company no Brasil
                      </span>
                    </p>
                  </div>
                </div>

                {/* 3-Step Instructional Flow with Clean Hairline Dividers (Zero Nested Cards) */}
                <div className="space-y-4">
                  {/* Step 01: Choose Modality */}
                  <div className="space-y-2 pb-4 border-b border-[#E6DFD0] dark:border-slate-800">
                    <p className="text-xs font-semibold text-[#162033] dark:text-white flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[#0B6E75] dark:text-[#2DD4BF] tabular-nums">
                        01.
                      </span>
                      <span>Escolha o formato do atendimento</span>
                    </p>
                    <div className="grid sm:grid-cols-3 gap-2">
                      {ATTENDANCE_MODALITIES.map((mod) => {
                        const active = attendanceModality === mod.label;
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => setAttendanceModality(mod.label)}
                            className={`text-left rounded-xl p-3 border transition-colors cursor-pointer ${
                              active
                                ? "bg-white dark:bg-[#162238] border-[#0B6E75] dark:border-[#2DD4BF] shadow-xs"
                                : "bg-[#FFFDF9] dark:bg-[#11192B] border-[#E4DDD0] dark:border-slate-800 hover:border-[#CFC7B7]"
                            }`}
                          >
                            <span className="block text-xs font-semibold text-[#162033] dark:text-white">
                              {mod.label}
                            </span>
                            <span className="block text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">
                              {mod.detail}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 02: Select Focus Topic */}
                  <div className="space-y-2 pb-4 border-b border-[#E6DFD0] dark:border-slate-800">
                    <p className="text-xs font-semibold text-[#162033] dark:text-white flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[#0B6E75] dark:text-[#2DD4BF] tabular-nums">
                        02.
                      </span>
                      <span>Selecione o projeto ou tema prioritário</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {FACILITATOR_TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setFacilitatorTopic(topic)}
                          className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            facilitatorTopic === topic
                              ? "bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] border-transparent"
                              : "bg-white dark:bg-[#131C30] border-[#DFD7C8] dark:border-slate-700 text-[#4A5568] dark:text-slate-300 hover:border-[#0B6E75]"
                          }`}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                    {lastUserQuestion && (
                      <p className="text-[11px] text-[#64748B] dark:text-slate-400 pt-1">
                        Contexto da conversa anexado automaticamente:{" "}
                        <span className="text-[#162033] dark:text-slate-200 font-medium">
                          “{lastUserQuestion.slice(0, 120)}”
                        </span>
                      </p>
                    )}
                  </div>

                  {/* Step 03: Instant Human Channels + LGPD Schedule Form */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-[#162033] dark:text-white flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[#0B6E75] dark:text-[#2DD4BF] tabular-nums">
                        03.
                      </span>
                      <span>Inicie o atendimento agora ou solicite agendamento</span>
                    </p>

                    <div className="grid sm:grid-cols-2 gap-2.5">
                      <a
                        href={facilitatorWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors"
                      >
                        <Phone className="w-4 h-4 shrink-0" aria-hidden />
                        <span>WhatsApp · Atendimento Imediato</span>
                      </a>
                      <a
                        href={facilitatorMailtoHref}
                        className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#162033] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] hover:bg-[#23324D] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden />
                        <span>Enviar E-mail com Contexto</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden />
                      </a>
                    </div>

                    <p className="text-[11px] font-mono text-center text-[#64748B] dark:text-slate-400">
                      {facilitator.whatsappDisplay} · {facilitator.email} · {facilitator.availability}
                    </p>
                  </div>
                </div>

                {/* Structured LGPD In-Person Scheduling Request */}
                <div className="pt-4 border-t border-[#E6DFD0] dark:border-slate-800 space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold text-[#162033] dark:text-white">
                      Prefere que nossa equipe ligue ou agende o encontro presencial?
                    </h4>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      Envie seus dados abaixo — já encaminhamos a modalidade ({attendanceModality}) e o tema ({facilitatorTopic}).
                    </p>
                  </div>

                  {leadSubmitted ? (
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-3.5 py-3 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        Agendamento solicitado! Nossa equipe recebeu seu contexto ({attendanceModality} · {facilitatorTopic}).
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleInlineLeadSubmit} className="space-y-2.5">
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { id: "individual", label: "Pessoal / Cidadão" },
                            { id: "school", label: "Escola / Cidade" },
                            { id: "company", label: "Empresa / VitalOS" },
                          ] as const
                        ).map((seg) => (
                          <button
                            key={seg.id}
                            type="button"
                            onClick={() => setLeadSegment(seg.id)}
                            className={`min-h-[34px] px-2 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                              leadSegment === seg.id
                                ? "bg-[#0B6E75] text-white border-[#0B6E75]"
                                : "bg-white dark:bg-[#131C30] text-slate-600 dark:text-slate-300 border-[#E4DDD0] dark:border-slate-700"
                            }`}
                          >
                            {seg.label}
                          </button>
                        ))}
                      </div>
                      <div className="grid sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder="Seu nome completo"
                          aria-label="Seu nome completo"
                          className="w-full min-h-[42px] rounded-xl border border-[#DCD4C6] dark:border-slate-700 bg-white dark:bg-[#0D1424] px-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75]/40"
                        />
                        <input
                          type="email"
                          required
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          placeholder="Seu melhor e-mail"
                          aria-label="Seu melhor e-mail"
                          className="w-full min-h-[42px] rounded-xl border border-[#DCD4C6] dark:border-slate-700 bg-white dark:bg-[#0D1424] px-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B6E75]/40"
                        />
                      </div>
                      <label className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={leadConsent}
                          onChange={(e) => setLeadConsent(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300"
                        />
                        <span>Autorizo o contato da equipe do Instituto Felicidade para Todos conforme a LGPD.</span>
                      </label>
                      {leadError && (
                        <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                          {leadError}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={leadSubmitting}
                        className="w-full min-h-[44px] rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        {leadSubmitting ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <CalendarCheck className="w-4 h-4" aria-hidden />
                            <span>Solicitar Atendimento ({attendanceModality})</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
