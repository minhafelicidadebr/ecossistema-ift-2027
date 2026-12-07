/**
 * Pure decoupled engine for "Mural de Gentilezas & Reconhecimentos (Kudos da Turma)".
 * Implements:
 * - School class roster mapping (own class & cross-class recognition)
 * - Curated VIA Character Strengths / PERMA+V templates + Gift kinds (Poema, Vídeo TED, Cartão VIA)
 * - Profanity / bullying guardrail & input sanitization
 * - Strict LGPD Art. 14 Double-Consent State Machine:
 *     A kudo NEVER appears on the Collective Class Mural unless BOTH:
 *     (1) senderPublicConsent === true AND
 *     (2) recipientStatus === "approved_public"
 * - 1-click Hide & Report with immutable audit trail
 * - Healthy non-toxic Collective Class Kindness Thermometer & social badges
 */

export type KudoGiftKind = "poema" | "video_ted" | "cartao_via";

export type KudoRecipientStatus =
  | "pending_private"
  | "approved_public"
  | "kept_private"
  | "hidden_reported";

export type KudoRecipientDecision =
  | "approve_public"
  | "keep_private"
  | "hide_report";

export type PermaDimensionTag = "P" | "E" | "R" | "M" | "A" | "V";

export interface SchoolClassDef {
  id: string;
  name: string;
  gradeLabel: string;
  schoolName: string;
  accentHex: string;
  collectiveGoal: number;
}

export interface ClassmateProfile {
  id: string;
  displayName: string;
  initials: string;
  classId: string;
  role: "aluno" | "professor";
  avatarBgHex: string;
}

export interface KudoViaTemplate {
  id: string;
  viaStrength: string;
  permaPillar: PermaDimensionTag;
  permaLabel: string;
  title: string;
  defaultMessage: string;
  suggestedGiftKind: KudoGiftKind;
  giftTitle: string;
  giftSubtitle: string;
  tedReference?: {
    title: string;
    speaker: string;
    summaryPtBr: string;
    url: string;
  };
  poemExcerpt?: string;
}

export interface KudosAuditLogEntry {
  timestampIso: string;
  actorId: string;
  action:
    | "created_private"
    | "created_with_sender_public_consent"
    | "recipient_approved_public"
    | "recipient_kept_private"
    | "recipient_hidden_reported";
  note: string;
}

export interface ClassKudoRecord {
  id: string;
  createdAtIso: string;
  senderId: string;
  senderName: string;
  senderClassId: string;
  recipientId: string;
  recipientName: string;
  recipientClassId: string;
  templateId: string;
  viaStrength: string;
  permaPillar: PermaDimensionTag;
  giftKind: KudoGiftKind;
  giftTitle: string;
  message: string;
  /** LGPD Art. 14 Consent #1: explicit opt-in by the sender */
  senderPublicConsent: boolean;
  senderConsentAtIso: string;
  /** LGPD Art. 14 Consent #2: recipient controls visibility */
  recipientStatus: KudoRecipientStatus;
  recipientDecisionAtIso?: string;
  reportReason?: string;
  auditTrail: KudosAuditLogEntry[];
}

export interface ValidationResult {
  ok: boolean;
  sanitized: string;
  error?: string;
}

export interface ClassKindnessSummary {
  classId: string;
  className: string;
  publicApprovedCount: number;
  totalPositiveCount: number;
  collectiveGoal: number;
  thermometerPct: number;
  milestoneLabel: string;
  activeSendersCount: number;
  badgesEarned: {
    id: string;
    label: string;
    description: string;
    accentHex: string;
  }[];
}

export const DEMO_CURRENT_STUDENT: ClassmateProfile = {
  id: "stu_marina_9a",
  displayName: "Marina Oliveira",
  initials: "MO",
  classId: "turma_9a",
  role: "aluno",
  avatarBgHex: "#00B4D8",
};

