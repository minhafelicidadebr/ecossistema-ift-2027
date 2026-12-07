/**
 * Engenharia de Acessibilidade PT-BR para Vídeos Incorporados do YouTube
 *
 * 100% isomórfico (zero DOM):
 * - Gera URLs de embed padronizadas com legenda em Português pré-solicitada
 *   (`cc_load_policy=1`, `cc_lang_pref=pt`, `hl=pt`, `controls=1`, `enablejsapi=1`).
 * - Gera comandos oficiais `postMessage` da YouTube IFrame API para ativar o módulo
 *   de legendas em `pt` assim que o player estiver pronto.
 * - Ranqueia vozes `pt-BR` para narração guiada do resumo pedagógico em português.
 */

export interface YouTubeEmbedOptions {
  readonly origin?: string;
  readonly useNoCookie?: boolean;
  readonly autoplay?: boolean;
}

export interface SimpleSpeechVoice {
  readonly name: string;
  readonly lang: string;
  readonly localService?: boolean;
  readonly default?: boolean;
}

export const YOUTUBE_PTBR_CAPABILITIES = {
  canForceCaptionsViaEmbedParams: true,
  canForceAiAudioDubbingViaEmbed: false,
  canForceAutoTranslateViaApi: false,
  reasonSummaryPtBr:
    "A API oficial de embed do YouTube permite solicitar interface e legendas em Português automaticamente (hl=pt, cc_lang_pref=pt, cc_load_policy=1), mas não permite forçar faixas de dublagem por IA ou tradução automática em vídeos de canais terceiros — isso depende das configurações do canal original e da conta do espectador.",
} as const;

export function sanitizeYouTubeVideoId(rawId: string): string {
  return rawId.trim().replace(/[^a-zA-Z0-9_-]/g, "");
}

/**
 * Constrói a URL de embed com configuração máxima de legendas e interface em Português.
 */
export function buildPortugueseYouTubeEmbedUrl(
  youtubeId: string,
  options: YouTubeEmbedOptions = {}
): string {
  const safeId = sanitizeYouTubeVideoId(youtubeId);
  const host = options.useNoCookie
    ? "https://www.youtube-nocookie.com"
    : "https://www.youtube.com";

  const params = new URLSearchParams({
    cc_load_policy: "1",
    cc_lang_pref: "pt",
    hl: "pt",
    controls: "1",
    rel: "0",
    modestbranding: "1",
    enablejsapi: "1",
  });

  if (options.autoplay) {
    params.set("autoplay", "1");
  }

  if (options.origin && /^https?:\/\//i.test(options.origin)) {
    params.set("origin", options.origin);
  }

  return `${host}/embed/${safeId}?${params.toString()}`;
}

export function buildPortugueseYouTubeWatchUrl(youtubeId: string): string {
  const safeId = sanitizeYouTubeVideoId(youtubeId);
  return `https://www.youtube.com/watch?v=${safeId}&hl=pt&cc_load_policy=1&cc_lang_pref=pt`;
}

/**
 * Comandos oficiais da YouTube IFrame Player API enviados via postMessage
 * para carregar o módulo de legendas e selecionar a faixa em Português quando existente.
 */
export function buildYouTubeCaptionCommands(): readonly string[] {
  return [
    JSON.stringify({ event: "listening" }),
    JSON.stringify({
      event: "command",
      func: "loadModule",
      args: ["captions"],
    }),
    JSON.stringify({
      event: "command",
      func: "setOption",
      args: ["captions", "track", { languageCode: "pt" }],
    }),
    JSON.stringify({
      event: "command",
      func: "setOption",
      args: ["cc", "track", { languageCode: "pt" }],
    }),
    JSON.stringify({
      event: "command",
      func: "setOption",
      args: ["captions", "reload", true],
    }),
  ];
}

/**
 * Seleciona deterministicamente a voz PT-BR mais natural disponível no navegador.
 */
export function selectBestPortugueseVoiceName(
  voices: readonly SimpleSpeechVoice[]
): string | null {
  if (!voices.length) return null;

  const scoreVoice = (v: SimpleSpeechVoice): number => {
    const lang = v.lang.toLowerCase();
    const name = v.name.toLowerCase();
    let score = 0;

    if (lang === "pt-br" || lang === "pt_br") {
      score += 100;
    } else if (lang.startsWith("pt")) {
      score += 60;
    } else {
      return -1;
    }

    if (name.includes("natural") || name.includes("neural") || name.includes("online")) {
      score += 35;
    }
    if (name.includes("google") && (lang.includes("br") || name.includes("brasil"))) {
      score += 30;
    }
    if (
      name.includes("francisca") ||
      name.includes("thalita") ||
      name.includes("luciana") ||
      name.includes("maria") ||
      name.includes("antonio")
    ) {
      score += 22;
    }
    if (v.default) {
      score += 5;
    }

    return score;
  };

  let bestName: string | null = null;
  let bestScore = -1;

  for (const voice of voices) {
    const score = scoreVoice(voice);
    if (score > bestScore) {
      bestScore = score;
      bestName = voice.name;
    }
  }

  return bestScore >= 0 ? bestName : null;
}
