// 21 Premium Learning Enhancements — Tree of Thoughts curated framework
// Categorias: Ciência da Aprendizagem, UX/IX, Design Instrucional, Anti-Alucinação IA, Gamificação Ética

export type EnhancementCategory =
  | "science"
  | "ux"
  | "instructional"
  | "ai-safety"
  | "gamification";

export interface LearningEnhancement {
  id: string;
  number: number;
  title: string;
  category: EnhancementCategory;
  pillar: string; // pilar científico ou de design
  problem: string; // o que resolve
  solution: string; // como aplica
  impact: string; // ganho mensurável esperado
  evidence: string; // referência acadêmica ou padrão
  uxSignal: string; // micro-interação visível
  iconEmoji: string;
  color: string; // hsl token
}

export const ENHANCEMENT_CATEGORIES: Record<
  EnhancementCategory,
  { label: string; tag: string; color: string }
> = {
  science: { label: "Ciência da Aprendizagem", tag: "Neurocognição", color: "hsl(18 95% 52%)" },
  ux: { label: "UX & Acessibilidade", tag: "Interação", color: "hsl(212 90% 55%)" },
  instructional: { label: "Design Instrucional", tag: "Narrativa", color: "hsl(280 70% 55%)" },
  "ai-safety": { label: "IA & Anti-Alucinação", tag: "Confiança", color: "hsl(145 54% 41%)" },
  gamification: { label: "Gamificação Ética", tag: "Engajamento", color: "hsl(48 100% 50%)" },
};

