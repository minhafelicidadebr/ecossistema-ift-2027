import {
  Brain,
  CalendarCheck,
  Compass,
  FlaskConical,
  Heart,
  Network,
  Sparkles,
  Thermometer,
  Wind,
  type LucideIcon,
} from "lucide-react";

import heroBreathing from "@/assets/images/lab_hero_breathing_1795478883598.jpg";
import heroLifewheel from "@/assets/images/lab_hero_lifewheel_1795478884256.jpg";
import heroGratitude from "@/assets/images/lab_hero_gratitude_1795478883730.jpg";
import heroMemory from "@/assets/images/lab_hero_memory_1795478883088.jpg";
import heroMindmap from "@/assets/images/lab_hero_mindmap_1795478882916.jpg";
import heroEmotions from "@/assets/images/lab_hero_emotions_1795478907436.jpg";
import heroChallenge21 from "@/assets/images/lab_hero_challenge21_1795478908628.jpg";
import heroHypothesis from "@/assets/images/lab_hero_hypothesis_1795478906828.jpg";
import heroMissions from "@/assets/images/lab_hero_missions_1795478907940.jpg";

export interface LabToolExperienceConfig {
  readonly id: string;
  readonly icon: LucideIcon;
  readonly heroImage: string;
  readonly heroAlt: string;
  readonly permaPillar: string;
  readonly durationLabel: string;
  readonly evidenceLevel: "N1" | "N2";
  readonly scienceReference: string;
  readonly paaGuardrailPtBr: string;
  readonly alegriaDefaultPrompt: string;
}

