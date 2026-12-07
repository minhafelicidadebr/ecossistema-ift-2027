import type { PermaDimension } from "../perma-assessment.ts";
import type { TedPermaTalk } from "../../data/tedPermaCatalog.ts";

export interface TedFilterOptions {
  pillar?: PermaDimension | "ALL";
  lote?: number | "ALL";
  ods?: number | "ALL";
  query?: string;
  onlyCompleted?: boolean;
  completedIds?: string[];
}

export interface TedEcosystemStats {
  total: number;
  completedCount: number;
  completionPercent: number;
  byPillar: Record<PermaDimension, { total: number; completed: number }>;
  byLote: Record<number, { total: number; completed: number }>;
}

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export interface TedProviderMeta {
  providerLabel: string;
  externalLinkLabel: string;
  transcriptLinkLabel: string;
  subtitleHint: string;
  isYoutubeTedx: boolean;
}

export function buildTedSubtitleUrls(slug: string): {
  directUrl: string;
  embedUrl: string;
  transcriptUrl: string;
} {
  const safeSlug = slug.trim().replace(/^\/+|\/+$/g, "");
  return {
    directUrl: `https://www.ted.com/talks/${safeSlug}`,
    embedUrl: `https://embed.ted.com/talks/lang/pt-br/${safeSlug}`,
    transcriptUrl: `https://www.ted.com/talks/${safeSlug}/transcript?language=pt-br`,
  };
}

export function buildYouTubeTedxUrls(videoId: string): {
  directUrl: string;
  embedUrl: string;
  transcriptUrl: string;
  thumbnailUrl: string;
  fallbackThumbnailUrl: string;
} {
  const safeId = videoId.trim();
  return {
    directUrl: `https://www.youtube.com/watch?v=${safeId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${safeId}?hl=pt&cc_lang_pref=pt&cc_load_policy=1&rel=0`,
    transcriptUrl: `https://www.youtube.com/watch?v=${safeId}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${safeId}/maxresdefault.jpg`,
    fallbackThumbnailUrl: `https://i.ytimg.com/vi/${safeId}/hqdefault.jpg`,
  };
}

export function getTedProviderMeta(talk: TedPermaTalk): TedProviderMeta {
  if (talk.videoProvider === "youtube") {
    return {
      providerLabel: "TEDx Oficial · YouTube",
      externalLinkLabel: "TEDx no YouTube",
      transcriptLinkLabel: "Assistir & Legendas",
      subtitleHint:
        "Legendas em português ativadas automaticamente (ícone CC no player se quiser alternar o idioma).",
      isYoutubeTedx: true,
    };
  }
  return {
    providerLabel: "TED Oficial · PT-BR",
    externalLinkLabel: "TED.com",
    transcriptLinkLabel: "Transcrição PT-BR",
    subtitleHint:
      "Player oficial TED configurado em português (PT-BR). Use o ícone de legendas no player para ajustar.",
    isYoutubeTedx: false,
  };
}

export function getTedAdjacentTalks(
  talks: TedPermaTalk[],
  activeTalkId: string,
): { prev: TedPermaTalk | null; next: TedPermaTalk | null; index: number; total: number } {
  const index = talks.findIndex((t) => t.id === activeTalkId);
  if (index === -1) {
    return { prev: null, next: null, index: -1, total: talks.length };
  }
  return {
    prev: index > 0 ? talks[index - 1] : null,
    next: index < talks.length - 1 ? talks[index + 1] : null,
    index,
    total: talks.length,
  };
}

