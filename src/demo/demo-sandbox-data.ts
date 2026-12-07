export type DemoProfileId =
  | "estudante-bem-estar"
  | "estudante-curso-7-eixos"
  | "docente-bem-estar"
  | "docente-curso-7-eixos"
  | "gestor-escolar";

export interface DemoProfileMeta {
  id: DemoProfileId;
  shortLabel: string;
  title: string;
  program: string;
  personaName: string;
  personaRole: string;
  summary: string;
  accentHex: string;
  highlights: string[];
}

export const DEMO_PROFILES: DemoProfileMeta[] = [
  {
    id: "estudante-bem-estar",
    shortLabel: "Aluno · Bem-Estar",
    title: "Estudante — Ciência do Bem-Estar Educacional",
    program: "Programa 01 · 5 Módulos & 8 Dinâmicas",
    personaName: "Clara Mendes (Exemplo Fictício)",
    personaRole: "Estudante · 2º Ano do Ensino Médio",
    summary:
      "Foco diário de 5 minutos, progresso nos 5 módulos comportamentais, sequência ativa, conquistas e acesso rápido às 12+ ferramentas.",
    accentHex: "#0F766E",
    highlights: ["Foco do dia (5 min)", "3 de 5 módulos concluídos", "Sequência de 12 dias"],
  },
  {
    id: "estudante-curso-7-eixos",
    shortLabel: "Aluno · 7 Eixos",
    title: "Estudante — Curso Ciência da Felicidade (7 Eixos)",
    program: "Programa 02 · Formação Integral",
    personaName: "Lucas Ferreira (Exemplo Fictício)",
    personaRole: "Participante · Trilha Completa 7 Eixos",
    summary:
      "Painel organizado em 4 abas cognitivas: prática do dia, jornada dos 7 Eixos, mapa visual do Teste Científico da Felicidade (PERMA+V) e laboratório prático.",
    accentHex: "#3730A3",
    highlights: ["4 abas cognitivas", "Eixo 4 em andamento", "Mapa da Felicidade 82%"],
  },
  {
    id: "docente-bem-estar",
    shortLabel: "Docente · Bem-Estar",
    title: "Professor / Docente — Bem-Estar Educacional",
    program: "Programa 01 · Gestão Pedagógica Agregada",
    personaName: "Profa. Beatriz Nogueira (Exemplo Fictício)",
    personaRole: "Docente de Projeto de Vida · 3 Turmas",
    summary:
      "Acompanhamento agregado por módulo, funil de engajamento, distribuição de dinâmicas e demonstração de privacidade LGPD com supressão de grupos pequenos.",
    accentHex: "#D96B16",
    highlights: ["Métricas 100% agregadas", "Supressão LGPD ativa", "Funil por módulo"],
  },
  {
    id: "docente-curso-7-eixos",
    shortLabel: "Docente · 7 Eixos",
    title: "Docente — Curso Ciência da Felicidade (7 Eixos)",
    program: "Programa 02 · Mediação de Turmas",
    personaName: "Prof. Rafael Oliveira (Exemplo Fictício)",
    personaRole: "Facilitador · Formação em 7 Eixos",
    summary:
      "Visão consolidada de turmas nos 7 Eixos, média de progresso por pilar científico, atividades em destaque e roteiros práticos para sala de aula.",
    accentHex: "#047857",
    highlights: ["4 turmas acompanhadas", "Curva pelos 7 Eixos", "Roteiros prontos"],
  },
  {
    id: "gestor-escolar",
    shortLabel: "Escola · Gestão",
    title: "Gestor Escolar — Colégio Horizonte Solar",
    program: "Governança Institucional · LGPD Art. 14",
    personaName: "Helena Vasconcelos (Exemplo Fictício)",
    personaRole: "Coordenação Pedagógica · Unidade Piloto",
    summary:
      "Indicadores institucionais agregados, ciclo pedagógico do semestre, taxa de consentimento parental verificado e panorama seguro por turma.",
    accentHex: "#0F766E",
    highlights: ["Consentimento LGPD Art. 14", "Ciclo Pedagógico", "Zero dados nominais"],
  },
];

