import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Flame,
  Shield,
  Sparkles,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import {
  YOUTH_BADGES,
  YOUTH_IMPACT_MATRIX,
  YOUTH_QUESTS,
  type BadgeRarity,
  type YouthAcademyState,
  type YouthBadgeDefinition,
  type YouthLevel,
  type NextBestAction,
} from "@/lib/youth-academy/youthGamificationEngine";
import { computePermaHubMastery, PERMA_HUBS } from "@/lib/youth-academy/permaHubsData";
import constellationVisual from "@/assets/images/youth_gamification_constellation_1795871013630.jpg";

interface Props {
  variant?: "compact" | "full";
  state: YouthAcademyState;
  levelInfo: {
    current: YouthLevel;
    next: YouthLevel | null;
    progressPercent: number;
    xpToNext: number;
  };
  unlockedBadges: YouthBadgeDefinition[];
  comboMultiplier: number;
  nextBestAction: NextBestAction;
  recentLevelUp: YouthLevel | null;
  onDismissLevelUp: () => void;
  onActivateStreakShield: () => void;
  onCompleteQuest: (questId: string, moduleId: string, xp: number) => void;
}

const RARITY_LABELS: Record<BadgeRarity, { label: string; textClass: string }> = {
  COMMON: { label: "Comum", textClass: "text-slate-600 dark:text-slate-400" },
  RARE: { label: "Rara", textClass: "text-[#0F766E] dark:text-[#5EEAD4]" },
  EPIC: { label: "Épica", textClass: "text-[#6D28D9] dark:text-[#C4B5FD]" },
  LEGENDARY: { label: "Lendária", textClass: "text-[#D96B16] dark:text-[#FBBF24]" },
};

