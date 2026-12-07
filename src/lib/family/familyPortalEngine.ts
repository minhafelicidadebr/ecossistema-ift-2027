/**
 * Pure decoupled engine for the Portal da Família (Ponte Família–Escola):
 * - Builds canonical invite links embedded in PDFs (Diplominha, Poema da Roleta, Cartão-Gentileza TED)
 * - Curates TED scientific talks & lesson-linked Poem Conversation Guides for families
 * - Enforces LGPD Art. 7 & Art. 14 consent validation before recording family telemetry
 */

export type FamilyGiftKind = "ted" | "poema" | "diploma" | "gentileza";

export type FamilyRelationshipRole =
  | "mae"
  | "pai"
  | "responsavel"
  | "avo_familiar"
  | "educador_amigo";

export type FamilyEngagementEventType =
  | "invite_opened"
  | "lgpd_consent_accepted"
  | "ted_watched"
  | "poem_guide_opened"
  | "school_interest_clicked";

export interface FamilyTedCatalogItem {
  readonly id: string;
  readonly title: string;
  readonly speaker: string;
  readonly institution: string;
  readonly youtubeId: string;
  readonly durationLabel: string;
  readonly permaPillar: "P" | "E" | "R" | "M" | "A" | "V";
  readonly linkedLessonTitle: string;
  readonly summaryPtBr: string;
  readonly familyBenefitPtBr: string;
  readonly dinnerQuestions: readonly [string, string, string];
}

export interface FamilyPoemLessonLink {
  readonly id: string;
  readonly title: string;
  readonly lessonRef: string;
  readonly tedId: string;
  readonly excerptLines: readonly string[];
  readonly neuroInsightPtBr: string;
  readonly familyPracticeSteps: readonly [string, string, string];
}

export interface FamilyInviteParams {
  readonly tipo: FamilyGiftKind;
  readonly tedId: string;
  readonly poemId?: string;
  readonly fromName: string;
  readonly toName: string;
  readonly lessonTitle?: string;
  readonly giftTitle?: string;
  readonly offerorName?: string;
}

export interface FamilyProfileRecord {
  readonly uid: string;
  readonly displayName: string;
  readonly email: string;
  readonly relationshipRole: FamilyRelationshipRole;
  readonly schoolOrCity?: string;
  readonly consentVersion: string;
  readonly lgpdConsentAccepted: boolean;
  readonly lgpdArt14Aware: boolean;
  readonly consentedAtIso: string;
  readonly authProvider: "google" | "quick_email";
}

export interface FamilyEngagementRecord {
  readonly id: string;
  readonly familyUid: string;
  readonly familyName: string;
  readonly relationshipRole: FamilyRelationshipRole;
  readonly eventType: FamilyEngagementEventType;
  readonly giftKind: FamilyGiftKind;
  readonly tedId?: string;
  readonly fromStudentName?: string;
  readonly schoolOrCity?: string;
  readonly createdAtIso: string;
}

export const FAMILY_LGPD_CONSENT_VERSION = "lgpd-familia-v1.0-2026";

export const FAMILY_RELATIONSHIP_OPTIONS: ReadonlyArray<{
  readonly value: FamilyRelationshipRole;
  readonly label: string;
}> = [
  { value: "mae", label: "Mãe" },
  { value: "pai", label: "Pai" },
  { value: "responsavel", label: "Responsável Legal" },
  { value: "avo_familiar", label: "Avó / Avô / Familiar" },
  { value: "educador_amigo", label: "Educador(a) / Amigo(a) da Família" },
];

