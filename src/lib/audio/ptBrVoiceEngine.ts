/**
 * Motor Unificado de Voz PT-BR (Áudio de Estúdio em Cache + Fallback Local Natural e Envolvente)
 *
 * Garante:
 * 1. Consumo limpo do endpoint /api/wellbeing-reel/* (checando Content-Type audio/*,
 *    sem erros 429/503 quando o limite diário de TTS entra em cooldown);
 * 2. Fallback vocal local em PT-BR com seleção priorizada de vozes naturais brasileiras,
 *    cadência envolvente e participativa (nunca em câmera lenta) e segmentação por frases
 *    para evitar o congelamento do Web Speech API no Chrome.
 */

export interface LivelySpeechHandle {
  cancel: () => void;
}

export interface LivelySpeechOptions {
  /** Velocidade base do player (1 ou 1.25). Aplicamos leve energia natural sobre ela. */
  rate?: number;
  /** Callback opcional de progresso aproximado 0..1 entre frases */
  onProgress?: (fraction: number) => void;
  /** Disparado ao concluir todas as frases sem cancelamento */
  onEnd?: () => void;
  /** Disparado se o navegador não suportar speechSynthesis */
  onUnavailable?: () => void;
}

let activeSessionToken = 0;

export function stopLivelyPtBrSpeech(): void {
  activeSessionToken += 1;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignora erro de cancelamento em iframes restritos
    }
  }
}

function splitIntoNaturalSentences(rawText: string): string[] {
  const cleaned = rawText
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return [];

  const parts = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return parts.length > 0 ? parts : [cleaned];
}

function scorePtBrVoice(voice: SpeechSynthesisVoice): number {
  const lang = (voice.lang || "").toLowerCase();
  const name = (voice.name || "").toLowerCase();

  let score = 0;
  if (lang === "pt-br" || lang === "pt_br") {
    score += 100;
  } else if (lang.startsWith("pt")) {
    score += 45;
  } else {
    return -100;
  }

  // Preferir vozes neurais/naturais calorosas em português do Brasil
  if (name.includes("google") && (name.includes("brasil") || lang.includes("br"))) score += 60;
  if (name.includes("francisca") || name.includes("thalita") || name.includes("brenda")) score += 55;
  if (name.includes("natural") || name.includes("online") || name.includes("neural")) score += 45;
  if (name.includes("luciana") || name.includes("fernanda") || name.includes("vitória") || name.includes("vitoria")) {
    score += 40;
  }
  if (name.includes("maria") || name.includes("camila")) score += 30;
  if (name.includes("espeak") || name.includes("compact")) score -= 40;

  return score;
}

function resolveBestPtBrVoice(): Promise<SpeechSynthesisVoice | null> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return Promise.resolve(null);
  }

  const pick = (voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
    let best: SpeechSynthesisVoice | null = null;
    let bestScore = -1;
    for (const v of voices) {
      const s = scorePtBrVoice(v);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    return best;
  };

  const immediate = window.speechSynthesis.getVoices();
  if (immediate.length > 0) {
    return Promise.resolve(pick(immediate));
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener?.("voiceschanged", onVoices);
      resolve(pick(window.speechSynthesis.getVoices()));
    };
    const onVoices = () => finish();
    window.speechSynthesis.addEventListener?.("voiceschanged", onVoices);
    window.setTimeout(finish, 380);
  });
}

/**
 * Fala um texto em Português do Brasil com tom caloroso, motivador e fluente
 * (nunca em câmera lenta), dividindo por frases para estabilidade total.
 */
export function speakLivelyPtBr(
  text: string,
  options: LivelySpeechOptions = {},
): LivelySpeechHandle {
  const token = ++activeSessionToken;

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    options.onUnavailable?.();
    return { cancel: () => undefined };
  }

  const sentences = splitIntoNaturalSentences(text);
  if (sentences.length === 0) {
    options.onEnd?.();
    return { cancel: () => undefined };
  }

  const baseRate = options.rate ?? 1;
  // Cadência animada e envolvente (1.13x padrão em 1x) para nunca soar arrastado
  const naturalRate = Math.min(1.42, Math.max(1.08, baseRate * 1.13));
  const naturalPitch = 1.06;

  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }

  void resolveBestPtBrVoice().then((bestVoice) => {
    if (token !== activeSessionToken) return;

    let idx = 0;

    const speakNext = () => {
      if (token !== activeSessionToken) return;
      if (idx >= sentences.length) {
        options.onProgress?.(1);
        options.onEnd?.();
        return;
      }

      const sentence = sentences[idx];
      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = "pt-BR";
      utterance.rate = naturalRate;
      utterance.pitch = naturalPitch;
      utterance.volume = 1;
      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      const sentenceStartFrac = idx / sentences.length;
      options.onProgress?.(sentenceStartFrac);

      utterance.onend = () => {
        if (token !== activeSessionToken) return;
        idx += 1;
        options.onProgress?.(Math.min(0.98, idx / sentences.length));
        speakNext();
      };

      utterance.onerror = () => {
        if (token !== activeSessionToken) return;
        // Continua suavemente para a próxima frase ou conclui sem travar o player
        idx += 1;
        if (idx < sentences.length) {
          speakNext();
        }
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        options.onUnavailable?.();
      }
    };

    speakNext();
  });

  return {
    cancel: () => {
      if (token === activeSessionToken) {
        stopLivelyPtBrSpeech();
      }
    },
  };
}

/**
 * Busca um áudio WAV de estúdio em cache no servidor.
 * Se o servidor responder 200 JSON `{ fallbackSpeech: true }` (ex.: cooldown de cota),
 * retorna `null` silenciosamente — zero erros 429/503 no console do navegador.
 */
export async function fetchStudioWavOrFallback(endpointUrl: string): Promise<string | null> {
  try {
    const response = await fetch(endpointUrl);
    if (!response.ok) return null;

    const contentType = (response.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("audio/")) {
      return null;
    }

    const blob = await response.blob();
    if (blob.size < 1024) return null;
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}
