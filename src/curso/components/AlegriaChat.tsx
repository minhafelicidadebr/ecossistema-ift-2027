import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  Compass,
  Copy,
  ExternalLink,
  HelpCircle,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  PlayCircle,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Table2,
  UserCheck,
  Volume2,
  VolumeX,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  useAlegriaChat,
  type AxisModuleChatMeta,
} from "@/curso/hooks/useAlegriaChat";
import avatarAlegria from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";
import PermaChatAssessment from "@/curso/components/PermaChatAssessment";
import type { CognitiveDepth } from "@/lib/alegria-page-context";
import {
  buildFacilitatorMailtoHref,
  buildFacilitatorWhatsAppHref,
  getActiveFacilitatorConfig,
} from "@/lib/alegria-facilitator-config";

interface AlegriaChatProps {
  onPermaComplete?: () => void;
  axisId?: string;
  moduleId?: string;
  moduleMeta?: AxisModuleChatMeta;
  compact?: boolean;
  fullHeight?: boolean;
  accentColor?: string;
}

type CopilotTab = "mentoria" | "facilitador";

const DEPTH_OPTIONS: { id: CognitiveDepth; label: string; hint: string }[] = [
  { id: "direto", label: "Objetivo", hint: "Explicação clara e concisa" },
  { id: "academico", label: "Aprofundado", hint: "Estudos, metodologia e nuances" },
  { id: "pratico", label: "Prático", hint: "Aplicação direta no cotidiano" },
];

const QUICK_ACTIONS: {
  id: string;
  label: string;
  prompt?: string;
  isPerma?: boolean;
}[] = [
  {
    id: "tabela",
    label: "Resumir em tabela",
    prompt:
      "/tabela Crie uma tabela comparativa clara com os conceitos centrais deste módulo, evidências e aplicação prática.",
  },
  {
    id: "pratica",
    label: "Prática de 1 min",
    prompt: "/pratica Sugira uma micro-prática de 60 segundos baseada neste módulo.",
  },
  {
    id: "quiz",
    label: "Testar entendimento",
    prompt: "/quiz Faça 1 pergunta rápida de revisão sobre este módulo.",
  },
  {
    id: "ted",
    label: "Vídeos recomendados",
    prompt: "/ted Quais palestras e TED Talks recomendados se conectam a este eixo?",
  },
  { id: "perma", label: "Avaliar PERMA+V", isPerma: true },
];