export const FAMILY_TED_CATALOG: readonly FamilyTedCatalogItem[] = [
  {
    id: "waldinger-good-life",
    title: "O que faz uma vida boa? Lições do estudo mais longo sobre felicidade",
    speaker: "Robert Waldinger",
    institution: "Harvard Study of Adult Development · TED",
    youtubeId: "8KkKuTCFvzI",
    durationLabel: "12 min",
    permaPillar: "R",
    linkedLessonTitle: "Aula 01 · As Grandes Mentiras Sobre Ser Feliz",
    summaryPtBr:
      "Após 85 anos acompanhando famílias em Harvard, a ciência concluiu que a qualidade dos nossos vínculos afetivos — não fama nem consumo — é o maior preditor de saúde mental e longevidade.",
    familyBenefitPtBr:
      "Ajuda pais, responsáveis e jovens a transformarem conversas simples do dia a dia em proteção emocional real contra ansiedade e solidão.",
    dinnerQuestions: [
      "Qual foi um momento desta semana em que você se sentiu verdadeiramente escutado(a)?",
      "Quem fora da nossa casa merece um pequeno gesto de gratidão nosso nos próximos dias?",
      "Qual hábito simples de 10 minutos sem telas podemos combinar juntos nesta semana?",
    ],
  },
  {
    id: "santos-wellbeing-science",
    title: "A Ciência do Bem-Estar: por que nossa mente nos engana sobre o que traz alegria",
    speaker: "Laurie Santos & Evidências de Psicologia Positiva",
    institution: "Ciência do Bem-Estar · TEDx",
    youtubeId: "ZidGozDhOjg",
    durationLabel: "14 min",
    permaPillar: "P",
    linkedLessonTitle: "Aula 02 · O Bug das Expectativas",
    summaryPtBr:
      "Explica o conceito de 'miswanting' — por que nosso cérebro superestima bens materiais e notas perfeitas, e subestima o impacto do sono, da gratidão e do tempo de qualidade em família.",
    familyBenefitPtBr:
      "Reduz cobranças desgastantes em casa e abre espaço para celebrar progresso, esforço e bem-estar integral.",
    dinnerQuestions: [
      "O que você achava que traria muita alegria, mas acabou durando pouco?",
      "Qual pequena conquista desta semana merece ser celebrada hoje na mesa?",
      "Como podemos proteger melhor o nosso sono e descanso nesta semana?",
    ],
  },
  {
    id: "dweck-growth-mindset",
    title: "O poder do ainda: mentalidade de crescimento para jovens e famílias",
    speaker: "Carol Dweck",
    institution: "Stanford University · TED",
    youtubeId: "_X0mgOOSpLU",
    durationLabel: "10 min",
    permaPillar: "A",
    linkedLessonTitle: "Aula 05 · Virando o Jogo da Vida Real",
    summaryPtBr:
      "Demonstra como elogiar esforço, estratégia e persistência (em vez de rótulos fixos) ativa neuroplasticidade e fortalece a confiança dos estudantes diante de desafios escolares.",
    familyBenefitPtBr:
      "Ensina a família a trocar críticas que travam por perguntas encorajadoras usando a palavra mágica 'ainda'.",
    dinnerQuestions: [
      "Qual desafio difícil você enfrentou hoje e o que aprendeu tentando?",
      "Que habilidade você 'ainda' não domina, mas gostaria de treinar este mês?",
      "De que forma nossa família pode apoiar seus próximos passos sem pressão excessiva?",
    ],
  },
] as const;

export const FAMILY_POEM_LESSON_LINKS: readonly FamilyPoemLessonLink[] = [
  {
    id: "poema-aula-01-familia",
    title: "Poema da Aula 01 · A Felicidade Mora no Encontro",
    lessonRef: "Módulo 01 · As Grandes Mentiras Sobre Ser Feliz",
    tedId: "waldinger-good-life",
    excerptLines: [
      "Não cabe na vitrine o que acende o olhar,",
      "Nem na pressa do mundo que esquece de escutar.",
      "A ciência confirma o que o coração já sabia:",
      "Felicidade floresce quando a gente compartilha o dia.",
    ],
    neuroInsightPtBr:
      "Estudos de neuroaprendizagem (Dunn et al., Science) comprovam que compartilhar um gesto poético de gratidão com a família libera ocitocina, reduz cortisol e fixa na memória o aprendizado socioemocional da aula.",
    familyPracticeSteps: [
      "Leiam juntos o poema em voz alta em um momento calmo da casa.",
      "Assistam ao Vídeo TED de Harvard logo abaixo (12 min) e escolham uma pergunta para conversar.",
      "Deixem um pequeno bilhete de reconhecimento para alguém da família esta semana.",
    ],
  },
  {
    id: "poema-gratidao-professor",
    title: "Poema de Reconhecimento · Quem Ensina Acende Futuros",
    lessonRef: "Formação em Ciência da Felicidade · Vínculos Educativos",
    tedId: "dweck-growth-mindset",
    excerptLines: [
      "Em cada pergunta que abre um caminho,",
      "Em cada escuta que acolhe o espinho,",
      "Floresce a coragem de acreditar no 'ainda',",
      "Pois quem educa transforma uma vida inteira.",
    ],
    neuroInsightPtBr:
      "O reconhecimento autêntico entre família, estudante e escola fortalece o senso de propósito (PERMA M) e protege a saúde emocional docente.",
    familyPracticeSteps: [
      "Compartilhe este cartão com quem inspira sua jornada educativa.",
      "Assista ao TED sobre Mentalidade de Crescimento para multiplicar esse olhar em casa.",
      "Explore gratuitamente o Portal da Família para novas práticas semanais.",
    ],
  },
] as const;