export const DEMO_SCHOOL_CLASSES: SchoolClassDef[] = [
  {
    id: "turma_9a",
    name: "9º Ano A",
    gradeLabel: "Ensino Fundamental II",
    schoolName: "Escola Piloto Horizonte Vivo",
    accentHex: "#00B4D8",
    collectiveGoal: 15,
  },
  {
    id: "turma_1em_b",
    name: "1º EM B",
    gradeLabel: "Ensino Médio",
    schoolName: "Escola Piloto Horizonte Vivo",
    accentHex: "#48BB78",
    collectiveGoal: 15,
  },
  {
    id: "turma_2em_a",
    name: "2º EM A",
    gradeLabel: "Ensino Médio",
    schoolName: "Escola Piloto Horizonte Vivo",
    accentHex: "#F59E0B",
    collectiveGoal: 15,
  },
  {
    id: "turma_3em_a",
    name: "3º EM A",
    gradeLabel: "Ensino Médio",
    schoolName: "Escola Piloto Horizonte Vivo",
    accentHex: "#E83E8C",
    collectiveGoal: 15,
  },
];

export const DEMO_CLASSMATES: ClassmateProfile[] = [
  DEMO_CURRENT_STUDENT,
  {
    id: "stu_lucas_9a",
    displayName: "Lucas Ferreira",
    initials: "LF",
    classId: "turma_9a",
    role: "aluno",
    avatarBgHex: "#48BB78",
  },
  {
    id: "stu_sofia_9a",
    displayName: "Sofia Mendes",
    initials: "SM",
    classId: "turma_9a",
    role: "aluno",
    avatarBgHex: "#E83E8C",
  },
  {
    id: "stu_rafael_9a",
    displayName: "Rafael Costa",
    initials: "RC",
    classId: "turma_9a",
    role: "aluno",
    avatarBgHex: "#F59E0B",
  },
  {
    id: "prof_claudia_9a",
    displayName: "Profa. Cláudia Ribeiro",
    initials: "CR",
    classId: "turma_9a",
    role: "professor",
    avatarBgHex: "#D97706",
  },
  {
    id: "stu_beatriz_1emb",
    displayName: "Beatriz Nogueira",
    initials: "BN",
    classId: "turma_1em_b",
    role: "aluno",
    avatarBgHex: "#00B4D8",
  },
  {
    id: "stu_gabriel_1emb",
    displayName: "Gabriel Alencar",
    initials: "GA",
    classId: "turma_1em_b",
    role: "aluno",
    avatarBgHex: "#48BB78",
  },
  {
    id: "stu_helena_2ema",
    displayName: "Helena Duarte",
    initials: "HD",
    classId: "turma_2em_a",
    role: "aluno",
    avatarBgHex: "#E83E8C",
  },
  {
    id: "stu_tiago_3ema",
    displayName: "Tiago Santana",
    initials: "TS",
    classId: "turma_3em_a",
    role: "aluno",
    avatarBgHex: "#F59E0B",
  },
];