export const DEMO_STUDENT_MF_DATA = {
  streakDays: 12,
  totalXp: 1480,
  completedModules: 3,
  totalModules: 5,
  dailyPractice: {
    moduleNumber: 4,
    title: "Savoring e Presença no Cotidiano",
    duration: "5 min",
    action: "Registrar 1 momento positivo de hoje com atenção plena aos detalhes sensoriais.",
    whyItWorks: "Treina o cérebro a prolongar emoções positivas e reduzir o piloto automático.",
  },
  modules: [
    { id: 1, title: "Módulo 1 · O que realmente traz felicidade", status: "Concluído", progress: 100 },
    { id: 2, title: "Módulo 2 · Por que nossa mente se engana (vieses)", status: "Concluído", progress: 100 },
    { id: 3, title: "Módulo 3 · Os 6 hábitos que transformam o cérebro", status: "Concluído", progress: 100 },
    { id: 4, title: "Módulo 4 · Savoring, gratidão e presença", status: "Em andamento", progress: 65 },
    { id: 5, title: "Módulo 5 · Plano de hábitos reais (método WOOP)", status: "Próximo", progress: 15 },
  ],
  tools: [
    { name: "Respiração Guiada 4-6", category: "Calma em 2 min", usage: "8x esta semana" },
    { name: "Diário de Gratidão", category: "Emoções Positivas", usage: "5 registros" },
    { name: "Roda da Vida", category: "Autoconhecimento", usage: "Atualizada ontem" },
    { name: "Desafio 21 Dias", category: "Consistência", usage: "Dia 12 de 21" },
  ],
  achievements: [
    { title: "Primeira Semana Solar", desc: "7 dias seguidos praticando 5 minutos por dia" },
    { title: "Olhar Científico", desc: "Concluiu 3 módulos com 90%+ no Quiz Adaptativo" },
    { title: "Mente Curiosa", desc: "Realizou 4 diálogos reflexivos com a AlegrIA" },
  ],
};

export const DEMO_STUDENT_CURSO_DATA = {
  completedAxes: 3,
  totalAxes: 7,
  totalHours: 14.5,
  happinessIndex: 82,
  weeklyGoalPct: 88,
  axes: [
    { num: "01", title: "Autoconhecimento", focus: "Forças de caráter e clareza emocional", progress: 100, state: "Concluído" },
    { num: "02", title: "Felicidade & Ciência", focus: "Psicologia Positiva e neuroplasticidade", progress: 100, state: "Concluído" },
    { num: "03", title: "Relações & Empatia", focus: "Escuta ativa e vínculos de confiança", progress: 100, state: "Concluído" },
    { num: "04", title: "Natureza & Saúde", focus: "Sono, movimento e 120 min ao ar livre", progress: 70, state: "Em andamento" },
    { num: "05", title: "Propósito & Flow", focus: "Metas com sentido e foco pleno", progress: 25, state: "Disponível" },
    { num: "06", title: "Ética & Impacto", focus: "Generosidade e bem comum", progress: 0, state: "Disponível" },
    { num: "07", title: "Projeto de Vida", focus: "Síntese e plano sustentável", progress: 0, state: "Disponível" },
  ],
  pillars: [
    { letter: "P", name: "Emoções Positivas", score: 84, tip: "Alegria, serenidade e gratidão no dia a dia" },
    { letter: "E", name: "Engajamento (Flow)", score: 78, tip: "Foco profundo em atividades desafiadoras" },
    { letter: "R", name: "Relações Saudáveis", score: 88, tip: "Vínculos genuínos e apoio mútuo" },
    { letter: "M", name: "Propósito e Sentido", score: 80, tip: "Conexão entre ações diárias e valores" },
    { letter: "A", name: "Realização", score: 76, tip: "Sensação de progresso em metas concretas" },
    { letter: "V", name: "Vitalidade Física", score: 85, tip: "Sono, movimento e contato com a natureza" },
  ],
  labPractices: [
    { title: "Pausa de 120 min na Natureza", axis: "Eixo 4", progress: "95 / 120 min esta semana" },
    { title: "Carta de Gratidão Específica", axis: "Eixo 3", progress: "Concluída com reflexão" },
    { title: "Mapa de Forças Pessoais", axis: "Eixo 1", progress: "5 forças principais identificadas" },
  ],
};