export function sanitizeInviteText(raw: string | null | undefined, maxLen = 90): string {
  if (!raw) return "";
  let cleaned = "";
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (code >= 32 && code !== 127) {
      cleaned += raw[i];
    }
  }
  return cleaned.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

export function getFamilyTedById(tedId?: string | null): FamilyTedCatalogItem {
  if (!tedId) return FAMILY_TED_CATALOG[0];
  return (
    FAMILY_TED_CATALOG.find((item) => item.id === tedId) ??
    FAMILY_TED_CATALOG.find((item) =>
      item.title.toLowerCase().includes(tedId.toLowerCase()) ||
      item.speaker.toLowerCase().includes(tedId.toLowerCase()),
    ) ??
    FAMILY_TED_CATALOG[0]
  );
}

export function getFamilyPoemById(poemId?: string | null): FamilyPoemLessonLink {
  if (!poemId) return FAMILY_POEM_LESSON_LINKS[0];
  return (
    FAMILY_POEM_LESSON_LINKS.find((item) => item.id === poemId) ??
    FAMILY_POEM_LESSON_LINKS[0]
  );
}

export function resolveAppPublicOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "https://minhafelicidade.org.br";
}

export function buildFamilyInviteUrl(
  params: FamilyInviteParams,
  baseOrigin?: string,
): string {
  const origin = (baseOrigin || resolveAppPublicOrigin()).replace(/\/+$/, "");
  const query = new URLSearchParams();
  query.set("tipo", params.tipo);
  query.set("ted", params.tedId || "waldinger-good-life");
  if (params.poemId) query.set("poema", params.poemId);
  if (params.fromName) query.set("de", sanitizeInviteText(params.fromName, 60));
  if (params.toName) query.set("para", sanitizeInviteText(params.toName, 60));
  if (params.lessonTitle) query.set("aula", sanitizeInviteText(params.lessonTitle, 80));
  if (params.giftTitle) query.set("titulo", sanitizeInviteText(params.giftTitle, 90));
  if (params.offerorName) query.set("oferecimento", sanitizeInviteText(params.offerorName, 60));
  return `${origin}/familia/convite?${query.toString()}`;
}

export function parseFamilyInviteSearch(search: string): FamilyInviteParams {
  const params = new URLSearchParams(search);
  const rawTipo = params.get("tipo");
  const tipo: FamilyGiftKind =
    rawTipo === "poema" || rawTipo === "diploma" || rawTipo === "gentileza"
      ? rawTipo
      : "ted";
  return {
    tipo,
    tedId: sanitizeInviteText(params.get("ted"), 60) || "waldinger-good-life",
    poemId: sanitizeInviteText(params.get("poema"), 60) || undefined,
    fromName: sanitizeInviteText(params.get("de"), 60) || "Um(a) estudante da sua família",
    toName: sanitizeInviteText(params.get("para"), 60) || "Família",
    lessonTitle: sanitizeInviteText(params.get("aula"), 80) || undefined,
    giftTitle: sanitizeInviteText(params.get("titulo"), 90) || undefined,
    offerorName: sanitizeInviteText(params.get("oferecimento"), 60) || undefined,
  };
}

export interface FamilyConsentValidationResult {
  readonly ok: boolean;
  readonly error?: string;
}

export function validateFamilyQuickRegistration(input: {
  displayName: string;
  email: string;
  lgpdConsentAccepted: boolean;
  lgpdArt14Aware: boolean;
}): FamilyConsentValidationResult {
  const name = sanitizeInviteText(input.displayName, 120);
  const email = sanitizeInviteText(input.email, 140).toLowerCase();
  if (name.length < 2) {
    return { ok: false, error: "Informe seu nome completo para personalizar as boas-vindas." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Informe um e-mail válido (ou entre em 1 clique com Google)." };
  }
  if (!input.lgpdConsentAccepted || !input.lgpdArt14Aware) {
    return {
      ok: false,
      error:
        "Confirme os dois termos LGPD (privacidade familiar e proteção de menores Art. 14) para liberar o conteúdo.",
    };
  }
  return { ok: true };
}