export const KUDO_VIA_TEMPLATES: KudoViaTemplate[] = [
  {
    id: "tpl_empatia_r",
    viaStrength: "Bondade & Empatia",
    permaPillar: "R",
    permaLabel: "Relacionamentos Positivos",
    title: "Você fez o meu dia mais leve",
    defaultMessage:
      "Obrigado(a) por me escutar com atenção e acolhimento. Sua presença deixa a nossa turma muito mais segura e feliz.",
    suggestedGiftKind: "poema",
    giftTitle: "Poema Ilustrado · A Ponte da Escuta",
    giftSubtitle: "Cartão-Poema com selo VIA de Bondade & Empatia",
    poemExcerpt:
      "Quem escuta sem pressa abre uma janela de paz.\nNa nossa sala, o seu cuidado transforma dias comuns em abrigo.",
  },
  {
    id: "tpl_ted_familia",
    viaStrength: "Gratidão",
    permaPillar: "R",
    permaLabel: "Relacionamentos Positivos",
    title: "Vídeo TED que lembrei de você",
    defaultMessage:
      "Lembrei de você vendo essa palestra sobre como bons vínculos protegem nossa saúde e alegria. Obrigado(a) pela parceria!",
    suggestedGiftKind: "video_ted",
    giftTitle: "TED Recomendado · O que faz uma vida boa? (Robert Waldinger)",
    giftSubtitle: "Estudo de 85 anos de Harvard sobre vínculos saudáveis",
    tedReference: {
      title: "What makes a good life? Lessons from the longest study on happiness",
      speaker: "Robert Waldinger (Harvard)",
      summaryPtBr:
        "Mostra cientificamente que conexões acolhedoras na escola e na família são o maior fator de proteção para a mente e o corpo.",
      url: "https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness",
    },
  },
  {
    id: "tpl_coragem_e",
    viaStrength: "Perseverança & Coragem",
    permaPillar: "A",
    permaLabel: "Realização & Propósito",
    title: "Admiro sua dedicação na turma",
    defaultMessage:
      "Vi o quanto você se esforçou no trabalho em grupo e ajudou todo mundo a não desistir. Você inspira nossa escola!",
    suggestedGiftKind: "cartao_via",
    giftTitle: "Cartão Força VIA · Coragem em Ação",
    giftSubtitle: "Reconhecimento positivo de perseverança e apoio coletivo",
  },
  {
    id: "tpl_humor_p",
    viaStrength: "Humor & Vitalidade",
    permaPillar: "P",
    permaLabel: "Emoções Positivas",
    title: "Sua energia boa contagia a sala",
    defaultMessage:
      "Seu jeito leve e respeitoso de fazer a turma sorrir nos momentos difíceis faz toda a diferença. Continue brilhando!",
    suggestedGiftKind: "poema",
    giftTitle: "Poema Ilustrado · Sorriso que Multiplica",
    giftSubtitle: "Cartão-Poema da Força VIA de Humor & Alegria",
    poemExcerpt:
      "Um riso gentil acende coragem onde havia cansaço.\nObrigado(a) por trazer leveza para a nossa jornada.",
  },
  {
    id: "tpl_lideranca_m",
    viaStrength: "Trabalho em Equipe",
    permaPillar: "M",
    permaLabel: "Sentido & Pertencimento",
    title: "Obrigado(a) por incluir todo mundo",
    defaultMessage:
      "Você sempre garante que ninguém fique de fora nas atividades. Esse cuidado constrói uma escola verdadeiramente humana.",
    suggestedGiftKind: "video_ted",
    giftTitle: "TED Recomendado · O poder da vulnerabilidade e pertencimento (Brené Brown)",
    giftSubtitle: "Como pertencimento real fortalece adolescentes e equipes",
    tedReference: {
      title: "The power of vulnerability",
      speaker: "Brené Brown",
      summaryPtBr:
        "Explica por que ambientes onde podemos ser autênticos e acolhidos aumentam a coragem de aprender e conviver.",
      url: "https://www.ted.com/talks/brene_brown_the_power_of_vulnerability",
    },
  },
];

const BLOCKED_SAFETY_TERMS = [
  "idiota",
  "burro",
  "burra",
  "imbecil",
  "otario",
  "otaria",
  "lixo",
  "feio",
  "feia",
  "horrivel",
  "odeio",
  "morre",
  "desgraca",
  "inutil",
  "ridiculo",
  "ridicula",
  "nojento",
  "nojenta",
  "babaca",
  "merda",
  "porra",
  "caralho",
  "puta",
  "fdp",
  "vtnc",
];

function stripAccents(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function stripControlChars(input: string): string {
  let out = "";
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    out += code < 32 || code === 127 ? " " : input[i];
  }
  return out;
}

export function sanitizeAndValidateKudosMessage(raw: string): ValidationResult {
  const cleaned = stripControlChars(String(raw || "").replace(/<[^>]*>/g, ""))
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length < 8) {
    return {
      ok: false,
      sanitized: cleaned,
      error: "Escreva pelo menos 8 caracteres de reconhecimento positivo.",
    };
  }

  if (cleaned.length > 180) {
    return {
      ok: false,
      sanitized: cleaned.slice(0, 180),
      error: "A mensagem deve ter no máximo 180 caracteres.",
    };
  }

  const normalized = ` ${stripAccents(cleaned).toLowerCase().replace(/[^a-z0-9\s]/g, " ")} `;
  for (const term of BLOCKED_SAFETY_TERMS) {
    if (normalized.includes(` ${term} `)) {
      return {
        ok: false,
        sanitized: cleaned,
        error:
          "O Mural de Gentilezas protege a escola contra palavras ofensivas. Reescreva com empatia e respeito.",
      };
    }
  }

  return { ok: true, sanitized: cleaned };
}

export interface CreateKudoInput {
  id?: string;
  nowIso?: string;
  sender: ClassmateProfile;
  recipient: ClassmateProfile;
  template: KudoViaTemplate;
  giftKind: KudoGiftKind;
  message: string;
  senderPublicConsent: boolean;
}