export const LAB_HERO_REGISTRY: Record<string, LabToolExperienceConfig> = {
  breathing: {
    id: "breathing",
    icon: Wind,
    heroImage: heroBreathing,
    heroAlt: "Retrato cinematográfico em respiração serena sob luz dourada de estúdio",
    permaPillar: "V · Vitalidade",
    durationLabel: "2–5 min",
    evidenceLevel: "N1",
    scienceReference:
      "Balban, Huberman & Spiegel (2023, Cell Reports Medicine); Zaccaro et al. (2018); Ma et al. (2017).",
    paaGuardrailPtBr:
      "Nota científica: exercícios respiratórios lentos e o suspiro fisiológico modulam o sistema nervoso autônomo em adultos saudáveis, mas não substituem atendimento médico ou psicoterapêutico em quadros clínicos de ansiedade ou transtornos respiratórios.",
    alegriaDefaultPrompt:
      "AlegrIA, explique como escolher entre o Suspiro Fisiológico, o 4-7-8 e o Box Breathing conforme o nível de estresse no dia a dia.",
  },
  lifewheel: {
    id: "lifewheel",
    icon: Compass,
    heroImage: heroLifewheel,
    heroAlt: "Astrolábio contemporâneo em latão e cristal óptico sob iluminação cinematográfica",
    permaPillar: "PERMA+V Integral",
    durationLabel: "3–5 min",
    evidenceLevel: "N2",
    scienceReference:
      "Seligman (2011, Flourish); Butler & Kern (2016, PERMA-Profiler); VanderWeele (2017, PNAS).",
    paaGuardrailPtBr:
      "Nota científica: a Roda da Vida PERMA+V é um instrumento educativo de auto-observação longitudinal. Não constitui avaliação psicométrica clínica nem diagnóstico de saúde mental.",
    alegriaDefaultPrompt:
      "AlegrIA, me ajude a interpretar minha Roda da Vida PERMA+V e definir uma micro-ação realista para minha dimensão prioritária.",
  },
  gratitude: {
    id: "gratitude",
    icon: Heart,
    heroImage: heroGratitude,
    heroAlt: "Mãos escrevendo com caneta-tinteiro em diário de papel algodão sob luz quente",
    permaPillar: "P · Emoções Positivas",
    durationLabel: "3–6 min",
    evidenceLevel: "N1",
    scienceReference:
      "Seligman et al. (2005, American Psychologist); Emmons & McCullough (2003); Davis et al. (2016, meta-análise).",
    paaGuardrailPtBr:
      "Nota científica: práticas de gratidão específicas (fato concreto + porquê causal) apresentam efeitos pequenos a moderados consistentes em ensaios controlados, sem exigir positividade tóxica nem negação de emoções difíceis.",
    alegriaDefaultPrompt:
      "AlegrIA, como tornar meu Diário de Gratidão mais específico e evitar que vire uma lista automática sem impacto emocional?",
  },
  memory: {
    id: "memory",
    icon: Brain,
    heroImage: heroMemory,
    heroAlt: "Cartões de vidro óptico e prismas de cristal iluminados em estúdio escuro",
    permaPillar: "E · Engajamento Cognitivo",
    durationLabel: "3–7 min",
    evidenceLevel: "N1",
    scienceReference:
      "Roediger & Karpicke (2006, Testing Effect); Paivio (1990, Dual Coding); Dunlosky et al. (2013).",
    paaGuardrailPtBr:
      "Nota científica: a recuperação ativa com feedback imediato fortalece a retenção conceitual muito mais do que releitura passiva. Combine com espaçamento entre sessões ao longo dos 7 Eixos.",
    alegriaDefaultPrompt:
      "AlegrIA, crie um desafio rápido de recuperação ativa com 3 perguntas aplicadas sobre os conceitos da Ciência da Felicidade.",
  },
  mindmap: {
    id: "mindmap",
    icon: Network,
    heroImage: heroMindmap,
    heroAlt: "Constelação escultural de esferas de cristal conectadas por filamentos luminosos",
    permaPillar: "M · Significado & Síntese",
    durationLabel: "4–8 min",
    evidenceLevel: "N1",
    scienceReference:
      "Novak & Cañas (2008); Ausubel (2000, Aprendizagem Significativa); Nesbit & Adesope (2006, meta-análise).",
    paaGuardrailPtBr:
      "Nota científica: mapas conceituais aceleram a organização hierárquica quando o estudante elabora conexões próprias (interrogação elaborativa), não apenas ao clicar passivamente nos ramos.",
    alegriaDefaultPrompt:
      "AlegrIA, ajude-me a conectar os conceitos do Mapa Mental entre dois Eixos diferentes da Formação em Ciência da Felicidade.",
  },
  emotions: {
    id: "emotions",
    icon: Thermometer,
    heroImage: heroEmotions,
    heroAlt: "Gota d'água cristalina e ondulações concêntricas sobre espelho escuro iluminado",
    permaPillar: "P · Granularidade Emocional",
    durationLabel: "2–4 min",
    evidenceLevel: "N1",
    scienceReference:
      "Russell (1980, Circumplex Model of Affect); Lieberman et al. (2007, Affect Labeling); Barrett (2017).",
    paaGuardrailPtBr:
      "Nota científica: nomear emoções com granularidade (valência × energia) reduz reatividade amigdalar em estudos de neuroimagem funcional, sem substituir acompanhamento profissional em sofrimento persistente.",
    alegriaDefaultPrompt:
      "AlegrIA, explique como usar o Circumplexo de Russell (valência e energia) para escolher uma micro-regulação adequada ao meu estado emocional atual.",
  },
  challenge21: {
    id: "challenge21",
    icon: CalendarCheck,
    heroImage: heroChallenge21,
    heroAlt: "Trilha ascendente de degraus de pedra natural iluminada por raios dourados ao amanhecer",
    permaPillar: "A · Hábitos & Realização",
    durationLabel: "5 min/dia",
    evidenceLevel: "N2",
    scienceReference:
      "Lally et al. (2010, European Journal of Social Psychology); Gollwitzer (1999, Implementation Intentions); Oettingen (2014, WOOP).",
    paaGuardrailPtBr:
      "Importante saber (Lally et al., 2010): 21 dias representam o ciclo de ignição comportamental, não um número mágico. A automatização real de hábitos leva em média ~66 dias (faixa de 18 a 254 dias), e perder 1 dia isolado não invalida o progresso.",
    alegriaDefaultPrompt:
      "AlegrIA, me ajude a montar uma intenção Se-Então (WOOP) para sustentar meu hábito além dos primeiros 21 dias.",
  },
  hypothesis: {
    id: "hypothesis",
    icon: FlaskConical,
    heroImage: heroHypothesis,
    heroAlt: "Bancada minimalista de pesquisa com vidraria óptica, paquímetro de latão e caderno de campo",
    permaPillar: "A · Rigor & Calibração",
    durationLabel: "5–10 min",
    evidenceLevel: "N2",
    scienceReference:
      "Popper (1959, Falseabilidade); Tetlock (2015, Calibração de Previsões); Gollwitzer & Sheeran (2006).",
    paaGuardrailPtBr:
      "Nota científica: experimentos pessoais (N=1) treinam pensamento crítico e calibração probabilística, mas não provam causalidade populacional. Uma hipótese refutada tem o mesmo valor científico que uma confirmada.",
    alegriaDefaultPrompt:
      "AlegrIA, ajude-me a refinar uma hipótese pessoal no formato Se-Então com uma métrica simples e falseável para testar em 7 dias.",
  },
  missions: {
    id: "missions",
    icon: Sparkles,
    heroImage: heroMissions,
    heroAlt: "Duas pessoas em conversa calorosa e sorriso genuíno sob iluminação cinematográfica",
    permaPillar: "R · Relacionamentos & Prosocialidade",
    durationLabel: "10–30 min",
    evidenceLevel: "N1",
    scienceReference:
      "World Happiness Report (2025, Caring & Sharing); Curry et al. (2018, meta-análise de bondade); Epley & Schroeder (2014).",
    paaGuardrailPtBr:
      "Nota científica: atos prosociais voluntários e conexões genuínas elevam consistentemente o bem-estar subjetivo (efeito pequeno a moderado em meta-análises), desde que respeitem autonomia e limites saudáveis.",
    alegriaDefaultPrompt:
      "AlegrIA, sugira uma adaptação prática de uma Missão Social para realizar nesta semana na minha escola, família ou equipe de trabalho.",
  },
};

export function getLabHeroConfig(toolId: string): LabToolExperienceConfig {
  return LAB_HERO_REGISTRY[toolId] ?? LAB_HERO_REGISTRY.breathing;
}
