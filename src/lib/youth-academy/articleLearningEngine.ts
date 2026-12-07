import {
  type BodyPartId,
  type Sensation,
  type SomaticEmotionLevel,
} from "./interactiveArticlesData";

export const BODY_PART_IDS: BodyPartId[] = [
  "HEAD",
  "CHEST",
  "ARMS",
  "HANDS",
  "STOMACH",
  "LEGS",
  "FEET",
];

/**
 * Computes somatic body-mapping agreement score (0–100) comparing user's painted
 * regions against the Nummenmaa et al. (2014) consensus simplified map.
 */
export function evaluateSomaticMap(
  userMap: Record<BodyPartId, Sensation>,
  level: SomaticEmotionLevel,
): { accuracyPercent: number; matchedParts: BodyPartId[]; mismatchedParts: BodyPartId[] } {
  const matchedParts: BodyPartId[] = [];
  const mismatchedParts: BodyPartId[] = [];

  for (const part of BODY_PART_IDS) {
    if (userMap[part] === level.scientificMap[part]) {
      matchedParts.push(part);
    } else {
      mismatchedParts.push(part);
    }
  }

  const accuracyPercent = Math.round((matchedParts.length / BODY_PART_IDS.length) * 100);
  return { accuracyPercent, matchedParts, mismatchedParts };
}

/**
 * Evaluates cognitive/optical illusion calibration error.
 * Target reference value = 100 (e.g., 100px circle or 100% line length).
 */
export function evaluateIllusionCalibration(
  userValue: number,
  trueTarget = 100,
): {
  errorPercent: number;
  direction: "under" | "over" | "exact";
  insight: string;
} {
  const diff = userValue - trueTarget;
  const errorPercent = Math.round((Math.abs(diff) / trueTarget) * 100);
  const direction = diff < -2 ? "under" : diff > 2 ? "over" : "exact";

  if (direction === "exact") {
    return {
      errorPercent,
      direction,
      insight:
        "Precisão impressionante! Você resistiu à pista visual enganosa — mas perceba o esforço consciente que foi necessário para vencer a intuição automática.",
    };
  }
  return {
    errorPercent,
    direction,
    insight: `Sua intuição desviou ${errorPercent}% (${
      direction === "over" ? "para mais" : "para menos"
    }) por causa do contexto ao redor. Na vida real, pontos de referência nas redes sociais provocam a mesma distorção silenciosa.`,
  };
}

export interface HarvardSimulationInput {
  relationshipsFocus: number; // 0-100
  statusFocus: number; // 0-100
  healthFocus: number; // 0-100
}

export interface HarvardAgePoint {
  age: number;
  wellbeing: number;
  cognitiveHealth: number;
  lonelinessRisk: number;
}

/**
 * Deterministic 85-year longitudinal educational trajectory inspired by the
 * Harvard Study of Adult Development (Waldinger & Schulz, 2023).
 */
export function simulateHarvardTrajectory(
  input: HarvardSimulationInput,
): {
  points: HarvardAgePoint[];
  finalWellbeingAt85: number;
  summaryTitle: string;
  summaryText: string;
} {
  const total = Math.max(1, input.relationshipsFocus + input.statusFocus + input.healthFocus);
  const relShare = input.relationshipsFocus / total;
  const statusShare = input.statusFocus / total;
  const healthShare = input.healthFocus / total;

  const ages = [20, 30, 40, 50, 60, 70, 80, 85];
  const points: HarvardAgePoint[] = ages.map((age) => {
    const t = (age - 20) / 65; // 0 at age 20 -> 1 at age 85
    // Early status gives a short bump around 25-35, then plateaus/decays without bonds
    const earlyStatusLift = statusShare * 18 * Math.exp(-Math.pow((t - 0.18) / 0.28, 2));
    const bondCompound = relShare * (34 + 52 * t);
    const healthCompound = healthShare * (22 + 34 * t);
    const baseline = 36 - 10 * t;

    const wellbeing = Math.max(
      18,
      Math.min(96, Math.round(baseline + bondCompound + healthCompound * 0.55 + earlyStatusLift)),
    );
    const cognitiveHealth = Math.max(
      24,
      Math.min(95, Math.round(45 - 16 * t + relShare * 36 * t + healthShare * 44 * t + 18 * healthShare)),
    );
    const lonelinessRisk = Math.max(
      8,
      Math.min(92, Math.round(78 - relShare * 72 + statusShare * 18 * t)),
    );
    return { age, wellbeing, cognitiveHealth, lonelinessRisk };
  });

  const finalWellbeingAt85 = points[points.length - 1].wellbeing;
  let summaryTitle = "Equilíbrio Sustentável";
  let summaryText =
    "Combinar vínculos reais com cuidado corporal protege tanto o humor quanto a saúde cognitiva ao longo das décadas.";

  if (relShare >= 0.45) {
    summaryTitle = "Trajetória Protegida por Vínculos";
    summaryText =
      "Investir cedo em relações confiáveis criou um efeito composto: aos 80+, sua reserva emocional e cognitiva permanece elevada.";
  } else if (statusShare >= 0.55) {
    summaryTitle = "Armadilha do Status Isolado";
    summaryText =
      "O foco excessivo em status gera picos curtos na juventude, mas aumenta o risco de solidão crônica e desgaste após os 50 anos.";
  }

  return { points, finalWellbeingAt85, summaryTitle, summaryText };
}