export function createKudoRecord(input: CreateKudoInput): {
  ok: boolean;
  record?: ClassKudoRecord;
  error?: string;
} {
  if (input.sender.id === input.recipient.id) {
    return {
      ok: false,
      error: "Escolha um colega ou educador para receber esta gentileza.",
    };
  }

  const validation = sanitizeAndValidateKudosMessage(input.message);
  if (!validation.ok) {
    return { ok: false, error: validation.error };
  }

  const nowIso = input.nowIso ?? new Date().toISOString();
  const id =
    input.id ??
    `kudo_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  const record: ClassKudoRecord = {
    id,
    createdAtIso: nowIso,
    senderId: input.sender.id,
    senderName: input.sender.displayName,
    senderClassId: input.sender.classId,
    recipientId: input.recipient.id,
    recipientName: input.recipient.displayName,
    recipientClassId: input.recipient.classId,
    templateId: input.template.id,
    viaStrength: input.template.viaStrength,
    permaPillar: input.template.permaPillar,
    giftKind: input.giftKind,
    giftTitle: input.template.giftTitle,
    message: validation.sanitized,
    senderPublicConsent: Boolean(input.senderPublicConsent),
    senderConsentAtIso: nowIso,
    // LGPD Art. 14: Always starts strictly private until the recipient explicitly decides.
    recipientStatus: "pending_private",
    auditTrail: [
      {
        timestampIso: nowIso,
        actorId: input.sender.id,
        action: input.senderPublicConsent
          ? "created_with_sender_public_consent"
          : "created_private",
        note: input.senderPublicConsent
          ? "Remetente autorizou exibição no Mural Coletivo caso o destinatário também aprove."
          : "Remetente optou por envio estritamente privado (não elegível ao Mural Coletivo).",
      },
    ],
  };

  return { ok: true, record };
}

/**
 * Applies the recipient's privacy decision under LGPD Art. 14 Double-Consent.
 * Invariant: Even if recipient tries to approve public display, if senderPublicConsent === false,
 * the record MUST stay "kept_private" (never exposed publicly without both consents).
 */
export function applyRecipientDecision(
  record: ClassKudoRecord,
  recipientActorId: string,
  decision: KudoRecipientDecision,
  options?: { nowIso?: string; reportReason?: string },
): ClassKudoRecord {
  if (record.recipientId !== recipientActorId) {
    return record;
  }

  const nowIso = options?.nowIso ?? new Date().toISOString();

  if (decision === "hide_report") {
    const reason = (options?.reportReason || "Ocultado pelo destinatário").slice(
      0,
      140,
    );
    return {
      ...record,
      recipientStatus: "hidden_reported",
      recipientDecisionAtIso: nowIso,
      reportReason: reason,
      auditTrail: [
        ...record.auditTrail,
        {
          timestampIso: nowIso,
          actorId: recipientActorId,
          action: "recipient_hidden_reported",
          note: `Ocultado imediatamente e registrado para revisão da coordenação (${reason}).`,
        },
      ],
    };
  }

  if (decision === "approve_public" && record.senderPublicConsent) {
    return {
      ...record,
      recipientStatus: "approved_public",
      recipientDecisionAtIso: nowIso,
      auditTrail: [
        ...record.auditTrail,
        {
          timestampIso: nowIso,
          actorId: recipientActorId,
          action: "recipient_approved_public",
          note: "Duplo consentimento LGPD Art. 14 concluído: exibido no Mural Coletivo da Turma.",
        },
      ],
    };
  }

  return {
    ...record,
    recipientStatus: "kept_private",
    recipientDecisionAtIso: nowIso,
    auditTrail: [
      ...record.auditTrail,
      {
        timestampIso: nowIso,
        actorId: recipientActorId,
        action: "recipient_kept_private",
        note:
          decision === "approve_public" && !record.senderPublicConsent
            ? "Mantido privado pois o remetente optou por envio exclusivo."
            : "Destinatário optou por guardar esta gentileza apenas na sua caixa privada.",
      },
    ],
  };
}

export function isEligibleForPublicMural(record: ClassKudoRecord): boolean {
  return (
    record.senderPublicConsent === true &&
    record.recipientStatus === "approved_public"
  );
}

export function getPublicMuralKudos(
  records: ClassKudoRecord[],
  classIdFilter?: string,
): ClassKudoRecord[] {
  return records
    .filter((rec) => {
      if (!isEligibleForPublicMural(rec)) return false;
      if (!classIdFilter || classIdFilter === "todas") return true;
      return (
        rec.recipientClassId === classIdFilter ||
        rec.senderClassId === classIdFilter
      );
    })
    .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
}

export function getReceivedPrivateKudos(
  records: ClassKudoRecord[],
  userId: string,
): ClassKudoRecord[] {
  return records
    .filter(
      (rec) =>
        rec.recipientId === userId && rec.recipientStatus !== "hidden_reported",
    )
    .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
}

export function computeClassKindnessSummary(
  records: ClassKudoRecord[],
  classId: string,
): ClassKindnessSummary {
  const cls =
    DEMO_SCHOOL_CLASSES.find((c) => c.id === classId) ?? DEMO_SCHOOL_CLASSES[0];
  const classRecords = records.filter(
    (r) =>
      r.recipientStatus !== "hidden_reported" &&
      (r.recipientClassId === cls.id || r.senderClassId === cls.id),
  );
  const publicApprovedCount = classRecords.filter(isEligibleForPublicMural).length;
  const totalPositiveCount = classRecords.length;
  const thermometerPct = Math.min(
    100,
    Math.round((totalPositiveCount / Math.max(1, cls.collectiveGoal)) * 100),
  );
  const activeSendersCount = new Set(classRecords.map((r) => r.senderId)).size;

  const milestoneLabel =
    thermometerPct >= 100
      ? "Meta Coletiva Alcançada · Turma Embaixadora da Gentileza!"
      : thermometerPct >= 60
        ? "Clima Escolar Florescendo · Rumo à meta coletiva da turma"
        : "Termômetro em Construção · Cada gesto conta para o bem coletivo";

  const badgesEarned: ClassKindnessSummary["badgesEarned"] = [];
  if (totalPositiveCount >= 1) {
    badgesEarned.push({
      id: "badge_ponte_empatia",
      label: "Ponte de Empatia",
      description: "Primeiras gentilezas trocadas com respeito na turma",
      accentHex: "#00B4D8",
    });
  }
  if (classRecords.some((r) => r.giftKind === "video_ted")) {
    badgesEarned.push({
      id: "badge_curador_ted",
      label: "Curador de Vídeos TED",
      description: "Compartilhou conhecimento científico com colegas e famílias",
      accentHex: "#48BB78",
    });
  }
  if (
    classRecords.some((r) => r.senderClassId !== r.recipientClassId)
  ) {
    badgesEarned.push({
      id: "badge_construtor_vinculos",
      label: "Construtor de Vínculos entre Turmas",
      description: "Espalhou reconhecimento positivo para além da própria sala",
      accentHex: "#E83E8C",
    });
  }

  return {
    classId: cls.id,
    className: cls.name,
    publicApprovedCount,
    totalPositiveCount,
    collectiveGoal: cls.collectiveGoal,
    thermometerPct,
    milestoneLabel,
    activeSendersCount,
    badgesEarned,
  };
}

export function createInitialDemoKudos(): ClassKudoRecord[] {
  return [
    {
      id: "kudo_seed_01",
      createdAtIso: "2026-12-05T14:20:00.000Z",
      senderId: "stu_lucas_9a",
      senderName: "Lucas Ferreira",
      senderClassId: "turma_9a",
      recipientId: "stu_marina_9a",
      recipientName: "Marina Oliveira",
      recipientClassId: "turma_9a",
      templateId: "tpl_empatia_r",
      viaStrength: "Bondade & Empatia",
      permaPillar: "R",
      giftKind: "poema",
      giftTitle: "Poema Ilustrado · A Ponte da Escuta",
      message:
        "Marina, obrigado por me ajudar a revisar a apresentação de biologia ontem sem pressa. Você deixou nossa equipe muito mais confiante!",
      senderPublicConsent: true,
      senderConsentAtIso: "2026-12-05T14:20:00.000Z",
      recipientStatus: "pending_private",
      auditTrail: [
        {
          timestampIso: "2026-12-05T14:20:00.000Z",
          actorId: "stu_lucas_9a",
          action: "created_with_sender_public_consent",
          note: "Aguardando decisão privada de Marina (LGPD Art. 14).",
        },
      ],
    },
    {
      id: "kudo_seed_02",
      createdAtIso: "2026-12-04T16:10:00.000Z",
      senderId: "stu_beatriz_1emb",
      senderName: "Beatriz Nogueira",
      senderClassId: "turma_1em_b",
      recipientId: "stu_marina_9a",
      recipientName: "Marina Oliveira",
      recipientClassId: "turma_9a",
      templateId: "tpl_ted_familia",
      viaStrength: "Gratidão",
      permaPillar: "R",
      giftKind: "video_ted",
      giftTitle: "TED Recomendado · O que faz uma vida boa? (Robert Waldinger)",
      message:
        "Adorei nosso debate no grêmio! Compartilho esse TED de Harvard que fala exatamente sobre vínculos que fazem bem.",
      senderPublicConsent: true,
      senderConsentAtIso: "2026-12-04T16:10:00.000Z",
      recipientStatus: "approved_public",
      recipientDecisionAtIso: "2026-12-04T17:05:00.000Z",
      auditTrail: [
        {
          timestampIso: "2026-12-04T16:10:00.000Z",
          actorId: "stu_beatriz_1emb",
          action: "created_with_sender_public_consent",
          note: "Remetente autorizou Mural Coletivo.",
        },
        {
          timestampIso: "2026-12-04T17:05:00.000Z",
          actorId: "stu_marina_9a",
          action: "recipient_approved_public",
          note: "Duplo consentimento LGPD Art. 14 concluído.",
        },
      ],
    },
    {
      id: "kudo_seed_03",
      createdAtIso: "2026-12-03T11:30:00.000Z",
      senderId: "stu_sofia_9a",
      senderName: "Sofia Mendes",
      senderClassId: "turma_9a",
      recipientId: "prof_claudia_9a",
      recipientName: "Profa. Cláudia Ribeiro",
      recipientClassId: "turma_9a",
      templateId: "tpl_lideranca_m",
      viaStrength: "Trabalho em Equipe",
      permaPillar: "M",
      giftKind: "cartao_via",
      giftTitle: "Cartão Força VIA · Pertencimento em Sala",
      message:
        "Professora Cláudia, suas dinâmicas de começo de aula fazem todo mundo se sentir ouvido e respeitado. Obrigada!",
      senderPublicConsent: true,
      senderConsentAtIso: "2026-12-03T11:30:00.000Z",
      recipientStatus: "approved_public",
      recipientDecisionAtIso: "2026-12-03T12:00:00.000Z",
      auditTrail: [
        {
          timestampIso: "2026-12-03T11:30:00.000Z",
          actorId: "stu_sofia_9a",
          action: "created_with_sender_public_consent",
          note: "Remetente autorizou Mural Coletivo.",
        },
        {
          timestampIso: "2026-12-03T12:00:00.000Z",
          actorId: "prof_claudia_9a",
          action: "recipient_approved_public",
          note: "Duplo consentimento LGPD Art. 14 concluído.",
        },
      ],
    },
    {
      id: "kudo_seed_04",
      createdAtIso: "2026-12-02T15:40:00.000Z",
      senderId: "stu_rafael_9a",
      senderName: "Rafael Costa",
      senderClassId: "turma_9a",
      recipientId: "stu_helena_2ema",
      recipientName: "Helena Duarte",
      recipientClassId: "turma_2em_a",
      templateId: "tpl_coragem_e",
      viaStrength: "Perseverança & Coragem",
      permaPillar: "A",
      giftKind: "poema",
      giftTitle: "Poema Ilustrado · Sorriso que Multiplica",
      message:
        "Valeu demais pelas dicas da olimpíada de matemática, Helena! Você explica com calma e incentiva a gente a tentar.",
      senderPublicConsent: true,
      senderConsentAtIso: "2026-12-02T15:40:00.000Z",
      recipientStatus: "approved_public",
      recipientDecisionAtIso: "2026-12-02T16:12:00.000Z",
      auditTrail: [
        {
          timestampIso: "2026-12-02T15:40:00.000Z",
          actorId: "stu_rafael_9a",
          action: "created_with_sender_public_consent",
          note: "Remetente autorizou Mural Coletivo.",
        },
        {
          timestampIso: "2026-12-02T16:12:00.000Z",
          actorId: "stu_helena_2ema",
          action: "recipient_approved_public",
          note: "Duplo consentimento LGPD Art. 14 concluído.",
        },
      ],
    },
  ];
}
