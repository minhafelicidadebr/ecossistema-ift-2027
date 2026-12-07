import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Compass,
  Crown,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserPlus,
  X,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useSubscription } from "@/hooks/useSubscription";
import alegriaStudioAvatar from "@/assets/images/alegria_avatar_studio_1795298669937.jpg";

const OPEN_EXPERIMENTATION_OFFER_EVENT = "mf:open-experimentation-offer";

function openExperimentationOfferModal(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_EXPERIMENTATION_OFFER_EVENT));
  }
}

type DemoProgram = "bem-estar" | "sete-eixos" | null;

const BEM_ESTAR_DEMO_PREFIXES = [
  "/module/",
  "/quiz",
  "/flashcards",
  "/evidence",
  "/simulator",
  "/debate",
  "/poetry",
  "/codesign",
  "/alegria",
  "/breathing",
  "/lifewheel",
  "/gratitude",
  "/memory",
  "/mindmap",
  "/emotions",
  "/challenge21",
  "/hypothesis",
  "/missions",
];

function detectDemoProgram(pathname: string): DemoProgram {
  if (
    /^\/ciencia-da-felicidade\/eixo-[1-7]\/aprender/.test(pathname) ||
    pathname.startsWith("/ciencia-da-felicidade/lab") ||
    pathname === "/ciencia-da-felicidade/painel"
  ) {
    return "sete-eixos";
  }
  if (BEM_ESTAR_DEMO_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return "bem-estar";
  }
  return null;
}

const WHATSAPP_OFFER_URL =
  "https://wa.me/5561995648158?text=Ol%C3%A1!%20Estou%20experimentando%20o%20Modo%20Demonstra%C3%A7%C3%A3o%20do%20Minha%20Felicidade%20e%20quero%20conhecer%20a%20oferta%20do%20curso%20completo.";

const DELAY_MS = 30_000;

/**
 * Controlador global do Pop-out de Neuromarketing & Design Instrucional Gráfico (30s).
 * Dispara automaticamente após 30 segundos de experimentação ativa nos módulos/dinâmicas
 * de qualquer um dos dois programas (1x por programa/sessão) para visitantes e plano gratuito.
 * Também responde a `openExperimentationOfferModal()` sob demanda.
 */
