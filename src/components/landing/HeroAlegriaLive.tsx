import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Loader2, ArrowRight, Brain, BookOpen, Quote } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import AlegriaAvatar from "@/components/AlegriaAvatar";
import { supabase } from "@/integrations/supabase/client";
import { buildLocalPreview } from "@/lib/alegria-local-preview";

const SUGGESTED = [
  { q: "Estou ansioso com o vestibular", tag: "Ansiedade", tagClass: "text-[#BE123C] dark:text-[#FB923C]" },
  { q: "Por que dinheiro não me faz feliz?", tag: "Hedonismo", tagClass: "text-[#B45309] dark:text-[#FBBF24]" },
  { q: "Como criar um hábito que dure?", tag: "Hábitos", tagClass: "text-[#0F766E] dark:text-[#F59E0B]" },
  { q: "Me ensine 1 prática Yale em 30s", tag: "Rewirement", tagClass: "text-[#0369A1] dark:text-[#FDBA74]" },
];

const THINK_STEPS = [
  { icon: Brain, label: "Entendendo sua dúvida" },
  { icon: BookOpen, label: "Buscando nas fontes verificadas de Psicologia Positiva" },
  { icon: Sparkles, label: "Montando uma resposta prática pra você" },
];

const PREVIEW_BUBBLES = [
  "É natural sentir isso — vamos por partes, com base científica.",
  "Pequenos hábitos de 2 a 5 minutos mudam como a gente se sente.",
  "Quer testar 1 micro-prática de 60 segundos agora?",
];

