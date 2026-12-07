import type { AiToolId } from "@/lib/estudio-educador/educatorPromptEngine";

export interface AiToolBrandMeta {
  id: AiToolId;
  shortName: string;
  company: string;
  tagline: string;
  pasteTip: string;
  gradient: string;
  accentColor: string;
  badgeText: string;
}

export const AI_TOOL_BRAND_META: Record<AiToolId, AiToolBrandMeta> = {
  notebooklm: {
    id: "notebooklm",
    shortName: "NotebookLM",
    company: "Google",
    tagline: "Estudo com fontes & podcasts",
    pasteTip:
      "Crie um novo caderno, envie o Material-Base (.md) em Fontes e cole este prompt na caixa de chat.",
    gradient: "from-[#1A73E8] via-[#2563EB] to-[#0F766E]",
    accentColor: "#1A73E8",
    badgeText: "Caderno Inteligente",
  },
  gemini: {
    id: "gemini",
    shortName: "Google Gemini",
    company: "Google",
    tagline: "Planos de aula & ideias rápidas",
    pasteTip:
      "Abra uma nova conversa no Gemini, anexe o Material-Base (.md) se desejar e cole este prompt diretamente.",
    gradient: "from-[#4285F4] via-[#7C3AED] to-[#EC4899]",
    accentColor: "#4285F4",
    badgeText: "Assistente Criativo",
  },
  gamma: {
    id: "gamma",
    shortName: "Gamma",
    company: "Gamma.app",
    tagline: "Slides prontos em segundos",
    pasteTip:
      "Clique em 'Criar novo com IA' → 'Colar texto' no Gamma e cole este prompt para gerar os slides diagramados.",
    gradient: "from-[#6D28D9] via-[#9333EA] to-[#F59E0B]",
    accentColor: "#7C3AED",
    badgeText: "Melhor para Slides",
  },
  napkin: {
    id: "napkin",
    shortName: "Napkin AI",
    company: "Napkin",
    tagline: "Diagramas & mapas visuais",
    pasteTip:
      "Cole o texto gerado no editor do Napkin e clique no ícone de faísca ao lado do parágrafo para criar o diagrama.",
    gradient: "from-[#0EA5E9] via-[#0284C7] to-[#2DD4BF]",
    accentColor: "#0284C7",
    badgeText: "Melhor para Diagramas",
  },
  canva: {
    id: "canva",
    shortName: "Canva",
    company: "Canva Magic",
    tagline: "Cartazes, murais & livretos",
    pasteTip:
      "Abra um modelo de Cartaz ou Apresentação no Canva, acione o 'Texto Mágico' e cole este prompt para montar o layout.",
    gradient: "from-[#00C4CC] via-[#2563EB] to-[#7D2AE8]",
    accentColor: "#00C4CC",
    badgeText: "Melhor para Cartazes",
  },
  imagen_whisk: {
    id: "imagen_whisk",
    shortName: "Imagen / Whisk",
    company: "Google Labs",
    tagline: "Ilustrações & fotos para aulas",
    pasteTip:
      "Abra o Whisk ou Imagen, cole a descrição da cena deste prompt no campo de criação e gere imagens em alta resolução.",
    gradient: "from-[#EA4335] via-[#FBBC04] to-[#34A853]",
    accentColor: "#EA4335",
    badgeText: "Melhor para Imagens",
  },
  perplexity: {
    id: "perplexity",
    shortName: "Perplexity",
    company: "Perplexity AI",
    tagline: "Pesquisa com fontes citadas",
    pasteTip:
      "Cole este prompt na barra de pesquisa do Perplexity para receber um resumo atualizado com links de estudos reais.",
    gradient: "from-[#0F172A] via-[#155E75] to-[#20B8CD]",
    accentColor: "#20B8CD",
    badgeText: "Pesquisa com Fontes",
  },
  elevenlabs: {
    id: "elevenlabs",
    shortName: "ElevenLabs",
    company: "ElevenLabs",
    tagline: "Narração & áudio realista",
    pasteTip:
      "Acesse 'Text to Speech' no ElevenLabs, escolha uma voz em português acolhedora e cole o roteiro falado deste prompt.",
    gradient: "from-[#18181B] via-[#3F3F46] to-[#0F766E]",
    accentColor: "#18181B",
    badgeText: "Melhor para Áudio",
  },
  suno: {
    id: "suno",
    shortName: "Suno AI",
    company: "Suno",
    tagline: "Músicas & trilhas de foco",
    pasteTip:
      "Clique em 'Create' no Suno, ative o modo 'Custom' se quiser usar a letra sugerida e cole este prompt para gerar a música.",
    gradient: "from-[#D946EF] via-[#F97316] to-[#FACC15]",
    accentColor: "#F97316",
    badgeText: "Melhor para Música",
  },
  mentimeter: {
    id: "mentimeter",
    shortName: "Mentimeter",
    company: "Mentimeter / Kahoot",
    tagline: "Enquetes & nuvens ao vivo",
    pasteTip:
      "Crie uma nova apresentação interativa no Mentimeter ou Kahoot! e use as perguntas geradas por este prompt com QR Code.",
    gradient: "from-[#1D4ED8] via-[#4F46E5] to-[#EC4899]",
    accentColor: "#1D4ED8",
    badgeText: "Dinâmica ao Vivo",
  },
};

export function inferToolIdFromName(name: string): AiToolId {
  const lower = name.toLowerCase();
  if (lower.includes("notebook")) return "notebooklm";
  if (lower.includes("gemini")) return "gemini";
  if (lower.includes("gamma")) return "gamma";
  if (lower.includes("napkin")) return "napkin";
  if (lower.includes("canva")) return "canva";
  if (lower.includes("imagen") || lower.includes("whisk")) return "imagen_whisk";
  if (lower.includes("perplexity")) return "perplexity";
  if (lower.includes("eleven")) return "elevenlabs";
  if (lower.includes("suno")) return "suno";
  return "mentimeter";
}