export const DEMO_TEACHER_MF_DATA = {
  activeStudentsCount: 118,
  avgEngagementPct: 79,
  completedActivities: 642,
  suppressedClassesCount: 1,
  modulesEngagement: [
    { module: "Módulo 1 · Ciência da Felicidade", completionPct: 92, activeStudents: 109 },
    { module: "Módulo 2 · Vieses & Comparação", completionPct: 84, activeStudents: 99 },
    { module: "Módulo 3 · 6 Hábitos Práticos", completionPct: 76, activeStudents: 90 },
    { module: "Módulo 4 · Savoring & Presença", completionPct: 58, activeStudents: 68 },
    { module: "Módulo 5 · Plano WOOP", completionPct: 34, activeStudents: 40 },
  ],
  activitiesDistribution: [
    { label: "Quiz Adaptativo", count: 214, pct: 33 },
    { label: "Flashcards Científicos", count: 162, pct: 25 },
    { label: "Diário & Respiração", count: 148, pct: 23 },
    { label: "Simulador & Debate", count: 118, pct: 19 },
  ],
  cohorts: [
    { name: "1º Ano A · Manhã", participants: 36, completionPct: 84, suppressed: false },
    { name: "2º Ano B · Manhã", participants: 41, completionPct: 78, suppressed: false },
    { name: "3º Ano A · Tarde", participants: 37, completionPct: 75, suppressed: false },
    { name: "Eletiva Piloto · Tarde", participants: 4, completionPct: null, suppressed: true },
  ],
};

export const DEMO_TEACHER_CURSO_DATA = {
  classesCount: 4,
  participantsCount: 136,
  avgAxesCompleted: 4.2,
  satisfactionIndex: 94,
  axesAverage: [
    { axis: "Eixo 01 · Autoconhecimento", pct: 96 },
    { axis: "Eixo 02 · Felicidade & Ciência", pct: 91 },
    { axis: "Eixo 03 · Relações & Empatia", pct: 84 },
    { axis: "Eixo 04 · Natureza & Saúde", pct: 72 },
    { axis: "Eixo 05 · Propósito & Flow", pct: 54 },
    { axis: "Eixo 06 · Ética & Impacto", pct: 38 },
    { axis: "Eixo 07 · Projeto de Vida", pct: 22 },
  ],
  classroomPrompts: [
    {
      axis: "Eixo 03",
      title: "Roda de Escuta Ativa (15 min)",
      outcome: "Aumenta percepção de pertencimento antes de avaliações bimestrais.",
    },
    {
      axis: "Eixo 04",
      title: "Micro-pausa ao Ar Livre no Pátio (10 min)",
      outcome: "Reduz agitação pós-intervalo e melhora foco na aula seguinte.",
    },
    {
      axis: "Eixo 05",
      title: "Desafio de Meta Semanal com Sentido",
      outcome: "Ajuda estudantes a escolherem 1 hábito concreto para praticar em casa.",
    },
  ],
};

export const DEMO_SCHOOL_DATA = {
  schoolName: "Colégio Horizonte Solar (Demonstração)",
  city: "Brasília · DF",
  cycleLabel: "Ciclo Pedagógico 2026 · 1º Semestre",
  activeEducators: 18,
  activeClasses: 12,
  guardianConsentRatePct: 93,
  weeklyPracticeAdherencePct: 81,
  schoolClimateTrend: "+18% desde o início do ciclo",
  classesOverview: [
    { name: "9º Ano A", educators: 2, activePct: 88, climateLabel: "Forte engajamento", suppressed: false },
    { name: "1º Ano Médio A", educators: 3, activePct: 84, climateLabel: "Ritmo constante", suppressed: false },
    { name: "2º Ano Médio B", educators: 3, activePct: 79, climateLabel: "Em consolidação", suppressed: false },
    { name: "3º Ano Médio A", educators: 2, activePct: 74, climateLabel: "Atenção pré-vestibular", suppressed: false },
    { name: "Grupo de Acolhimento (< limiar)", educators: 1, activePct: null, climateLabel: "Protegido por privacidade", suppressed: true },
  ],
  governanceChecks: [
    { title: "Consentimento Parental Verificado (LGPD Art. 14)", status: "Ativo · 93% concluído" },
    { title: "Supressão Automática de Grupos Pequenos", status: "Ativo · 1 turma protegida" },
    { title: "Separação de Papéis (Zero Exposição Nominal)", status: "Verificado" },
  ],
};