export default function HeroAlegriaLive() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [hasAsked, setHasAsked] = useState(false);
  const [thinkIdx, setThinkIdx] = useState(0);
  const [previewIdx, setPreviewIdx] = useState(0);
  const abortRef = useRef<AbortController | null>(null);
  const responseRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    if (hasAsked) return;
    const id = setInterval(() => setPreviewIdx((i) => (i + 1) % PREVIEW_BUBBLES.length), 3600);
    return () => clearInterval(id);
  }, [hasAsked]);

  useEffect(() => {
    if (!streaming || response.length > 20) return;
    const id = setInterval(() => setThinkIdx((i) => (i + 1) % THINK_STEPS.length), 1100);
    return () => clearInterval(id);
  }, [streaming, response.length]);

  const citation = useMemo(() => {
    const m = response.match(/\(([A-Z][A-Za-zÀ-ÿ.&\s]+,\s*\d{4})[a-z]?\)/);
    return m?.[1] ?? null;
  }, [response]);

  const ask = async (q: string) => {
    if (!q.trim() || streaming) return;
    setHasAsked(true);
    setResponse("");
    setThinkIdx(0);
    setStreaming(true);
    setInput("");
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      // Sem login: prévia local com o acervo verificado, sem chamar a IA.
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.access_token) {
        setResponse(buildLocalPreview(q));
        return;
      }

      const res = await fetch("/api/alegria/stream", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          pathname: "/ciencia-do-bem-estar",
          messages: [{ role: "user", content: q }],
          moduleContext:
            "AlegrIA LIVE no Hero de Ciência do Bem-Estar Educacional. Responda em até 120 palavras, com 1 evidência científica citada (Autor, Ano) da base verificada e 1 micro-prática de 30–60s.",
        }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        setResponse(
          errBody.error ||
            "Não foi possível obter resposta da IA Gemini agora. Tente novamente em instantes ou explore os **5 Módulos do Curso** logo abaixo.",
        );
        setStreaming(false);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") continue;
          try {
            const json = JSON.parse(data) as {
              choices?: Array<{ delta?: { content?: string } }>;
            };
            const delta = json.choices?.[0]?.delta?.content;
            if (delta) setResponse((p) => p + delta);
          } catch {
            // ignore partial JSON chunks
          }
        }
      }
    } catch (e: unknown) {
      const errorName = e instanceof Error ? e.name : "";
      if (errorName !== "AbortError") {
        setResponse("Não consegui responder agora. Tente novamente em instantes.");
      }
    } finally {
      setStreaming(false);
    }
  };

  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [response]);

  const ThinkIcon = THINK_STEPS[thinkIdx].icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative max-w-2xl mx-auto w-full mt-7"
    >
      <div className="relative rounded-3xl p-5 md:p-6 bg-white/85 dark:bg-[#191B21]/60 backdrop-blur-xl border border-white/75 dark:border-white/15 shadow-[0_24px_64px_-16px_rgba(15,23,42,0.20)] dark:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.55)] overflow-hidden text-left">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <AlegriaAvatar size={42} radius="rounded-full" active={streaming} alt="AlegrIA" />
            <div className="min-w-0">
              <div className="font-editorial font-bold text-base leading-tight text-[#162033] dark:text-white flex items-center gap-2">
                <span>AlegrIA</span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#C2410C] dark:text-[#F59E0B]">
                  LIVE
                </span>
              </div>
              <div className="text-xs font-medium text-[#475569] dark:text-stone-300 truncate">
                Sua tutora de Psicologia Positiva com IA
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {citation ? (
              <motion.span
                key="citation"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-mono text-[11px] font-semibold text-[#0F766E] dark:text-[#5EEAD4] inline-flex items-center gap-1 shrink-0"
              >
                <Quote className="w-3 h-3" aria-hidden />
                {citation}
              </motion.span>
            ) : (
              <motion.span
                key="base"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#B45309] dark:text-[#FBBF24] shrink-0"
              >
                Base Científica
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Idle priming */}
        <AnimatePresence mode="wait">
          {!hasAsked && (
            <motion.div
              key={previewIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="mb-4 px-4 py-3 rounded-2xl bg-[#FFF8EB]/88 dark:bg-[#111318]/48 border border-amber-500/25 dark:border-amber-400/20 text-sm font-medium text-[#1E293B] dark:text-stone-200 italic text-center"
            >
              "{PREVIEW_BUBBLES[previewIdx]}"
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live Gemini Stream Area */}
        <AnimatePresence mode="wait">
          {hasAsked && (
            <motion.div
              key="response"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="overflow-hidden"
            >
              {streaming && response.length < 20 && (
                <div className="flex items-center gap-2.5 px-3 py-2.5 mb-3 rounded-xl bg-[#FAF6EE]/90 dark:bg-black/30 border border-amber-700/20 dark:border-white/10">
                  <ThinkIcon className="w-4 h-4 text-[#D96B16] dark:text-[#F59E0B] shrink-0" />
                  <span className="text-xs text-[#2D3748] dark:text-stone-200">
                    {THINK_STEPS[thinkIdx].label}…
                  </span>
                </div>
              )}

              <div
                ref={responseRef}
                className="text-left text-sm md:text-[15px] leading-relaxed text-[#162033] dark:text-stone-100 max-h-64 overflow-y-auto mb-4 px-1 prose prose-sm dark:prose-invert max-w-none prose-strong:text-[#B45309] dark:prose-strong:text-[#FBBF24] prose-p:my-2"
              >
                {response ? (
                  <ReactMarkdown>{response}</ReactMarkdown>
                ) : (
                  <div className="flex items-center gap-2 text-slate-500 dark:text-stone-300">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>AlegrIA está preparando sua resposta…</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void ask(input);
          }}
          className="flex gap-2 mb-3.5"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={streaming}
            placeholder="O que está te incomodando hoje?"
            aria-label="Pergunte à AlegrIA"
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-white/92 dark:bg-[#0F1116]/72 border border-slate-300/90 dark:border-white/15 text-sm text-[#162033] dark:text-white placeholder:text-slate-500 dark:placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#D96B16] transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={streaming || !input.trim()}
            className="min-w-[48px] min-h-[46px] px-4 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D96B16] hover:from-[#D97706] hover:to-[#B8570F] text-white shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shrink-0"
            aria-label="Enviar pergunta para a AlegrIA"
          >
            {streaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>

        {/* Quick suggestions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SUGGESTED.map((s) => (
            <button
              key={s.q}
              type="button"
              onClick={() => void ask(s.q)}
              disabled={streaming}
              className="group min-h-[42px] text-left text-xs px-3.5 py-2.5 rounded-xl bg-white/86 dark:bg-[#111318]/68 border border-slate-200/90 dark:border-white/12 hover:border-[#D96B16] dark:hover:border-amber-400/45 hover:bg-white dark:hover:bg-[#1B1E26]/82 text-[#162033] dark:text-stone-100 font-medium transition-all disabled:opacity-40 flex items-center gap-2"
            >
              <span className={`font-mono text-[10px] font-bold uppercase tracking-wider shrink-0 ${s.tagClass}`}>
                {s.tag}
              </span>
              <span className="truncate">{s.q}</span>
            </button>
          ))}
        </div>

        {/* Natural conversion nudge after live answer */}
        <AnimatePresence>
          {hasAsked && !streaming && response && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3"
            >
              <p className="text-xs text-[#4A5568] dark:text-slate-300">
                No app completo você acompanha os <strong className="text-[#162033] dark:text-white">5 módulos, 8 dinâmicas e seu progresso</strong>.
              </p>
              <button
                type="button"
                onClick={() => navigate("/auth?redirect=/inicio")}
                className="w-full sm:w-auto min-h-[42px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B5D57] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                Criar conta grátis
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