export function filterTedTalks(
  talks: TedPermaTalk[],
  options: TedFilterOptions = {},
): TedPermaTalk[] {
  const {
    pillar = "ALL",
    lote = "ALL",
    ods = "ALL",
    query = "",
    onlyCompleted = false,
    completedIds = [],
  } = options;

  const q = normalizeSearch(query);
  const completedSet = new Set(completedIds);

  return talks.filter((talk) => {
    if (pillar !== "ALL" && !talk.permaPillars.includes(pillar)) {
      return false;
    }
    if (lote !== "ALL" && talk.lote !== lote) {
      return false;
    }
    if (ods !== "ALL" && !talk.odsNumbers.includes(ods)) {
      return false;
    }
    if (onlyCompleted && !completedSet.has(talk.id)) {
      return false;
    }
    if (q) {
      const haystack = normalizeSearch(
        [
          talk.code,
          talk.titlePt,
          talk.titleOriginal,
          talk.speaker,
          String(talk.year),
          talk.thesis,
          talk.fibDomain,
          talk.odsLabel,
          talk.permaLabel,
          ...talk.insights,
        ].join(" "),
      );
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

export function getTedTalksForPillar(
  talks: TedPermaTalk[],
  pillar: PermaDimension,
  limit = 3,
): TedPermaTalk[] {
  const matched = talks.filter((t) => t.permaPillars.includes(pillar));
  // Prefer talks where the pillar is primary (index 0)
  const sorted = [...matched].sort((a, b) => {
    const aPrimary = a.permaPillars[0] === pillar ? 0 : 1;
    const bPrimary = b.permaPillars[0] === pillar ? 0 : 1;
    if (aPrimary !== bPrimary) return aPrimary - bPrimary;
    return a.order - b.order;
  });
  return sorted.slice(0, Math.max(1, limit));
}

export function extractUniqueOdsNumbers(talks: TedPermaTalk[]): number[] {
  const set = new Set<number>();
  for (const t of talks) {
    for (const num of t.odsNumbers) {
      set.add(num);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

export function computeTedEcosystemStats(
  talks: TedPermaTalk[],
  completedIds: string[],
): TedEcosystemStats {
  const completedSet = new Set(completedIds);
  const pillars: PermaDimension[] = ["P", "E", "R", "M", "A", "V"];
  const byPillar = {} as Record<PermaDimension, { total: number; completed: number }>;
  for (const p of pillars) {
    byPillar[p] = { total: 0, completed: 0 };
  }

  const byLote: Record<number, { total: number; completed: number }> = {};
  let completedCount = 0;

  for (const talk of talks) {
    const done = completedSet.has(talk.id);
    if (done) completedCount += 1;

    for (const p of talk.permaPillars) {
      byPillar[p].total += 1;
      if (done) byPillar[p].completed += 1;
    }

    if (!byLote[talk.lote]) {
      byLote[talk.lote] = { total: 0, completed: 0 };
    }
    byLote[talk.lote].total += 1;
    if (done) byLote[talk.lote].completed += 1;
  }

  const total = talks.length;
  return {
    total,
    completedCount,
    completionPercent: total > 0 ? Math.round((completedCount / total) * 100) : 0,
    byPillar,
    byLote,
  };
}

export function buildTedAlegriaPrompt(talk: TedPermaTalk): string {
  return `Estou assistindo à palestra [${talk.code}] "${talk.titlePt}" de ${talk.speaker} (${talk.year}), conectada aos pilares PERMA+V (${talk.permaPillars.join(", ")}), domínio FIB "${talk.fibDomain}" e ${talk.odsLabel}. A tese central é: ${talk.thesis} Pode me ajudar a conectar essa descoberta científica à minha rotina real com 1 micro-experimento prático de 5 minutos?`;
}

export function searchTedTalksForAlegria(
  talks: TedPermaTalk[],
  userMessage: string,
  limit = 2,
): TedPermaTalk[] {
  const norm = normalizeSearch(userMessage);
  if (!norm || norm.length < 3) return [];

  const tokens = norm.split(/\s+/).filter((w) => w.length >= 4);
  const scored: Array<{ talk: TedPermaTalk; score: number }> = [];

  for (const talk of talks) {
    let score = 0;
    const codeNorm = normalizeSearch(talk.code);
    const speakerNorm = normalizeSearch(talk.speaker);
    const titleNorm = normalizeSearch(`${talk.titlePt} ${talk.titleOriginal}`);
    const bodyNorm = normalizeSearch(
      `${talk.thesis} ${talk.insights.join(" ")} ${talk.permaLabel} ${talk.fibDomain}`,
    );

    if (norm.includes(codeNorm)) score += 30;
    if (speakerNorm.length >= 4 && norm.includes(speakerNorm)) score += 25;
    // Also check last name match for famous speakers (e.g. "seligman", "waldinger", "kahneman", "fogg")
    const speakerParts = speakerNorm.split(/\s+/).filter((p) => p.length >= 4);
    for (const part of speakerParts) {
      if (norm.includes(part)) score += 12;
    }

    for (const tok of tokens) {
      if (titleNorm.includes(tok)) score += 6;
      else if (bodyNorm.includes(tok)) score += 2;
    }

    if (score >= 8) {
      scored.push({ talk, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.talk);
}
