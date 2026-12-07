/**
 * Global Motivational Celebration Engine for Academia da Felicidade.
 *
 * Pure event-bus + deterministic particle/variant selector powering 4 distinct
 * creative visual recognition effects whenever a learner gets an answer right
 * or completes a scientific learning milestone:
 *   1. confetti_burst      — Cascading geometric confetti ribbons + acclaim banner
 *   2. spotlight_ovation   — Studio spotlight sweep + animated SVG acclaim seal
 *   3. constellation_ripple — Expanding concentric PERMA+V light rings & star sparks
 *   4. alegria_cheer_card  — Animated studio portrait card with AlegrIA cheering
 *
 * Pure TypeScript (no DOM/asset imports) so it is 100% unit-testable via node:test.
 */

export type CelebrationVariant =
  | "confetti_burst"
  | "spotlight_ovation"
  | "constellation_ripple"
  | "alegria_cheer_card";

export type CelebrationMilestone =
  | "correct_answer"
  | "quiz_mastery"
  | "flashcards_mastery"
  | "mission_complete"
  | "neuro_insight"
  | "perma_practice";

export interface CelebrationTriggerInput {
  /** Optional explicit variant; if omitted, rotates smartly across the 4 effects */
  variant?: CelebrationVariant;
  /** Type of educational achievement that fired the celebration */
  milestone?: CelebrationMilestone;
  /** Short energetic headline (defaults based on variant/milestone) */
  title?: string;
  /** Concise encouraging educational subtitle */
  subtitle?: string;
  /** Optional XP label to display (e.g. "+25 XP") */
  xpLabel?: string;
  /** Optional pillar or lab tag (e.g. "Pilar E · Atenção Plena") */
  contextLabel?: string;
  /** Auto-dismiss duration in ms (default 2700ms) */
  durationMs?: number;
}

export interface CelebrationEventPayload {
  id: string;
  variant: CelebrationVariant;
  milestone: CelebrationMilestone;
  title: string;
  subtitle: string;
  xpLabel?: string;
  contextLabel?: string;
  durationMs: number;
  createdAt: number;
}

export interface ConfettiPieceSpec {
  id: number;
  leftPercent: number;
  delayMs: number;
  durationMs: number;
  sizePx: number;
  rotationDeg: number;
  driftX: number;
  color: string;
  shape: "rect" | "circle" | "diamond";
}

export interface StarSparkSpec {
  id: number;
  angleDeg: number;
  distancePx: number;
  sizePx: number;
  delayMs: number;
  color: string;
}

export const ALL_CELEBRATION_VARIANTS: readonly CelebrationVariant[] = [
  "confetti_burst",
  "spotlight_ovation",
  "constellation_ripple",
  "alegria_cheer_card",
] as const;

const VARIANT_DEFAULTS: Record<
  CelebrationVariant,
  { title: string; subtitle: string; badgeText: string }
> = {
  confetti_burst: {
    title: "Mandou muito bem!",
    subtitle: "Acerto científico registrado — seu cérebro acabou de fortalecer essa conexão.",
    badgeText: "Chuva de Reconhecimento",
  },
  spotlight_ovation: {
    title: "Domínio Científico!",
    subtitle: "Holofote ligado para você: precisão, curiosidade e evidência na prática.",
    badgeText: "Selo de Maestria",
  },
  constellation_ripple: {
    title: "Conexão Sináptica Ativada!",
    subtitle: "Onda de neuroaprendizagem concluída — conhecimento consolidado na memória.",
    badgeText: "Pulso PERMA+V",
  },
  alegria_cheer_card: {
    title: "Muito bem! Você acertou em cheio!",
    subtitle: "A AlegrIA está comemorando com você — cada passo consciente faz diferença.",
    badgeText: "Reconhecimento AlegrIA",
  },
};

const MILESTONE_PREFERRED_VARIANTS: Record<CelebrationMilestone, CelebrationVariant[]> = {
  correct_answer: [
    "confetti_burst",
    "alegria_cheer_card",
    "constellation_ripple",
    "spotlight_ovation",
  ],
  quiz_mastery: ["spotlight_ovation", "confetti_burst"],
  flashcards_mastery: ["constellation_ripple", "alegria_cheer_card"],
  mission_complete: ["alegria_cheer_card", "confetti_burst"],
  neuro_insight: ["constellation_ripple", "spotlight_ovation"],
  perma_practice: ["spotlight_ovation", "alegria_cheer_card", "confetti_burst"],
};