const AlegriaChat = ({
  onPermaComplete,
  axisId = "1",
  moduleMeta,
  compact = false,
  fullHeight = false,
  accentColor = "#0F766E",
}: AlegriaChatProps) => {
  const [depth, setDepth] = useState<CognitiveDepth>("direto");
  const [activeTab, setActiveTab] = useState<CopilotTab>("mentoria");
  const [input, setInput] = useState("");
  const [showPermaInline, setShowPermaInline] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [facilitatorNote, setFacilitatorNote] = useState("");
  const [facilitatorSubmitted, setFacilitatorSubmitted] = useState(false);

  const { messages, sendMessage, isLoading, setMessages, resolvedPath } =
    useAlegriaChat(axisId, moduleMeta, depth);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const facilitator = getActiveFacilitatorConfig();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, showPermaInline]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Listen for global commands (/perma) and Ask-in-Context triggers from Module Dossier cards
  useEffect(() => {
    const onCommand = (e: Event) => {
      const cmd = (e as CustomEvent<string>).detail;
      if (typeof cmd === "string" && cmd.trim()) {
        setActiveTab("mentoria");
        if (cmd.trim().toLowerCase() === "/perma") {
          setShowPermaInline(true);
        } else {
          void sendMessage(cmd.trim());
        }
      }
    };

    const onAskContext = (e: Event) => {
      const detail = (e as CustomEvent<{ prompt?: string; openFacilitator?: boolean }>).detail;
      if (detail?.openFacilitator) {
        setActiveTab("facilitador");
        return;
      }
      if (detail?.prompt) {
        setActiveTab("mentoria");
        void sendMessage(detail.prompt);
      }
    };

    const onFocusInput = () => {
      setActiveTab("mentoria");
      window.setTimeout(() => inputRef.current?.focus(), 120);
    };

    window.addEventListener("alegria:command", onCommand);
    window.addEventListener("alegria:ask-context", onAskContext);
    window.addEventListener("alegria:focus-input", onFocusInput);
    return () => {
      window.removeEventListener("alegria:command", onCommand);
      window.removeEventListener("alegria:ask-context", onAskContext);
      window.removeEventListener("alegria:focus-input", onFocusInput);
    };
  }, [sendMessage]);

  const handleSend = (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || isLoading) return;
    if (!text) setInput("");

    if (msg.toLowerCase() === "/perma") {
      setActiveTab("mentoria");
      setShowPermaInline(true);
      return;
    }
    setActiveTab("mentoria");
    void sendMessage(msg);
  };

  const handlePermaComplete = (
    scores: { dimension: string; name: string; score: number }[],
  ) => {
    if (!scores.length) return;
    const sorted = [...scores].sort((a, b) => b.score - a.score);
    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];
    const avg = Math.round(scores.reduce((acc, item) => acc + item.score, 0) / scores.length);

    const summary =
      `**Diagnóstico PERMA+V concluído — Índice de Florescimento: ${avg}%**\n\n` +
      `| Dimensão | Resultado |\n| :--- | :--- |\n` +
      scores.map((item) => `| **${item.dimension} · ${item.name}** | ${item.score}% |`).join("\n") +
      `\n\n- **Ponto forte atual:** ${highest.name} (${highest.score}%)\n` +
      `- **Maior alavanca de evolução:** ${lowest.name} (${lowest.score}%)\n\n` +
      `Quer que eu monte uma micro-prática de 60 segundos focada em **${lowest.name}** conectada ao módulo atual?`;

    setMessages((prev) => [...prev, { role: "assistant", content: summary }]);
    onPermaComplete?.();
  };

  const handleCopyMessage = async (content: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const handleToggleSpeech = (content: string, idx: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speakingIdx === idx) {
      window.speechSynthesis.cancel();
      setSpeakingIdx(null);
      return;
    }
    window.speechSynthesis.cancel();
    const clean = content
      .replace(/[#*_`>|]/g, " ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 1200);
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "pt-BR";
    utter.rate = 1.03;
    utter.onend = () => setSpeakingIdx(null);
    utter.onerror = () => setSpeakingIdx(null);
    setSpeakingIdx(idx);
    window.speechSynthesis.speak(utter);
  };

  const lastUserQuestion =
    [...messages].reverse().find((m) => m.role === "user")?.content ||
    facilitatorNote ||
    `Dúvida sobre ${moduleMeta?.title || `Eixo 0${axisId}`}`;

  const pageLabelForHandoff = `Eixo 0${axisId} · ${moduleMeta?.title || "Ambiente de Aprendizagem"}`;

  const whatsAppHref = buildFacilitatorWhatsAppHref(facilitator, {
    pageLabel: pageLabelForHandoff,
    topic: resolvedPath,
    lastQuestion: facilitatorNote.trim() || lastUserQuestion,
  });

  const mailtoHref = buildFacilitatorMailtoHref(facilitator, {
    pageLabel: pageLabelForHandoff,
    topic: resolvedPath,
    lastQuestion: facilitatorNote.trim() || lastUserQuestion,
  });

  return (
    <div
      className={`rounded-2xl bg-card border border-border overflow-hidden flex flex-col ${
        fullHeight ? "flex-1 min-h-0" : ""
      }`}
    >
      {/* Subtle 2px Axis Chromatic Top Line */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full shrink-0"
        style={{ backgroundColor: accentColor }}
      />

      {/* Compact Single-Band Co-Pilot Toolbar: Identity + Mode Tabs + Response Style */}
      <div className="px-3.5 sm:px-4 py-2 border-b border-border bg-card flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={avatarAlegria}
            alt="AlegrIA — Mentora científica da Formação em Ciência da Felicidade"
            className="w-8 h-8 rounded-lg object-cover object-top border border-border shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0 flex items-center gap-2">
            <h3 className="font-editorial font-bold text-sm text-foreground leading-none">
              AlegrIA
            </h3>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1 whitespace-nowrap">
              <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
              Eixo 0{axisId}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* 2-Tab Switcher: Conversar vs Facilitador */}
          <div
            role="tablist"
            aria-label="Modo da AlegrIA"
            className="inline-flex items-center p-0.5 rounded-lg bg-muted border border-border/80 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "mentoria"}
              onClick={() => setActiveTab("mentoria")}
              className={`min-h-[28px] px-2.5 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === "mentoria"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <MessageSquare className="h-3 w-3" aria-hidden="true" />
              Chat
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "facilitador"}
              onClick={() => setActiveTab("facilitador")}
              className={`min-h-[28px] px-2.5 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === "facilitador"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <UserCheck className="h-3 w-3" aria-hidden="true" />
              Facilitador
            </button>
          </div>

          {/* Inline Depth Selector (only in Chat tab) */}
          {activeTab === "mentoria" && (
            <div
              role="group"
              aria-label="Estilo das respostas da AlegrIA"
              className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-muted/80 border border-border/70"
            >
              {DEPTH_OPTIONS.map((opt) => {
                const active = depth === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    title={opt.hint}
                    onClick={() => setDepth(opt.id)}
                    className={`min-h-[28px] px-2 rounded-md text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? "bg-slate-900 text-white dark:bg-primary dark:text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {activeTab === "mentoria" ? (
        <>
          {/* Messages Scroll Area */}
          <div
            ref={scrollRef}
            className={`${
              fullHeight
                ? "flex-1 min-h-0"
                : compact
                  ? "h-[410px]"
                  : "h-[460px]"
            } overflow-y-auto p-4 sm:p-5 space-y-4 bg-background/40`}
          >
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16 }}
              >
                {msg.role === "assistant" && (
                  <img
                    src={avatarAlegria}
                    alt=""
                    aria-hidden="true"
                    className="w-8 h-8 rounded-lg object-cover object-top mr-2.5 shrink-0 mt-0.5 border border-border"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div
                  className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-slate-900 text-white dark:bg-primary dark:text-primary-foreground rounded-br-sm"
                      : "bg-card text-foreground border border-border rounded-bl-sm"
                  }`}
                >
                  {msg.apiErrorNotice && (
                    <div className="mb-2.5 rounded-lg border border-amber-300/80 dark:border-amber-700/60 bg-amber-50/90 dark:bg-amber-950/35 p-2.5 text-xs text-amber-950 dark:text-amber-200 space-y-1.5">
                      <div className="flex items-start gap-1.5">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{msg.apiErrorNotice}</span>
                      </div>
                      {msg.retryPrompt && (
                        <button
                          type="button"
                          onClick={() => handleSend(msg.retryPrompt)}
                          className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 cursor-pointer"
                        >
                          <RefreshCw className="h-3 w-3" aria-hidden="true" />
                          Tentar novamente agora
                        </button>
                      )}
                    </div>
                  )}

                  {msg.role === "assistant" ? (
                    <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none text-[14.5px] leading-[1.68] [&_p]:mb-2 [&_p:last-child]:mb-0 [&_ul]:my-1.5 [&_li]:my-0.5 [&_strong]:text-foreground [&_table]:w-full [&_table]:my-3 [&_table]:border-collapse [&_table]:text-xs [&_th]:text-left [&_th]:font-semibold [&_th]:bg-muted/70 [&_th]:px-3 [&_th]:py-2 [&_th]:border [&_th]:border-border [&_td]:px-3 [&_td]:py-2 [&_td]:border [&_td]:border-border [&_td]:tabular-nums">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p>{msg.content}</p>
                  )}

                  {/* Per-message discrete micro-toolbar for assistant responses */}
                  {msg.role === "assistant" && i > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-border/60 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                      <span>
                        {msg.isCuratedFallback
                          ? "Acervo Científico da Formação"
                          : `Base Verificada · Eixo 0${axisId}`}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleSpeech(msg.content, i)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
                          title={speakingIdx === i ? "Parar leitura" : "Ouvir resposta em voz alta"}
                        >
                          {speakingIdx === i ? (
                            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{speakingIdx === i ? "Parar" : "Ouvir"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleCopyMessage(msg.content, i)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
                          title="Copiar resposta"
                        >
                          {copiedIdx === i ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{copiedIdx === i ? "Copiado" : "Copiar"}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Inline PERMA+V assessment */}
            {showPermaInline && (
              <motion.div
                className="flex justify-start"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="w-full">
                  <PermaChatAssessment
                    onComplete={(scores) => {
                      setShowPermaInline(false);
                      handlePermaComplete(scores);
                    }}
                  />
                </div>
              </motion.div>
            )}

            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex items-center gap-2.5 text-muted-foreground text-xs">
                <img
                  src={avatarAlegria}
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-8 rounded-lg object-cover object-top border border-border"
                  referrerPolicy="no-referrer"
                />
                <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-card border border-border">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" aria-hidden="true" />
                  <span>Consultando as referências do Eixo 0{axisId}...</span>
                </div>
              </div>
            )}
          </div>

          {/* Human-Friendly Quick Actions Rail (Zero /slash jargon) */}
          <div className="px-4 py-2.5 border-t border-border bg-muted/30 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => {
                  if (action.isPerma) {
                    handleSend("/perma");
                  } else if (action.prompt) {
                    handleSend(action.prompt);
                  }
                }}
                className="shrink-0 min-h-[32px] px-3 rounded-lg border border-border bg-card hover:bg-muted text-xs font-medium text-foreground/90 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
              >
                {action.id === "tabela" && (
                  <Table2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                )}
                {action.id === "pratica" && (
                  <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                )}
                {action.id === "quiz" && (
                  <HelpCircle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                )}
                {action.id === "ted" && (
                  <PlayCircle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                )}
                {action.id === "perma" && (
                  <Compass className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                )}
                {action.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3.5 sm:p-4 border-t border-border bg-card shrink-0">
            <div className="flex gap-2 items-center">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={`Pergunte sobre ${moduleMeta?.title?.split(":")[0] || `o Eixo 0${axisId}`}...`}
                disabled={isLoading}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-muted/60 border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                aria-label="Enviar mensagem para a AlegrIA"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-900 text-white dark:bg-primary dark:text-primary-foreground flex items-center justify-center disabled:opacity-40 transition-opacity cursor-pointer shrink-0"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground flex items-center justify-between gap-2">
              <span>Conteúdo educacional verificado · não substitui atendimento clínico.</span>
              <button
                type="button"
                onClick={() => setActiveTab("facilitador")}
                className="font-semibold text-primary hover:underline whitespace-nowrap cursor-pointer"
              >
                Falar com pessoa humana
              </button>
            </p>
          </div>
        </>
      ) : (
        /* Dedicated Human Pedagogical Facilitator Escalation View */
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-background/40">
          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Atendimento Pedagógico Humano
                </p>
                <h4 className="font-editorial text-xl font-semibold text-foreground mt-0.5">
                  {facilitator.name}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {facilitator.role} · {facilitator.availability}
                </p>
              </div>
              <span className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <div className="rounded-xl bg-muted/60 border border-border/70 p-3.5 text-xs space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                Contexto enviado automaticamente
              </p>
              <p className="font-semibold text-foreground">{pageLabelForHandoff}</p>
              <p className="text-muted-foreground line-clamp-2">
                Última dúvida: {lastUserQuestion}
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={`fac-note-${axisId}`}
                className="text-xs font-semibold text-foreground block"
              >
                Deseja detalhar sua dúvida para o facilitador?
              </label>
              <textarea
                id={`fac-note-${axisId}`}
                rows={3}
                value={facilitatorNote}
                onChange={(e) => {
                  setFacilitatorNote(e.target.value);
                  setFacilitatorSubmitted(false);
                }}
                placeholder="Ex.: Gostaria de aplicar este módulo em sala de aula ou na minha equipe..."
                className="w-full rounded-xl bg-muted/50 border border-border p-3 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setFacilitatorSubmitted(true)}
                className="min-h-[44px] px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Conversar no WhatsApp
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
              <a
                href={mailtoHref}
                onClick={() => setFacilitatorSubmitted(true)}
                className="min-h-[44px] px-4 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                Enviar por E-mail
              </a>
            </div>

            {facilitatorSubmitted && (
              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                Canal aberto com o contexto deste módulo preenchido automaticamente.
              </p>
            )}

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              O gestor institucional pode personalizar o facilitador pedagógico responsável pela turma a qualquer momento.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlegriaChat;
