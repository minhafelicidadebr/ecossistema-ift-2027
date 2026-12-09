export interface ScientificTool {
  id: string;
  slug: string;
  emoji: string;
  name: string;
  tagline: string;
  description: string;
  category: "corpo" | "cognitivo" | "reflexao" | "habito" | "social";
  categoryLabel: string;
  xpLabel: string;
  baseXp: number;
  accent: string; // hsl color
  science: string;
  paper: string;
  pillar: string;
  innovation: string;
  uxSignals: string[];
}

export const TOOLS: ScientificTool[] = [
  {
    id: "breathing",
    slug: "respiracao",
    emoji: "🧘",
    name: "Respiração Consciente",
    tagline: "4 técnicas (incl. Suspiro Fisiológico) com check-in pré/pós",
    description:
      "Timer guiado com Suspiro Fisiológico, 4-7-8, Box Breathing e Coerente — áudio harmônico opcional, meta de ciclos e delta de calma.",
    category: "corpo",
    categoryLabel: "Corpo & Mente",
    xpLabel: "+5 IFT/ciclo",
    baseXp: 5,
    accent: "hsl(210 70% 55%)",
    science: "Modula o tônus parassimpático e reduz ansiedade aguda em ensaios controlados",
    paper: "Balban, Huberman & Spiegel (2023); Zaccaro et al. (2018)",
    pillar: "Autorregulação fisiológica e neurociência da respiração",
    innovation: "Suspiro Fisiológico N1, biofeedback percebido pré/pós e guia sonoro Web Audio.",
    uxSignals: ["4 técnicas", "Check-in pré/pós", "Guia sonoro"],
  },
  {
    id: "lifewheel",
    slug: "roda-da-vida",
    emoji: "🎯",
    name: "Roda da Vida PERMA+V",
    tagline: "8 dimensões com radar comparativo Antes × Agora",
    description:
      "Sliders 1–10 com histórico persistido, índice de equilíbrio sistêmico, alavanca prioritária e ponte para o Protocolo de 7 Dias.",
    category: "reflexao",
    categoryLabel: "Reflexão",
    xpLabel: "+15 IFT/dia",
    baseXp: 15,
    accent: "hsl(18 95% 52%)",
    science: "Auto-observação longitudinal dos pilares do florescimento humano",
    paper: "Seligman (2011); VanderWeele (2017)",
    pillar: "Autoconhecimento integrado e mapa visual do florescimento",
    innovation: "Polígono fantasma comparativo, índice de harmonia e prescrição de 7 dias.",
    uxSignals: ["Radar Antes×Agora", "Equilíbrio", "Snapshot salvo"],
  },
  {
    id: "gratitude",
    slug: "gratidao",
    emoji: "📝",
    name: "Diário de Gratidão",
    tagline: "Método Fato + Porquê Causal e Cofre de Evidências",
    description:
      "Estrutura científica de gratidão específica com indicador de concretude, busca no histórico e sorteio de savoring para dias difíceis.",
    category: "reflexao",
    categoryLabel: "Reflexão",
    xpLabel: "+10 IFT",
    baseXp: 10,
    accent: "hsl(340 75% 55%)",
    science: "Gratidão específica com porquê causal eleva afeto positivo de forma sustentada",
    paper: "Seligman et al. (2005); Davis et al. (2016)",
    pillar: "Memória afetiva, atenção positiva e neuroplasticidade do bem-estar",
    innovation: "Estrutura Fato + Porquê, indicador de especificidade e Cofre de Savoring.",
    uxSignals: ["Fato + Porquê", "Cofre Savoring", "Streak"],
  },
  {
    id: "memory",
    slug: "memoria",
    emoji: "🧩",
    name: "Jogo da Memória Científica",
    tagline: "8 baralhos auditados pelos 7 Eixos + revisão ativa",
    description:
      "Recuperação ativa com 8 baralhos temáticos, cartão de consolidação pós-par, combo de precisão e revisão dos conceitos desafiadores.",
    category: "cognitivo",
    categoryLabel: "Cognitivo",
    xpLabel: "+10–30 IFT",
    baseXp: 20,
    accent: "hsl(145 54% 41%)",
    science: "Recuperação ativa com feedback imediato fortalece consolidação de longo prazo",
    paper: "Roediger & Karpicke (2006); Dunlosky et al. (2013)",
    pillar: "Testing effect e codificação dual aplicados aos 7 Eixos",
    innovation: "8 baralhos PAA, cartão de consolidação pós-par e revisão ativa de erros.",
    uxSignals: ["8 baralhos", "Pós-par PAA", "Combo"],
  },
  {
    id: "mindmap",
    slug: "mapa-mental",
    emoji: "🗺️",
    name: "Mapa Mental Interativo",
    tagline: "Mapas navegáveis por Eixo com Inspetor e Elaboração",
    description:
      "Constelação vetorial interativa com busca global, painel inspetor de evidências PAA, interrogação elaborativa e vista mobile.",
    category: "cognitivo",
    categoryLabel: "Cognitivo",
    xpLabel: "+8 IFT/ramo",
    baseXp: 8,
    accent: "hsl(270 60% 55%)",
    science: "Mapas conceituais com interrogação elaborativa aceleram aprendizagem significativa",
    paper: "Novak & Cañas (2008); Ausubel (2000)",
    pillar: "Organização hierárquica e elaboração visual",
    innovation: "Múltiplos mapas por eixo, inspetor clicável por conceito e busca instantânea.",
    uxSignals: ["Multi-eixo", "Inspetor PAA", "Elaboração"],
  },
  {
    id: "emotions",
    slug: "termometro",
    emoji: "📊",
    name: "Termômetro Emocional",
    tagline: "Circumplexo 2D de Russell com 16 emoções granulares",
    description:
      "Mapeie Valência × Energia em 4 quadrantes reais, ajuste intensidade, receba micro-intervenção contextual e acompanhe 7 dias.",
    category: "reflexao",
    categoryLabel: "Reflexão",
    xpLabel: "+5 IFT",
    baseXp: 5,
    accent: "hsl(196 80% 50%)",
    science: "Rotulação afetiva granular (valência × ativação) reduz reatividade emocional",
    paper: "Russell (1980); Lieberman et al. (2007); Barrett (2017)",
    pillar: "Granularidade emocional e autorregulação contextual",
    innovation: "Circumplexo 2D real, 16 rótulos granulares e micro-intervenção por quadrante.",
    uxSignals: ["Russell 2D", "16 emoções", "Ação imediata"],
  },
  {
    id: "challenge21",
    slug: "desafio-21",
    emoji: "🎲",
    name: "Desafio 21 Dias",
    tagline: "3 semanas progressivas com WOOP e nota Lally (66 dias)",
    description:
      "Ignição comportamental em 3 fases (Base, Expansão, Consolidação), micro-reflexão diária e regra anti-recaída validada.",
    category: "habito",
    categoryLabel: "Hábitos",
    xpLabel: "+10 IFT/dia",
    baseXp: 10,
    accent: "hsl(40 95% 52%)",
    science: "21 dias iniciam a rotina; automatização média leva ~66 dias (faixa 18–254)",
    paper: "Lally et al. (2010); Oettingen (2014)",
    pillar: "Implementation intentions e resiliência na formação de hábitos",
    innovation: "3 fases semanais, gatilho Se-Então/WOOP e proteção contra efeito recaída.",
    uxSignals: ["3 fases", "WOOP", "Anti-recaída"],
  },
  {
    id: "hypothesis",
    slug: "hipoteses",
    emoji: "🔬",
    name: "Lab de Hipóteses",
    tagline: "Experimentos N=1 por Eixo com Calibração Científica",
    description:
      "Formule previsões Se-Então com confiança inicial (0–100%), registre observações diárias e celebre tanto confirmações quanto refutações.",
    category: "cognitivo",
    categoryLabel: "Cognitivo",
    xpLabel: "+15 IFT",
    baseXp: 15,
    accent: "hsl(150 60% 42%)",
    science: "Falseabilidade e calibração probabilística desenvolvem pensamento científico",
    paper: "Popper (1959); Tetlock (2015)",
    pillar: "Pensamento crítico e calibração de previsões pessoais",
    innovation: "Sugestões pelos 7 Eixos, diário de campo e score de calibração epistêmica.",
    uxSignals: ["7 Eixos", "Diário N=1", "Calibração"],
  },
  {
    id: "missions",
    slug: "missoes",
    emoji: "🏆",
    name: "Missões Sociais",
    tagline: "9 desafios prosociais com radar de pessoas alcançadas",
    description:
      "Filtre por dificuldade, registre o relato de impacto real, acompanhe pessoas alcançadas e copie convites prontos para engajar colegas.",
    category: "social",
    categoryLabel: "Social",
    xpLabel: "+15–50 IFT",
    baseXp: 25,
    accent: "hsl(0 75% 55%)",
    science: "Atos prosociais e confiança comunitária elevam o bem-estar coletivo",
    paper: "WHR (2025); Curry et al. (2018); Epley & Schroeder (2014)",
    pillar: "Conexão social, propósito e impacto coletivo",
    innovation: "Filtros por nível, relato de impacto, radar multiplicador e convite copiável.",
    uxSignals: ["Relato impacto", "Multiplicador", "Convite"],
  },
];

export const CATEGORIES = [
  { id: "all", label: "Todos" },
  { id: "corpo", label: "Corpo & Mente" },
  { id: "cognitivo", label: "Cognitivo" },
  { id: "reflexao", label: "Reflexão" },
  { id: "habito", label: "Hábitos" },
  { id: "social", label: "Social" },
] as const;

export const TIERS = [
  { id: "iniciante", label: "Iniciante", min: 0 },
  { id: "explorador", label: "Explorador", min: 100 },
  { id: "praticante", label: "Praticante", min: 300 },
  { id: "mestre", label: "Mestre", min: 600 },
];

export const getTool = (id: string) => TOOLS.find(t => t.id === id);