const CELEBRATION_COLORS = [
  "#0F766E", // teal primary
  "#D96B16", // warm terracotta amber
  "#F59E0B", // studio gold
  "#10B981", // emerald
  "#0EA5E9", // sky blue
  "#F43F5E", // coral rose
] as const;

let rotationCounter = 0;
let lastFiredAt = 0;
const listeners = new Set<(event: CelebrationEventPayload) => void>();

/**
 * Deterministically picks one of the 4 creative visual effects based on milestone
 * and invocation index so learners experience rich variety across right answers.
 */
export function selectCelebrationVariant(
  milestone: CelebrationMilestone = "correct_answer",
  stepIndex = 0,
): CelebrationVariant {
  const pool = MILESTONE_PREFERRED_VARIANTS[milestone] ?? ALL_CELEBRATION_VARIANTS;
  const safeIndex = Math.abs(Math.floor(stepIndex)) % pool.length;
  return pool[safeIndex] ?? "confetti_burst";
}

export function getCelebrationVariantMeta(variant: CelebrationVariant) {
  return VARIANT_DEFAULTS[variant];
}

/**
 * Generates deterministic geometric confetti specs (no Math.random() flakiness).
 */
export function generateConfettiPieces(count = 28, seed = 7): ConfettiPieceSpec[] {
  const safeCount = Math.max(8, Math.min(48, Math.round(count)));
  const shapes: ConfettiPieceSpec["shape"][] = ["rect", "circle", "diamond"];
  return Array.from({ length: safeCount }, (_, i) => {
    const hash = (i * 37 + seed * 19 + 11) % 97;
    const hash2 = (i * 53 + seed * 29 + 5) % 89;
    return {
      id: i,
      leftPercent: 6 + ((i * (88 / Math.max(1, safeCount - 1)) + (hash % 7) - 3) % 88),
      delayMs: (hash % 8) * 55,
      durationMs: 1450 + (hash2 % 6) * 180,
      sizePx: 7 + (hash % 6),
      rotationDeg: (hash2 * 13) % 360,
      driftX: ((hash % 11) - 5) * 14,
      color: CELEBRATION_COLORS[(i + seed) % CELEBRATION_COLORS.length],
      shape: shapes[i % shapes.length],
    };
  });
}

/**
 * Generates radial star sparks for the `constellation_ripple` effect.
 */
export function generateConstellationSparks(count = 12, seed = 3): StarSparkSpec[] {
  const safeCount = Math.max(6, Math.min(20, Math.round(count)));
  return Array.from({ length: safeCount }, (_, i) => ({
    id: i,
    angleDeg: Math.round((360 / safeCount) * i + ((i * 7 + seed) % 12)),
    distancePx: 68 + ((i * 19 + seed * 5) % 44),
    sizePx: 6 + ((i + seed) % 5),
    delayMs: (i % 4) * 70,
    color: CELEBRATION_COLORS[(i + seed) % CELEBRATION_COLORS.length],
  }));
}

export function buildCelebrationPayload(
  input: CelebrationTriggerInput = {},
  stepIndex?: number,
): CelebrationEventPayload {
  const milestone: CelebrationMilestone = input.milestone ?? "correct_answer";
  const resolvedStep = stepIndex ?? rotationCounter++;
  const variant = input.variant ?? selectCelebrationVariant(milestone, resolvedStep);
  const defaults = VARIANT_DEFAULTS[variant];
  const now = Date.now();
  return {
    id: `cel-${now}-${resolvedStep}`,
    variant,
    milestone,
    title: input.title?.trim() || defaults.title,
    subtitle: input.subtitle?.trim() || defaults.subtitle,
    xpLabel: input.xpLabel,
    contextLabel: input.contextLabel,
    durationMs: Math.max(1800, Math.min(4800, input.durationMs ?? 2800)),
    createdAt: now,
  };
}

/**
 * Fires a global celebration across the mounted <AcademyCelebrationOverlay />.
 * Includes a brief anti-spam throttle (180ms) unless forced by explicit milestone.
 */
export function triggerAcademyCelebration(
  input: CelebrationTriggerInput = {},
): CelebrationEventPayload | null {
  const now = Date.now();
  if (now - lastFiredAt < 180 && !input.variant) {
    return null;
  }
  lastFiredAt = now;
  const payload = buildCelebrationPayload(input);
  listeners.forEach((listener) => listener(payload));
  return payload;
}

export function subscribeAcademyCelebrations(
  listener: (event: CelebrationEventPayload) => void,
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Helper used only in deterministic unit tests */
export function resetCelebrationEngineForTests(): void {
  rotationCounter = 0;
  lastFiredAt = 0;
  listeners.clear();
}
