import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Flame,
  FlaskConical,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import { getLabHeroConfig } from "@/curso/data/labHeroRegistry";
import { openGlobalAlegriaChat } from "@/lib/alegria-page-context";

interface LabShellProps {
  toolId: string;
  /** Preserved for backward compatibility across all 9 tools */
  emoji?: string;
  title: string;
  subtitle: string;
  /** Preserved for backward compatibility */
  accent?: string;
  badge?: string;
  /** Optional contextual prompt injected from live tool state into AlegrIA */
  alegriaPrompt?: string;
  /** Optional dynamic session insight displayed in the scientific footer */
  sessionInsight?: string;
  children: ReactNode;
}

const LabShell = ({
  toolId,
  title,
  subtitle,
  badge,
  alegriaPrompt,
  sessionInsight,
  children,
}: LabShellProps) => {
  const { state, tier } = useLabProgress();
  const prefersReducedMotion = useReducedMotion();
  const hero = getLabHeroConfig(toolId);
  const Icon = hero.icon;

  const toolRecord = state.byTool[toolId];
  const earned = toolRecord?.xp ?? 0;
  const runs = toolRecord?.runs ?? 0;
  const tierProgressPct = Math.round(tier.progress * 100);

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0F1420] text-[#162033] dark:text-white">
      {/* Hollywood Studio Cinematographic Hero */}
      <header className="relative bg-[#08151E] text-white overflow-hidden">
        {/* Background Hollywood Cinema Frame with subtle Ken Burns */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          initial={{ scale: 1.0 }}
          animate={
            prefersReducedMotion
              ? { scale: 1.0 }
              : { scale: [1.0, 1.055, 1.0] }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src={hero.heroImage}
            alt={hero.heroAlt}
            className="w-full h-full object-cover object-center sm:object-right opacity-90"
          />
        </motion.div>

        {/* Directional Hollywood Scrim guaranteeing WCAG AA >= 7:1 readability on left typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(8,21,30,0.97) 0%, rgba(8,21,30,0.88) 44%, rgba(8,21,30,0.42) 76%, rgba(8,21,30,0.62) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(to top, rgba(8,21,30,0.94) 0%, rgba(8,21,30,0) 100%)",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12">
          {/* Top Navigation & Global Telemetry (Zero-Pill clean typography) */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <Link
              to="/ciencia-da-felicidade/lab"
              className="inline-flex items-center gap-2 min-h-[40px] text-xs sm:text-sm font-semibold text-white/85 hover:text-[#FDE047] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              Voltar ao Laboratório
            </Link>

            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs font-mono tabular-nums text-white/85">
              <span className="inline-flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5 text-[#5EEAD4]" aria-hidden="true" />
                {tier.label}
              </span>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#FDE047] font-semibold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {state.xp} IFT
              </span>
              {state.streak > 0 && (
                <>
                  <span className="text-white/30" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                    {state.streak}d
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Main Hero Editorial Block */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7"
          >
            <div className="space-y-3 max-w-2xl">
              {/* Unboxed Zero-Pill Pedagógica Metadata Line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5EEAD4]">
                {badge && <span>{badge}</span>}
                {badge && <span className="text-white/30" aria-hidden="true">·</span>}
                <span>{hero.permaPillar}</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-white/80">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {hero.durationLabel}
                </span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-[#FDE047]">Evidência {hero.evidenceLevel}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 text-[#5EEAD4]">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-white leading-[1.12]">
                  {title}
                </h1>
              </div>

              <p className="font-ui text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                {subtitle}
              </p>
            </div>

            {/* Practice Mastery Card (Clean single-elevation glass panel) */}
            <div className="rounded-2xl px-5 py-4 bg-[#08151E]/80 backdrop-blur-md border border-white/15 shrink-0 w-full sm:w-auto sm:min-w-[240px] space-y-2.5">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/65">
                  Conquistado nesta prática
                </p>
                <span className="font-mono text-[11px] tabular-nums text-white/70">
                  {runs} {runs === 1 ? "sessão" : "sessões"}
                </span>
              </div>
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#FDE047] leading-none">
                +{earned} IFT
              </p>
              <div className="space-y-1 pt-1">
                <div className="flex items-center justify-between font-mono text-[10px] text-white/70 tabular-nums">
                  <span>Nível {tier.label}</span>
                  <span>
                    {tier.next ? `${state.xp}/${tier.next} IFT` : "Maestria plena"}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(4, tierProgressPct)}%`,
                      background:
                        "linear-gradient(90deg, #00A8E8 0%, #29B54A 50%, #FFBD0C 100%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 2px IFT Prismatic Brand Signature Rule */}
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #00A8E8 0%, #29B54A 28%, #FFBD0C 56%, #F36F21 78%, #E81C63 100%)",
          }}
        />
      </header>

      {/* Tool Workspace */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 space-y-10">
        <div>{children}</div>

        {/* Unified PAA v2.0 Scientific Rigor & AlegrIA Reflection Footer */}
        <section
          aria-label="Rigor Científico e Mentoria AlegrIA"
          className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 dark:bg-[#2DD4BF]/12 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#2DD4BF]">
                  Nota Científica · Base Verificada
                </p>
                <p className="text-xs sm:text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  {hero.paaGuardrailPtBr}
                </p>
                <p className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                  Base empírica: {hero.scienceReference}
                </p>
                {sessionInsight && (
                  <p className="text-xs text-[#162033] dark:text-white font-medium pt-1">
                    Síntese da sessão: {sessionInsight}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => openGlobalAlegriaChat(alegriaPrompt ?? hero.alegriaDefaultPrompt)}
              className="min-h-[44px] px-4 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Aprofundar com AlegrIA
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LabShell;