export function ExperimentationOfferController() {
  const location = useLocation();
  const { isPremium, loading: subLoading } = useSubscription();
  const [hasSession, setHasSession] = useState(false);
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const activeProgram = detectDemoProgram(location.pathname);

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

  // Abertura sob demanda (botão "Ver oferta do curso completo" no banner de demonstração)
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EXPERIMENTATION_OFFER_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EXPERIMENTATION_OFFER_EVENT, onOpen);
  }, []);

  // Disparo automático desativado por decisão de produto — a janela não abre mais sozinha após 30s.
  // Mantida apenas a abertura explícita sob demanda via `OPEN_EXPERIMENTATION_OFFER_EVENT`.
  void activeProgram;
  void subLoading;
  void isPremium;
  void DELAY_MS;

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isSevenAxes = activeProgram === "sete-eixos";
  const programName = isSevenAxes
    ? "Curso Ciência da Felicidade (7 Eixos)"
    : "Ciência do Bem-Estar Educacional";
  const returnPath = encodeURIComponent(`${location.pathname}${location.search}`);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          {/* Instructional Design & Ethical Neuromarketing Pop-out */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-offer-title"
            aria-describedby="demo-offer-desc"
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#131A2B] border border-slate-200 dark:border-slate-700/80 shadow-2xl text-[#162033] dark:text-[#F6F2EB]"
          >
            {/* Top Graphic Instructional Journey Header */}
            <div className="relative bg-slate-900 dark:bg-[#0D1322] text-white px-5 sm:px-7 pt-6 pb-6 border-b border-slate-800">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#059669] via-[#F59E0B] to-[#0891B2]"
              />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar janela de oferta"
                className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Editorial Mentor Lockup */}
              <div className="flex items-center gap-3 pr-10">
                <img
                  src={alegriaStudioAvatar}
                  alt="AlegrIA — Mentora do Ecossistema Minha Felicidade"
                  className="w-11 h-11 rounded-xl object-cover object-top border border-white/20 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FCD34D]">
                    Experiência Ativa · {programName}
                  </p>
                  <h2
                    id="demo-offer-title"
                    className="font-editorial text-xl sm:text-2xl font-semibold text-white leading-snug [text-wrap:balance]"
                  >
                    Que tal liberar o curso completo e salvar toda a sua evolução?
                  </h2>
                </div>
              </div>

              {/* Graphic Instructional Design Roadmap (3 Progressive Stages) */}
              <div
                className="mt-5 rounded-xl bg-slate-950/60 border border-white/10 p-3.5 sm:p-4"
                aria-label="Mapa visual da jornada de aprendizagem"
              >
                <div className="grid grid-cols-3 gap-2 sm:gap-3 relative">
                  {/* Connector line on desktop */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-4 left-[18%] right-[18%] h-0.5 bg-gradient-to-r from-[#10B981] via-[#F59E0B] to-slate-700"
                  />

                  <div className="relative flex flex-col items-center text-center gap-1.5">
                    <span className="w-8 h-8 rounded-lg bg-[#059669] text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm relative z-10">
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#6EE7B7]">
                      Etapa 1 · Agora
                    </span>
                    <span className="text-[11px] sm:text-xs font-semibold text-white leading-tight">
                      Modo Demo Ativo
                    </span>
                  </div>

                  <div className="relative flex flex-col items-center text-center gap-1.5">
                    <span className="w-8 h-8 rounded-lg bg-[#F59E0B] text-slate-950 font-mono text-xs font-bold flex items-center justify-center shadow-sm relative z-10">
                      02
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#FCD34D]">
                      Etapa 2 · Oferta
                    </span>
                    <span className="text-[11px] sm:text-xs font-semibold text-white leading-tight">
                      5 Módulos + 7 Eixos
                    </span>
                  </div>

                  <div className="relative flex flex-col items-center text-center gap-1.5">
                    <span className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-600 text-slate-200 font-mono text-xs font-bold flex items-center justify-center relative z-10">
                      03
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Etapa 3 · Maestria
                    </span>
                    <span className="text-[11px] sm:text-xs font-semibold text-slate-200 leading-tight">
                      PERMA+V &amp; Dossiê PDF
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Neuromarketing Value Body */}
            <div className="p-5 sm:p-7 space-y-5">
              <p
                id="demo-offer-desc"
                className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                Você acabou de sentir na prática como nossas dinâmicas transformam Psicologia
                Positiva em clareza mental real. No{" "}
                <strong className="font-semibold text-[#162033] dark:text-white">
                  Modo Demonstração
                </strong>
                , seu progresso fica salvo apenas temporariamente neste navegador. Ative o acesso
                completo para preservar seu histórico, destravar todas as trilhas e contar com a
                AlegrIA sem limites.
              </p>

              {/* Transparent Side-by-Side Value Matrix (Zero Fabricated Discounts) */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    O que você já testou (Demo)
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>Experimentação aberta sem cadastro</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>Dinâmicas interativas e prévia dos módulos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>Progresso temporário apenas nesta sessão</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-300/90 dark:border-amber-500/40 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FCD34D] flex items-center gap-1.5">
                      <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                      Curso Completo · -20% Anual
                    </p>
                    <span className="font-mono text-xs font-bold tabular-nums text-[#162033] dark:text-white">
                      R$ 23/mês*
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#162033] dark:text-slate-100">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399] shrink-0 mt-0.5" />
                      <span>
                        <strong>2 apps unificados:</strong> 5 Módulos + 7 Eixos (35 módulos)
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399] shrink-0 mt-0.5" />
                      <span>
                        <strong>Todas as dinâmicas:</strong> 10 práticas ativas + Laboratório
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399] shrink-0 mt-0.5" />
                      <span>
                        <strong>AlegrIA ilimitada</strong> + histórico PERMA+V + Dossiê PDF
                      </span>
                    </li>
                  </ul>
                  <p className="font-mono text-[10px] text-slate-600 dark:text-slate-400 tabular-nums pt-0.5">
                    *Equivalente no plano anual (R$ 279/ano) ou R$ 29/mês no mensal · Garantia 7 dias
                  </p>
                </div>
              </div>

              {/* Primary & Secondary Conversion CTAs */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <Link
                  to="/ciencia-do-bem-estar#planos"
                  onClick={() => setOpen(false)}
                  className="flex-1 min-h-[48px] px-5 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-sm"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Ver Promoção &amp; Liberar Tudo
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                {!hasSession && (
                  <Link
                    to={`/auth?redirect=${returnPath}`}
                    onClick={() => setOpen(false)}
                    className="min-h-[48px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-[#162033] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <UserPlus className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                    Criar Conta Grátis
                  </Link>
                )}
              </div>

              {/* Trust & Escape Hatch Footer */}
              <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399]" />
                    Sem fidelidade · Garantia 7 dias
                  </span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={WHATSAPP_OFFER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium transition-colors"
                >
                  Continuar testando no Modo Demo
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface DemoModeBannerProps {
  programLabel: string;
  redirectPath: string;
}

/**
 * Faixa discreta de Modo Demonstração exibida quando o visitante explora
 * módulos e dinâmicas sem cadastro — informa clareza total e dá acesso em 1 clique
 * à oferta completa ou criação de conta gratuita.
 */
export function DemoModeBanner({ programLabel, redirectPath }: DemoModeBannerProps) {
  return (
    <div className="rounded-xl bg-slate-900 dark:bg-card border border-slate-800 dark:border-border px-4 py-2.5 text-white dark:text-foreground flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0 text-xs">
        <span className="inline-flex h-7 w-7 rounded-lg bg-[#F59E0B]/20 text-[#FCD34D] dark:text-[#F59E0B] items-center justify-center shrink-0">
          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
        <p className="leading-snug text-slate-200 dark:text-muted-foreground">
          <strong className="text-white dark:text-foreground font-semibold">
            Modo Demonstração Aberto
          </strong>{" "}
          · {programLabel} — experimente livremente sem cadastro.
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={openExperimentationOfferModal}
          className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 text-xs font-bold transition-colors whitespace-nowrap"
        >
          <Award className="w-3.5 h-3.5" aria-hidden="true" />
          Ver oferta completa
        </button>
        <Link
          to={`/auth?redirect=${encodeURIComponent(redirectPath)}`}
          className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg bg-white/10 hover:bg-white/20 dark:bg-muted dark:hover:bg-muted/80 text-white dark:text-foreground border border-white/20 dark:border-border text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          Salvar progresso
        </Link>
      </div>
    </div>
  );
}