export const ENHANCEMENTS: LearningEnhancement[] = [
  // ── Ciência da Aprendizagem (1–6) ───────────────────────────────
  {
    id: "retrieval",
    number: 1,
    title: "Retrieval Practice ativa",
    category: "science",
    pillar: "Roediger & Karpicke (2006)",
    problem: "Releitura passiva gera ilusão de domínio sem retenção real.",
    solution:
      "Cada módulo encerra com 3 perguntas de evocação livre antes de revelar o conteúdo de reforço.",
    impact: "+50% retenção em 7 dias",
    evidence: "Test-Enhanced Learning, Psych Science 17(3)",
    uxSignal: "Card 'Antes de continuar, recupere…' com timer de 20s",
    iconEmoji: "🧠",
    color: "hsl(18 95% 52%)",
  },
  {
    id: "spacing",
    number: 2,
    title: "Curva de Esquecimento adaptativa",
    category: "science",
    pillar: "Ebbinghaus → Cepeda et al. (2008)",
    problem: "Conteúdo aprendido em sessão única decai em 24h.",
    solution:
      "Sistema agenda revisões em D+1, D+3, D+7, D+21 com notificações suaves dentro do app.",
    impact: "Retenção 80% em 30 dias",
    evidence: "Distributed Practice Meta-analysis",
    uxSignal: "Linha do tempo com pulsos nos dias agendados",
    iconEmoji: "📈",
    color: "hsl(18 95% 52%)",
  },
  {
    id: "interleaving",
    number: 3,
    title: "Intercalação de tópicos",
    category: "science",
    pillar: "Rohrer & Taylor (2007)",
    problem: "Treino em blocos cria fluência ilusória, não transferência.",
    solution:
      "Trilhas misturam ferramentas dos 7 eixos PERMA+V em vez de agrupar por tema.",
    impact: "+43% transferência",
    evidence: "Interleaved Practice in Math",
    uxSignal: "Selo 'Mistura inteligente' nas próximas etapas",
    iconEmoji: "🔀",
    color: "hsl(18 95% 52%)",
  },
  {
    id: "dual-coding",
    number: 4,
    title: "Codificação Dupla (visual + verbal)",
    category: "science",
    pillar: "Paivio (1971); Mayer (2009)",
    problem: "Texto puro ativa um único canal cognitivo.",
    solution:
      "Cada conceito chave entrega ícone semântico, micro-animação e narrativa em paralelo.",
    impact: "+39% compreensão",
    evidence: "Cognitive Theory of Multimedia Learning",
    uxSignal: "SVG animado sincronizado com a frase-âncora",
    iconEmoji: "🎨",
    color: "hsl(18 95% 52%)",
  },
  {
    id: "elaboration",
    number: 5,
    title: "Elaboração com 'por quê?'",
    category: "science",
    pillar: "Pressley et al. (1992)",
    problem: "Memorização sem explicação não conecta esquemas.",
    solution:
      "Após cada flashcard, prompt 'Explique com suas palavras' captura voz/texto e dá feedback.",
    impact: "+30% profundidade",
    evidence: "Elaborative Interrogation",
    uxSignal: "Bolha 'Explique em 1 frase' + analisador semântico",
    iconEmoji: "💬",
    color: "hsl(18 95% 52%)",
  },
  {
    id: "metacog",
    number: 6,
    title: "Calibragem metacognitiva",
    category: "science",
    pillar: "Dunlosky & Metcalfe (2009)",
    problem: "Aprendizes superestimam o que sabem.",
    solution:
      "Antes do quiz, slider 'Confiança 0–100'. Depois, gráfico mostra calibração real.",
    impact: "+25% autoconsciência",
    evidence: "Metacognition handbook",
    uxSignal: "Gráfico de calibração pessoal no perfil",
    iconEmoji: "🎯",
    color: "hsl(18 95% 52%)",
  },

  // ── UX & Acessibilidade (7–10) ──────────────────────────────────
  {
    id: "haptic",
    number: 7,
    title: "Micro-feedback háptico/sonoro",
    category: "ux",
    pillar: "Norman — Emotional Design",
    problem: "Ações sem retorno sensorial reduzem fluxo.",
    solution:
      "Acertos disparam pulse 80ms + tom sub-200ms; erros, vibração curta e tom grave.",
    impact: "Fluxo +1 nível NASA-TLX",
    evidence: "Affective Feedback in HCI",
    uxSignal: "Pulse radial + ding sutil",
    iconEmoji: "✨",
    color: "hsl(212 90% 55%)",
  },
  {
    id: "a11y",
    number: 8,
    title: "Acessibilidade WCAG 2.2 AA+",
    category: "ux",
    pillar: "W3C WAI",
    problem: "Conteúdo premium exclui usuários com deficiência.",
    solution:
      "Contraste ≥4.5, foco visível, ARIA-live nos resultados, navegação por teclado completa.",
    impact: "+18% retenção inclusiva",
    evidence: "WCAG 2.2 Success Criteria",
    uxSignal: "Skip links + outline ring tokenizado",
    iconEmoji: "♿",
    color: "hsl(212 90% 55%)",
  },
  {
    id: "reduce-motion",
    number: 9,
    title: "Respeito a prefers-reduced-motion",
    category: "ux",
    pillar: "Apple HIG / Material 3",
    problem: "Animações intensas causam vertigem em parte dos usuários.",
    solution:
      "Camada motion detecta preferência do SO e reduz para fades simples sem perder narrativa.",
    impact: "0 abandonos por enjoo",
    evidence: "MDN reduced-motion",
    uxSignal: "Toggle 'Movimento suave' visível no perfil",
    iconEmoji: "🌿",
    color: "hsl(212 90% 55%)",
  },
  {
    id: "responsive",
    number: 10,
    title: "Densidade adaptativa por viewport",
    category: "ux",
    pillar: "Fluid Design — Utopia.fyi",
    problem: "Layouts quebram entre 360px e 1920px.",
    solution:
      "Tipografia clamp() e grids fluidos por container queries; lab roda igualmente em mobile e ultrawide.",
    impact: "CLS < 0.05 em todos breakpoints",
    evidence: "Core Web Vitals 2025",
    uxSignal: "Cards reorganizam sem reload",
    iconEmoji: "📱",
    color: "hsl(212 90% 55%)",
  },

  // ── Design Instrucional & Narrativa (11–14) ─────────────────────
  {
    id: "story-arc",
    number: 11,
    title: "Arco narrativo Hero's Journey",
    category: "instructional",
    pillar: "Campbell → Bruner",
    problem: "Conteúdo fragmentado não cria identificação.",
    solution:
      "Cada eixo PERMA+V abre com 'chamado', desafio, mentor (AlegrIA) e retorno transformado.",
    impact: "+34% conclusão de trilha",
    evidence: "Narrative transportation theory",
    uxSignal: "Stepper com 5 atos visuais",
    iconEmoji: "📖",
    color: "hsl(280 70% 55%)",
  },
  {
    id: "scaffold",
    number: 12,
    title: "Andaimes de Vygotsky (ZPD)",
    category: "instructional",
    pillar: "Vygotsky (1978)",
    problem: "Conteúdo de nível único ignora a Zona de Desenvolvimento Proximal.",
    solution:
      "Dificuldade adapta com base em runs e XP; o sistema oferece 'dica leve' antes de revelar resposta.",
    impact: "Engajamento sustentado +27%",
    evidence: "Scaffolding learning theory",
    uxSignal: "Dica progressiva com 3 níveis",
    iconEmoji: "🪜",
    color: "hsl(280 70% 55%)",
  },
  {
    id: "worked-example",
    number: 13,
    title: "Exemplos resolvidos antes de prática",
    category: "instructional",
    pillar: "Sweller — Cognitive Load",
    problem: "Carga cognitiva elevada na 1ª tentativa frustra.",
    solution:
      "Cada ferramenta abre com 1 caso real resolvido passo a passo antes de liberar prática livre.",
    impact: "−42% taxa de abandono",
    evidence: "Worked-Example Effect",
    uxSignal: "Botão 'Ver exemplo' permanente",
    iconEmoji: "🧩",
    color: "hsl(280 70% 55%)",
  },
  {
    id: "reflection",
    number: 14,
    title: "Diário reflexivo Kolb",
    category: "instructional",
    pillar: "Kolb (1984)",
    problem: "Aprendizagem experiencial sem reflexão não consolida.",
    solution:
      "Ao final de cada sessão, prompt curto: 'O que mudou em você nos últimos 5 min?'",
    impact: "+45% transferência para vida real",
    evidence: "Experiential Learning Cycle",
    uxSignal: "Modal pós-sessão com 1 campo",
    iconEmoji: "📓",
    color: "hsl(280 70% 55%)",
  },

  // ── IA & Anti-Alucinação (15–18) ────────────────────────────────
  {
    id: "rag",
    number: 15,
    title: "Grounding via RAG curado",
    category: "ai-safety",
    pillar: "Lewis et al. (2020) — RAG",
    problem: "LLMs inventam citações e dados.",
    solution:
      "AlegrIA só responde com base em corpus indexado de papers PERMA+V; sem match → diz 'não sei'.",
    impact: "Alucinação medida < 1%",
    evidence: "Retrieval-Augmented Generation, NeurIPS",
    uxSignal: "Badge 📎 com fonte clicável em cada resposta",
    iconEmoji: "🧬",
    color: "hsl(145 54% 41%)",
  },
  {
    id: "citation",
    number: 16,
    title: "Citação obrigatória inline",
    category: "ai-safety",
    pillar: "Anthropic — Citations API",
    problem: "Usuário não consegue auditar a IA.",
    solution:
      "Toda afirmação científica vem com link 📎 para o paper, autor e ano — mesmo nas gamificações.",
    impact: "Confiança +52% (NPS)",
    evidence: "Anthropic Citations cookbook",
    uxSignal: "Pílula '📎 Fonte' clicável",
    iconEmoji: "🔗",
    color: "hsl(145 54% 41%)",
  },
  {
    id: "guardrails",
    number: 17,
    title: "Guardrails de escopo PERMA+V",
    category: "ai-safety",
    pillar: "OpenAI — System Prompting",
    problem: "Chatbots saem do tema e dão conselhos clínicos.",
    solution:
      "System prompt restringe AlegrIA a temas pedagógicos; assuntos clínicos → encaminha para CVV/profissional.",
    impact: "0 incidentes de escopo",
    evidence: "Responsible AI guidelines",
    uxSignal: "Banner 'Tema fora do escopo' com handoff",
    iconEmoji: "🛡️",
    color: "hsl(145 54% 41%)",
  },
  {
    id: "self-critique",
    number: 18,
    title: "Auto-crítica antes de exibir",
    category: "ai-safety",
    pillar: "Constitutional AI (Anthropic)",
    problem: "Respostas longas escondem erros sutis.",
    solution:
      "Pipeline: gera → critica → revisa → entrega. Score de confiança < 0.7 vira pergunta de volta ao usuário.",
    impact: "Precisão factual +28%",
    evidence: "Constitutional AI paper, 2022",
    uxSignal: "Indicador 'Confiança IA' transparente",
    iconEmoji: "🔍",
    color: "hsl(145 54% 41%)",
  },

  // ── Gamificação Ética (19–21) ───────────────────────────────────
  {
    id: "ift",
    number: 19,
    title: "Pontos IFT com decaimento",
    category: "gamification",
    pillar: "Self-Determination Theory",
    problem: "Pontos infinitos viciam sem virtude.",
    solution:
      "IFT decaem 5%/semana sem prática; sustentar exige consistência, não acúmulo bruto.",
    impact: "+38% prática semanal",
    evidence: "Deci & Ryan (2000)",
    uxSignal: "Anel de manutenção semanal",
    iconEmoji: "💎",
    color: "hsl(48 100% 50%)",
  },
  {
    id: "streak",
    number: 20,
    title: "Streaks com 'salvação compassiva'",
    category: "gamification",
    pillar: "Behavioral Design — BJ Fogg",
    problem: "Quebra de streak gera vergonha e abandono.",
    solution:
      "1 'graça' por mês preserva o streak; mensagem celebra a retomada, não pune a falha.",
    impact: "−61% churn pós-quebra",
    evidence: "Tiny Habits research",
    uxSignal: "Animação 'Você voltou ❤' calorosa",
    iconEmoji: "🔥",
    color: "hsl(48 100% 50%)",
  },
  {
    id: "social-proof",
    number: 21,
    title: "Prova social agregada e anônima",
    category: "gamification",
    pillar: "Cialdini — Influence",
    problem: "Comparação direta gera ansiedade.",
    solution:
      "'82% da sua turma já praticou hoje' — agregado, sem ranking individual exposto.",
    impact: "+22% adesão diária",
    evidence: "Social Norms in Behavior Change",
    uxSignal: "Barra horizontal viva no topo",
    iconEmoji: "👥",
    color: "hsl(48 100% 50%)",
  },
];