/**
 * Christakis & Fowler (2008) 3-degrees social contagion educational model.
 * Computes estimated reach across 1st, 2nd, and 3rd degree social circles.
 */
export function simulateSocialContagion(
  closeFriends: number,
  inPersonFrequency: number, // 1..5
): {
  degree1Boost: number;
  degree2Boost: number;
  degree3Boost: number;
  estimatedPeopleTouched: number;
} {
  const clampedFriends = Math.max(1, Math.min(8, Math.round(closeFriends)));
  const clampedFreq = Math.max(1, Math.min(5, Math.round(inPersonFrequency)));
  const proximityFactor = 0.65 + clampedFreq * 0.1; // 0.75..1.15

  const degree1Boost = Math.round(15 * proximityFactor);
  const degree2Boost = Math.round(10 * proximityFactor);
  const degree3Boost = Math.round(6 * proximityFactor);

  // Conservative non-overlapping social reach estimate
  const estimatedPeopleTouched = Math.round(
    clampedFriends + clampedFriends * 2.4 + clampedFriends * 3.8,
  );

  return {
    degree1Boost,
    degree2Boost,
    degree3Boost,
    estimatedPeopleTouched,
  };
}

export interface HedonicPoint {
  week: number;
  material: number;
  experiential: number;
}

/**
 * Generates 0..16 week hedonic adaptation comparison curve:
 * Material purchase (fast decay) vs Shared experience + Savoring (sustained elevation).
 */
export function simulateHedonicCurve(
  savoringLevel: number, // 0..100
  sharedWithOthers: boolean,
): {
  points: HedonicPoint[];
  week16Advantage: number;
} {
  const s = Math.max(0, Math.min(100, savoringLevel)) / 100;
  const socialBonus = sharedWithOthers ? 11 : 0;
  const points: HedonicPoint[] = [];

  for (let week = 0; week <= 16; week += 2) {
    // Material: sharp initial spike (88), rapid adaptation back toward baseline 48
    const material = Math.round(48 + 40 * Math.exp(-0.32 * week));
    // Experiential + Savoring: builds anticipation, slower decay, memory glow
    const decayRate = Math.max(0.03, 0.12 - s * 0.075);
    const experiential = Math.min(
      95,
      Math.round(54 + socialBonus + (24 + s * 14) * Math.exp(-decayRate * week)),
    );
    points.push({ week, material, experiential });
  }

  const last = points[points.length - 1];
  return {
    points,
    week16Advantage: last.experiential - last.material,
  };
}

/**
 * Mind-wandering vs mindful presence educational estimator (Killingsworth & Gilbert, 2010).
 */
export function simulateMindWandering(
  digitalInterruptionsPerHour: number, // 0..20
  mindfulAnchorMinutes: number, // 0..15
): {
  estimatedWanderingPercent: number;
  presenceMoodIndex: number;
  stateLabel: string;
} {
  const intr = Math.max(0, Math.min(20, digitalInterruptionsPerHour));
  const anchor = Math.max(0, Math.min(15, mindfulAnchorMinutes));

  const rawWandering = 46.9 + (intr - 6) * 1.9 - anchor * 1.5;
  const estimatedWanderingPercent = Math.max(18, Math.min(78, Math.round(rawWandering)));
  const presenceMoodIndex = Math.max(
    28,
    Math.min(94, Math.round(100 - estimatedWanderingPercent * 0.82 + anchor * 0.9)),
  );

  const stateLabel =
    estimatedWanderingPercent <= 34
      ? "Presença Ancorada (alto foco e clareza)"
      : estimatedWanderingPercent <= 52
        ? "Atenção Oscilante (média populacional)"
        : "Piloto Automático Intenso (alta fragmentação)";

  return { estimatedWanderingPercent, presenceMoodIndex, stateLabel };
}

export interface WoopConfig {
  clearWish: boolean;
  visualizedOutcome: boolean;
  namedObstacle: boolean;
  ifThenPlan: boolean;
  environmentNudge: boolean;
}

/**
 * Estimates 21-day habit follow-through probability based on Oettingen (2014)
 * and Gollwitzer & Sheeran (2006) meta-analysis of implementation intentions.
 */
export function simulateWoopSuccess(config: WoopConfig): {
  probabilityPercent: number;
  stageLabel: string;
  missingHint: string;
} {
  let prob = 18;
  if (config.clearWish) prob += 10;
  if (config.visualizedOutcome) prob += 8;
  if (config.namedObstacle) prob += 18;
  if (config.ifThenPlan) prob += 24;
  if (config.environmentNudge) prob += 14;

  const probabilityPercent = Math.min(92, prob);

  let stageLabel = "Desejo Vago";
  if (probabilityPercent >= 80) stageLabel = "Arquitetura WOOP Completa";
  else if (probabilityPercent >= 56) stageLabel = "Plano em Construção";
  else if (probabilityPercent >= 34) stageLabel = "Apenas Pensamento Positivo";

  let missingHint = "Excelente! Todas as camadas de execução comportamental estão ativas.";
  if (!config.namedObstacle) {
    missingHint = "Falta nomear o obstáculo interno: sem isso, a mente trava no primeiro imprevisto.";
  } else if (!config.ifThenPlan) {
    missingHint = "Ative o plano SE-ENTÃO para criar um atalho automático no momento do gatilho.";
  } else if (!config.environmentNudge) {
    missingHint = "Ajustar o ambiente (ex.: afastar o celular) economiza força de vontade diária.";
  }

  return { probabilityPercent, stageLabel, missingHint };
}