export function LevelUpCelebrationModal({
  level,
  onClose,
}: {
  level: YouthLevel;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="levelup-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-card border border-border p-7 text-center space-y-5 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar celebração de nível"
          className="absolute top-4 right-4 min-w-[36px] min-h-[36px] rounded-lg inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-16 h-16 rounded-2xl mx-auto bg-gradient-to-br from-[#F59E0B] to-[#D96B16] text-white flex items-center justify-center">
          <Trophy className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
            Novo Patamar Alcançado
          </p>
          <h2 id="levelup-title" className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground">
            Nível {level.level} · {level.title}
          </h2>
          <p className="text-sm text-muted-foreground">{level.tagline}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
        >
          <span>Continuar Jornada</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function YouthGamificationSuite({
  variant = "full",
  state,
  levelInfo,
  unlockedBadges,
  comboMultiplier,
  nextBestAction,
  recentLevelUp,
  onDismissLevelUp,
  onActivateStreakShield,
  onCompleteQuest,
}: Props) {
  const [badgeFilter, setBadgeFilter] = useState<"ALL" | "UNLOCKED">("ALL");
  const unlockedSet = new Set(unlockedBadges.map((b) => b.id));
  const mastery = computePermaHubMastery(state.completedPermaToolIds);

  if (variant === "compact") {
    return (
      <>
        {recentLevelUp && (
          <LevelUpCelebrationModal level={recentLevelUp} onClose={onDismissLevelUp} />
        )}
        <div className="rounded-2xl bg-card border border-border p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-muted border border-border flex items-center justify-center font-mono text-sm font-bold text-foreground shrink-0">
              N{levelInfo.current.level}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground tabular-nums">
                <span className="font-semibold text-foreground">{levelInfo.current.title}</span>
                <span aria-hidden="true">·</span>
                <span>{state.xp} XP</span>
                <span aria-hidden="true">·</span>
                <span>{state.streakDays}d ritmo</span>
                <span aria-hidden="true">·</span>
                <span>{unlockedBadges.length}/{YOUTH_BADGES.length} conquistas</span>
              </div>
              <div className="mt-2 h-2 w-full max-w-xs rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-[#0F766E] transition-all duration-300"
                  style={{ width: `${levelInfo.progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          <Link
            to="/academia-felicidade"
            className="min-h-[42px] px-4 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
          >
            <Trophy className="w-3.5 h-3.5 text-[#D96B16]" aria-hidden="true" />
            <span>Passaporte da Academia</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </>
    );
  }

  const displayedBadges =
    badgeFilter === "UNLOCKED"
      ? YOUTH_BADGES.filter((b) => unlockedSet.has(b.id))
      : YOUTH_BADGES;

  return (
    <div className="space-y-8">
      {recentLevelUp && (
        <LevelUpCelebrationModal level={recentLevelUp} onClose={onDismissLevelUp} />
      )}

      {/* ─── COMPASSIONATE STREAK SHIELD RECOVERY BANNER (ANTI-GUILT) ─── */}
      {state.streakNeedsRecovery && (
        <div className="rounded-2xl bg-amber-500/10 border border-amber-600/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span className="w-11 h-11 rounded-xl bg-amber-500/15 text-[#B45309] dark:text-[#FBBF24] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-editorial text-lg font-semibold text-foreground">
                Pausa faz parte — seu Escudo de Sequência está disponível
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-0.5">
                Sem culpa: você ficou 1 dia fora e pode proteger sua sequência de{" "}
                <strong className="text-foreground font-mono tabular-nums">
                  {state.streakDays} dia(s)
                </strong>{" "}
                usando 1 escudo gratuito.
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={state.streakShieldsAvailable <= 0}
            onClick={onActivateStreakShield}
            className="min-h-[44px] px-4 rounded-xl bg-[#D96B16] hover:bg-[#B8570F] disabled:opacity-45 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
          >
            <Shield className="w-4 h-4" aria-hidden="true" />
            <span>Usar Escudo ({state.streakShieldsAvailable})</span>
          </button>
        </div>
      )}

      {/* ─── TOP PASSPORT + NEXT-BEST-ACTION COACH ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl bg-card border border-border p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                Gamificação Ética · Teoria da Autodeterminação
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-foreground mt-1">
                Nível {levelInfo.current.level} · {levelInfo.current.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{levelInfo.current.tagline}</p>
            </div>

            <img
              src={constellationVisual}
              alt="Bússola e esfera armilar simbolizando maestria e florescimento"
              className="w-24 h-20 rounded-xl object-cover border border-border shrink-0 hidden sm:block"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-xs tabular-nums text-muted-foreground">
              <span className="text-foreground font-semibold">{state.xp} XP acumulados</span>
              <span>
                {levelInfo.next
                  ? `Faltam ${levelInfo.xpToNext} XP para Nível ${levelInfo.next.level}`
                  : "Nível Máximo Alcançado"}
              </span>
            </div>
            <div className="h-3 rounded-full bg-muted overflow-hidden border border-border">
              <div
                className="h-full bg-gradient-to-r from-[#0F766E] to-[#D96B16] transition-all duration-300"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
          </div>

          {/* 4 Clean Unboxed Telemetry KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border/70">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Ritmo Atual
              </p>
              <p className="font-mono text-xl font-bold tabular-nums text-foreground mt-0.5 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#D96B16]" aria-hidden="true" />
                {state.streakDays}d
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Escudos
              </p>
              <p className="font-mono text-xl font-bold tabular-nums text-foreground mt-0.5 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                {state.streakShieldsAvailable}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Combo Ético
              </p>
              <p className="font-mono text-xl font-bold tabular-nums text-foreground mt-0.5 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#D96B16]" aria-hidden="true" />
                {comboMultiplier}x
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Conquistas
              </p>
              <p className="font-mono text-xl font-bold tabular-nums text-foreground mt-0.5 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                {unlockedBadges.length}/{YOUTH_BADGES.length}
              </p>
            </div>
          </div>
        </div>

        {/* Next-Best-Action Coach Card */}
        <div className="lg:col-span-5 rounded-2xl bg-muted/40 dark:bg-card border border-border p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] font-semibold inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Próximo Melhor Passo</span>
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-foreground leading-snug">
              {nextBestAction.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{nextBestAction.reason}</p>
          </div>

          <div className="pt-4 border-t border-border/70 flex items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4] tabular-nums">
              {nextBestAction.xpHint}
            </span>
            <Link
              to={nextBestAction.route}
              className="min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>{nextBestAction.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* ─── DAILY & WEEKLY QUESTS + PERMA CONSTELLATION ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl bg-card border border-border p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                Missões Práticas · Sem Ranking Tóxico
              </p>
              <h3 className="font-editorial text-xl font-semibold text-foreground mt-0.5">
                Desafios Diários e Semanais
              </h3>
            </div>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {state.completedQuestIds.length}/{YOUTH_QUESTS.length} feitas
            </span>
          </div>

          <div className="divide-y divide-border">
            {YOUTH_QUESTS.map((q) => {
              const done = state.completedQuestIds.includes(q.id);
              return (
                <div
                  key={q.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      <span className="text-foreground font-semibold">
                        {q.frequency === "DAILY" ? "Diária" : "Semanal"}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Pilar {q.permaPillar}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.fibDimension}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#0F766E] dark:text-[#5EEAD4] font-semibold tabular-nums">
                        +{q.xpReward} XP
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-foreground">{q.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{q.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      to={q.targetRoute}
                      className="min-h-[38px] px-3 rounded-xl border border-border bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Abrir</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      disabled={done}
                      onClick={() => onCompleteQuest(q.id, q.moduleId, q.xpReward)}
                      className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                        done
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : "bg-foreground text-background hover:opacity-90"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{done ? "Concluída" : "Marcar"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PERMA+V Mastery Constellation */}
        <div className="lg:col-span-5 rounded-2xl bg-card border border-border p-6 space-y-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
              Constelação de Maestria
            </p>
            <h3 className="font-editorial text-xl font-semibold text-foreground mt-0.5">
              Progresso nos 6 Pilares PERMA+V
            </h3>
          </div>

          <div className="space-y-3">
            {PERMA_HUBS.map((hub) => {
              const m = mastery[hub.pillar];
              return (
                <Link
                  key={hub.pillar}
                  to={`/perma?pillar=${hub.pillar}`}
                  className="block group"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-foreground group-hover:underline">
                      {hub.letter} · {hub.title}
                    </span>
                    <span className="font-mono tabular-nums text-muted-foreground">
                      {m.completed}/{m.total} ({m.percent}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(m.percent, 4)}%`,
                        backgroundColor: hub.accentHex,
                        opacity: m.completed > 0 ? 1 : 0.25,
                      }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── TIERED BADGES COLLECTION (COMMON / RARE / EPIC / LEGENDARY) ─── */}
      <section className="rounded-2xl bg-card border border-border p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
              Coleção de Insígnias · 4 Raridades
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-foreground mt-0.5">
              Conquistas de Aprendizagem e Consistência
            </h3>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-muted/60 border border-border self-start">
            <button
              type="button"
              onClick={() => setBadgeFilter("ALL")}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold ${
                badgeFilter === "ALL" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground"
              }`}
            >
              Todas ({YOUTH_BADGES.length})
            </button>
            <button
              type="button"
              onClick={() => setBadgeFilter("UNLOCKED")}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold ${
                badgeFilter === "UNLOCKED" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground"
              }`}
            >
              Desbloqueadas ({unlockedBadges.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {displayedBadges.map((b) => {
            const isUnlocked = unlockedSet.has(b.id);
            const rMeta = RARITY_LABELS[b.rarity];
            return (
              <div
                key={b.id}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-2.5 transition-colors ${
                  isUnlocked
                    ? "bg-muted/35 dark:bg-slate-900/60 border-foreground/30"
                    : "bg-background/60 border-border opacity-75"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isUnlocked
                          ? "bg-[#0F766E] text-white"
                          : "bg-muted text-muted-foreground border border-border"
                      }`}
                    >
                      {isUnlocked ? (
                        <Sparkles className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Award className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <p className={`font-mono text-[10px] uppercase tracking-[0.12em] font-semibold ${rMeta.textClass}`}>
                        {rMeta.label} · {b.category}
                      </p>
                      <h4 className="text-sm font-semibold text-foreground leading-tight">
                        {b.name}
                      </h4>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{b.description}</p>
                <p className="font-mono text-[10px] text-muted-foreground pt-1 border-t border-border/60">
                  {isUnlocked ? "Desbloqueada" : `Critério: ${b.requirementLabel}`}
                </p>
              </div>
            );
          })}
          {displayedBadges.length === 0 && (
            <p className="text-sm text-muted-foreground col-span-full py-6 text-center">
              Conclua seu primeiro laboratório animado ou prática PERMA+V para desbloquear sua primeira insígnia.
            </p>
          )}
        </div>
      </section>

      {/* ─── IMPACT MATRIX: FIB · ODS · BNCC · PERMA ─── */}
      <section className="rounded-2xl bg-card border border-border p-6 space-y-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D96B16] dark:text-[#FBBF24] font-semibold">
            Matriz Pedagógica & Cívica · FIB · ODS · BNCC · PERMA+V
          </p>
          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-foreground mt-0.5">
            Como cada prática gera impacto real na escola e na vida
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {YOUTH_IMPACT_MATRIX.map((row) => (
            <div key={row.id} className="rounded-xl bg-muted/35 dark:bg-slate-900/50 border border-border p-4 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#5EEAD4] font-semibold">
                Pilar {row.permaPillar} · {row.odsCode}
              </p>
              <h4 className="font-editorial text-base font-semibold text-foreground">
                {row.fibDimension}
              </h4>
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">{row.bnccCompetency}</strong>
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Prática: {row.studentPractice}
              </p>
              <p className="text-xs text-foreground/90 pt-2 border-t border-border/60">
                {row.measurableOutcome}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
