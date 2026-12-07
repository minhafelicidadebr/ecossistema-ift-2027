import { useState, useEffect, useRef, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  Send,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  ShieldAlert,
  Sparkles,
  Loader2,
  ChevronRight,
} from "lucide-react";
import alegriaAvatar from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";
import {
  ConciergeMessage,
  ConciergeMode,
  ConciergeCta,
  createWelcomeMessage,
  generateConciergeReply,
} from "@/lib/alegria-concierge-engine";
import { supabase } from "@/integrations/supabase/client";

interface AlegriaHomeConciergeProps {
  externalOpenRequest?: number;
  initialMode?: ConciergeMode;
}

const MODE_OPTIONS: { id: ConciergeMode; label: string }[] = [
  { id: "trilha", label: "Descobrir Trilha" },
  { id: "comparar", label: "Comparar Apps" },
  { id: "escolas", label: "Para Escolas" },
];

export default function AlegriaHomeConcierge({
  externalOpenRequest = 0,
  initialMode = "trilha",
}: AlegriaHomeConciergeProps) {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ConciergeMode>(initialMode);
  const [messages, setMessages] = useState<ConciergeMessage[]>(() => [
    createWelcomeMessage(initialMode),
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Inline lead form state inside the chat window
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSegment, setLeadSegment] = useState<"individual" | "school" | "company">("individual");
  const [leadConsent, setLeadConsent] = useState(false);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Allow page CTAs to open the concierge cleanly
  useEffect(() => {
    if (externalOpenRequest > 0) {
      setOpen(true);
      setShowTooltip(false);
    }
  }, [externalOpenRequest]);

  // Delayed non-intrusive tooltip (>= 10s dwell, dismissible in sessionStorage)
  useEffect(() => {
    if (open) {
      setShowTooltip(false);
      return;
    }
    try {
      if (sessionStorage.getItem("alegria_tooltip_dismissed") === "1") return;
    } catch {
      // ignore storage errors in restricted iframes
    }
    const timer = window.setTimeout(() => {
      setShowTooltip(true);
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Close on Escape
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
    if (!open) return;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, thinking, open]);

  const dismissTooltip = () => {
    setShowTooltip(false);
    try {
      sessionStorage.setItem("alegria_tooltip_dismissed", "1");
    } catch {
      // ignore
    }
  };

  const handleModeSwitch = (nextMode: ConciergeMode) => {
    setMode(nextMode);
    setMessages([createWelcomeMessage(nextMode)]);
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    const userMsg: ConciergeMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      body: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    // Deterministic instructional engine (fast, structured tables + CTAs + guardrail)
    const structuredReply = generateConciergeReply(trimmed);

    // If user is authenticated and not triggering crisis/lead flow, optionally enrich prose via live Edge Function
    if (!structuredReply.isCrisisGuardrail && !structuredReply.showInlineLead) {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.access_token) {
          const res = await fetch(
            `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/aledria-chat`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`,
              },
              body: JSON.stringify({
                messages: [{ role: "user", content: trimmed }],
              }),
            },
          );
          if (res.ok) {
            const data = (await res.json()) as { reply?: string; message?: string };
            const liveText = data.reply || data.message;
            if (liveText && liveText.length > 20) {
              setMessages((prev) => [
                ...prev,
                {
                  ...structuredReply,
                  body: liveText,
                },
              ]);
              setThinking(false);
              return;
            }
          }
        }
      } catch {
        // Gracefully fall back to the structured instructional response
      }
    }

    window.setTimeout(() => {
      setMessages((prev) => [...prev, structuredReply]);
      setThinking(false);
    }, 260);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleCtaAction = (cta: ConciergeCta) => {
    if (cta.actionType === "lead") {
      setOpen(false);
      const target = document.getElementById("captacao-leads");
      target?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (cta.actionType === "scroll" && cta.to.startsWith("#")) {
      setOpen(false);
      const target = document.getElementById(cta.to.slice(1));
      target?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setOpen(false);
    navigate(cta.to);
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
      setLeadError("Confirme o consentimento LGPD para receber o material.");
      return;
    }

    setLeadSubmitting(true);
    try {
      const { error } = await supabase.from("leads").insert({
        name: trimmedName,
        email: trimmedEmail,
        organization: null,
        segment: leadSegment,
        city: null,
      });
      if (error) throw error;
      setLeadSubmitted(true);
      setMessages((prev) => [
        ...prev,
        {
          id: `lead-ok-${Date.now()}`,
          role: "assistant",
          empathyLead: `Pronto, ${trimmedName.split(" ")[0]}! Seu acesso ao Guia PERMA+V + 7 Eixos foi registrado.`,
          body: "Enquanto o material chega, você já pode iniciar sua conta gratuita unificada e explorar o Curso Ciência da Felicidade agora mesmo.",
          ctas: [
            {
              label: "Entrar na conta gratuita agora",
              to: "/auth?redirect=/inicio",
              variant: "primary",
              actionType: "route",
            },
            {
              label: "Explorar Eixo 1",
              to: "/ciencia-da-felicidade/eixo-1",
              variant: "outline",
              actionType: "route",
            },
          ],
        },
      ]);
    } catch {
      setLeadError("Não foi possível registrar agora. Tente pelo formulário no rodapé.");
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <>
      {/* Fixed Top-Right AlegrIA CTA Trigger */}
      <div className="fixed top-3 right-3 sm:top-3.5 sm:right-5 z-50 flex flex-col items-end">
        <button
          type="button"
          onClick={() => {
            setOpen((prev) => !prev);
            dismissTooltip();
          }}
          aria-expanded={open}
          aria-controls="alegria-concierge-panel"
          aria-label={open ? "Fechar guia AlegrIA" : "Abrir guia instrucional AlegrIA"}
          className="group flex items-center gap-2.5 min-h-[44px] pl-1.5 pr-3.5 sm:pr-4 py-1 rounded-full bg-[#0F172A]/95 dark:bg-[#F8FAFC]/95 text-[#F8FAFC] dark:text-[#0B101B] border border-white/15 dark:border-slate-900/15 shadow-[0_10px_28px_rgba(11,16,27,0.28)] hover:shadow-[0_14px_34px_rgba(217,107,22,0.32)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B16] focus-visible:ring-offset-2"
        >
          <span className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 border border-amber-400/60 bg-slate-800">
            <img
              src={alegriaAvatar}
              alt="AlegrIA — Guia Instrucional"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </span>
          <span className="flex flex-col items-start text-left leading-tight">
            <span className="font-ui text-xs font-bold tracking-tight flex items-center gap-1">
              AlegrIA
              <Sparkles className="w-3 h-3 text-[#F59E0B] dark:text-[#D96B16]" aria-hidden />
            </span>
            <span className="hidden sm:inline text-[11px] opacity-75 font-medium">
              {open ? "Fechar guia" : "Guia dos 2 Apps"}
            </span>
          </span>
        </button>

        {/* Non-intrusive delayed tooltip */}
        {showTooltip && !open && (
          <div
            role="status"
            className="mt-2.5 w-64 rounded-2xl bg-white dark:bg-[#111827] text-slate-900 dark:text-slate-100 border border-slate-200/90 dark:border-slate-700/80 shadow-xl p-3.5 text-xs leading-relaxed animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-ui text-slate-700 dark:text-slate-200">
                Dúvida sobre qual aplicativo começar? Monte sua trilha personalizada em{" "}
                <span className="font-mono font-semibold tabular-nums text-[#D96B16] dark:text-[#F59E0B]">
                  30s
                </span>
                .
              </p>
              <button
                type="button"
                onClick={dismissTooltip}
                aria-label="Dispensar dica"
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md"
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
              className="mt-2.5 inline-flex items-center gap-1 font-semibold text-[#D96B16] dark:text-[#F59E0B] hover:underline"
            >
              Conversar com a AlegrIA <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Backdrop on mobile */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-[2px] sm:bg-transparent sm:backdrop-blur-0 sm:pointer-events-none"
          onClick={() => setOpen(false)}
          aria-hidden
        />
      )}

      {/* Drawer (Desktop Top-Right) / Bottom Sheet (Mobile App-Store Style) */}
      {open && (
        <aside
          id="alegria-concierge-panel"
          role="dialog"
          aria-label="AlegrIA — Guia Instrucional Unificado"
          className="fixed inset-x-0 bottom-0 sm:inset-auto sm:top-[68px] sm:right-5 z-50 flex flex-col h-[88dvh] sm:h-[min(680px,calc(100vh-88px))] sm:w-[430px] rounded-t-3xl sm:rounded-2xl bg-[#FAF9F6] dark:bg-[#0E1525] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-[0_24px_70px_rgba(11,16,27,0.42)] overflow-hidden"
        >
          {/* Mobile drag handle affordance */}
          <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-white dark:bg-[#111A2E]">
            <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-600" aria-hidden />
          </div>

          {/* Header */}
          <div className="px-4 py-3.5 bg-white dark:bg-[#111A2E] border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-amber-500/40 bg-slate-800">
                <img
                  src={alegriaAvatar}
                  alt="Retrato da guia AlegrIA"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-editorial text-base font-semibold tracking-tight text-slate-900 dark:text-white truncate">
                  AlegrIA · Guia Instrucional
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  Ciência da Felicidade · PERMA+V · 7 Eixos
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar janela da AlegrIA"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mode Switcher */}
          <div
            role="tablist"
            aria-label="Modo de orientação da AlegrIA"
            className="px-3.5 py-2 bg-[#F4F1EA] dark:bg-[#0B111E] border-b border-slate-200/80 dark:border-slate-800 grid grid-cols-3 gap-1.5"
          >
            {MODE_OPTIONS.map((opt) => {
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleModeSwitch(opt.id)}
                  className={`min-h-[36px] px-2 rounded-lg text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0F172A] text-white dark:bg-[#F8FAFC] dark:text-[#0B101B] shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Message Feed */}
          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scroll-smooth"
          >
            {messages.map((msg) => {
              if (msg.role === "user") {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#0F172A] dark:bg-[#D96B16] text-white px-3.5 py-2.5 text-sm leading-relaxed">
                      {msg.body}
                    </div>
                  </div>
                );
              }

              return (
                <article
                  key={msg.id}
                  className={`rounded-2xl border p-4 space-y-3.5 text-sm leading-relaxed ${
                    msg.isCrisisGuardrail
                      ? "bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800"
                      : "bg-white dark:bg-[#131C30] border-slate-200/90 dark:border-slate-800"
                  }`}
                >
                  {msg.empathyLead && (
                    <p className="font-semibold text-slate-900 dark:text-white flex items-start gap-2">
                      {msg.isCrisisGuardrail && (
                        <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      )}
                      <span>{msg.empathyLead}</span>
                    </p>
                  )}

                  <p className="text-slate-600 dark:text-slate-300">{msg.body}</p>

                  {/* Structured Instructional Table */}
                  {msg.table && (
                    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 overflow-hidden bg-[#FAF9F6] dark:bg-[#0D1424]">
                      <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-700/80 bg-slate-100/70 dark:bg-slate-800/60">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                          {msg.table.caption}
                        </p>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-700/70">
                              {msg.table.headers.map((head) => (
                                <th
                                  key={head}
                                  scope="col"
                                  className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                                >
                                  {head}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                            {msg.table.rows.map((row, rIdx) => (
                              <tr key={`${msg.id}-r-${rIdx}`}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={`${msg.id}-c-${rIdx}-${cIdx}`}
                                    className={`px-3 py-2 align-top ${
                                      cIdx === 0
                                        ? "font-semibold text-slate-900 dark:text-white"
                                        : "text-slate-600 dark:text-slate-300 tabular-nums"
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

                  {/* Micro-Learning Concept Card */}
                  {msg.learningCard && (
                    <div className="rounded-xl bg-[#F4F1EA] dark:bg-[#19233A] border border-amber-600/20 dark:border-amber-400/20 p-3 space-y-1.5 text-xs">
                      <p className="font-semibold text-[#B45309] dark:text-[#F59E0B] flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        {msg.learningCard.concept}
                      </p>
                      <p className="text-slate-700 dark:text-slate-200">
                        <strong className="font-semibold">Micro-prática:</strong>{" "}
                        {msg.learningCard.practice}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        Fonte: {msg.learningCard.evidence}
                      </p>
                    </div>
                  )}

                  {/* Inline Lead Capture Mini-Card */}
                  {msg.showInlineLead && !leadSubmitted && (
                    <form
                      onSubmit={handleInlineLeadSubmit}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-[#0D1424] p-3.5 space-y-2.5"
                    >
                      <div className="grid grid-cols-3 gap-1">
                        {(
                          [
                            { id: "individual", label: "Pessoal" },
                            { id: "school", label: "Escola" },
                            { id: "company", label: "Empresa" },
                          ] as const
                        ).map((seg) => (
                          <button
                            key={seg.id}
                            type="button"
                            onClick={() => setLeadSegment(seg.id)}
                            className={`min-h-[34px] rounded-lg text-xs font-semibold border transition-colors ${
                              leadSegment === seg.id
                                ? "bg-[#0F766E] text-white border-[#0F766E]"
                                : "bg-white dark:bg-[#131C30] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                            }`}
                          >
                            {seg.label}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Seu nome completo"
                        aria-label="Seu nome completo"
                        className="w-full min-h-[40px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131C30] px-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D96B16]"
                      />
                      <input
                        type="email"
                        required
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        placeholder="Seu melhor e-mail"
                        aria-label="Seu melhor e-mail"
                        className="w-full min-h-[40px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131C30] px-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D96B16]"
                      />
                      <label className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={leadConsent}
                          onChange={(e) => setLeadConsent(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300"
                        />
                        <span>
                          Concordo em receber o Guia PERMA+V + 7 Eixos conforme a LGPD (descadastro em 1 clique).
                        </span>
                      </label>
                      {leadError && (
                        <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                          {leadError}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={leadSubmitting}
                        className="w-full min-h-[42px] rounded-lg bg-[#D96B16] hover:bg-[#B8570F] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60"
                      >
                        {leadSubmitting ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            Receber Guia Gratuito <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </form>
                  )}

                  {msg.showInlineLead && leadSubmitted && (
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-3 py-2.5 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Cadastro confirmado com sucesso!</span>
                    </div>
                  )}

                  {/* In-Chat Action CTAs */}
                  {msg.ctas && msg.ctas.length > 0 && (
                    <div className="flex flex-col gap-2 pt-0.5">
                      {msg.ctas.map((cta) => (
                        <button
                          key={`${msg.id}-${cta.label}`}
                          type="button"
                          onClick={() => handleCtaAction(cta)}
                          className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                            cta.variant === "primary"
                              ? "bg-[#D96B16] hover:bg-[#B8570F] text-white"
                              : cta.variant === "secondary"
                                ? "bg-[#0F766E] hover:bg-[#0D5F59] text-white"
                                : "border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                          }`}
                        >
                          <span>{cta.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Quick-Reply Chips (max 3 per turn) */}
                  {msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.quickReplies.slice(0, 3).map((chip) => (
                        <button
                          key={`${msg.id}-${chip}`}
                          type="button"
                          onClick={() => void sendMessage(chip)}
                          className="min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-[#0E1525] text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-[#D96B16] dark:hover:border-[#F59E0B] hover:text-[#D96B16] dark:hover:text-[#F59E0B] transition-colors text-left"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}

                  {msg.sourceNote && (
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800/80">
                      {msg.sourceNote}
                    </p>
                  )}
                </article>
              );
            })}

            {thinking && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C30] px-4 py-3 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D96B16]" />
                <span>Organizando orientação baseada em evidências...</span>
              </div>
            )}
          </div>

          {/* Input Bar with safe-area padding */}
          <form
            onSubmit={handleFormSubmit}
            className="px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white dark:bg-[#111A2E] border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre os 2 apps, 7 Eixos ou escolas..."
              aria-label="Escreva sua pergunta para a AlegrIA"
              className="flex-1 min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-[#0B111E] px-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D96B16]"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              aria-label="Enviar mensagem"
              className="min-w-[44px] min-h-[44px] rounded-xl bg-[#D96B16] hover:bg-[#B8570F] disabled:opacity-45 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
