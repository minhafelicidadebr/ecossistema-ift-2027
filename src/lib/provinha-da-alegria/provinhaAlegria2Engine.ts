/**
 * Provinha da Alegria 2.0 — Motor Pedagógico, Roleta do Impacto Positivo,
 * Níveis de Benefícios, Evidências da Ciência de Fazer o Bem e Parceiros da Educação.
 *
 * Módulo 100% puro e determinístico (testável via node:test).
 */

export type ImpactCategoryId =
  | "individual"
  | "familia"
  | "escola"
  | "professor"
  | "sociedade";

export type BenefitTierId = "semente" | "flor" | "prisma";

export type NeurochemicalId = "dopamina" | "ocitocina" | "serotonina";

export interface MarketingPartnerProfile {
  readonly id: string;
  readonly name: string;
  readonly shortBadge: string;
  readonly category: "Instituto" | "Escola Parceira" | "Parceiro Cultural" | "Parceiro da Educação";
  readonly tagline: string;
  readonly accentHex: string;
  readonly sealMonogram: string;
  readonly benefitContribution: string;
}

export interface ScientificDoingGoodStudy {
  readonly id: string;
  readonly authorsAndYear: string;
  readonly journal: string;
  readonly headlineMetric: string;
  readonly summaryPtBr: string;
  readonly mechanismPtBr: string;
}

export interface ImpactWheelSlice {
  readonly id: ImpactCategoryId;
  readonly label: string;
  readonly shortLabel: string;
  readonly permaDimension: string;
  readonly permaCode: "P" | "E" | "R" | "M" | "A" | "V";
  readonly colorHex: string;
  readonly softTintHex: string;
  readonly darkTextHex: string;
  readonly neurochemicals: readonly NeurochemicalId[];
  readonly neurochemistryNote: string;
  readonly studyId: string;
  readonly giftPdfKind: "poema-familia" | "cartao-professor" | "voucher-individual" | "kit-escola" | "impacto-sociedade";
  readonly giftPdfButtonLabel: string;
  readonly tiers: Record<
    BenefitTierId,
    {
      readonly prizeTitle: string;
      readonly prizeDescription: string;
      readonly nextActionHint: string;
    }
  >;
  readonly aula1Poem?: {
    readonly title: string;
    readonly subtitle: string;
    readonly dedicationLine: string;
    readonly stanzas: readonly (readonly string[])[];
    readonly closingReflection: string;
  };
}

export interface BenefitTierDefinition {
  readonly id: BenefitTierId;
  readonly label: string;
  readonly subtitle: string;
  readonly modulesRequiredLabel: string;
  readonly accentHex: string;
}

export interface RoadmapStep {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
  readonly accentHex: string;
}

export const BENEFIT_TIERS: readonly BenefitTierDefinition[] = [
  {
    id: "semente",
    label: "Nível Semente",
    subtitle: "1º Diplominha · Descoberta",
    modulesRequiredLabel: "1 módulo concluído",
    accentHex: "#00C2CB",
  },
  {
    id: "flor",
    label: "Nível Flor",
    subtitle: "3+ Diplominhas · Vínculo & Cultura",
    modulesRequiredLabel: "3 módulos concluídos",
    accentHex: "#4EAD2B",
  },
  {
    id: "prisma",
    label: "Nível Prisma",
    subtitle: "Trilha Completa · Embaixador do Bem",
    modulesRequiredLabel: "5 módulos concluídos",
    accentHex: "#FEA917",
  },
] as const;

export const MARKETING_PARTNERS: readonly MarketingPartnerProfile[] = [
  {
    id: "instituto",
    name: "Instituto Felicidade para Todos",
    shortBadge: "Edição Oficial IFT",
    category: "Instituto",
    tagline: "Ciência aberta do bem-estar e educação positiva no Brasil",
    accentHex: "#0B6E75",
    sealMonogram: "IFT",
    benefitContribution: "Poemas ilustrados, trilhas abertas e selo educacional oficial",
  },
  {
    id: "escola-piloto",
    name: "Colégio Horizonte Vivo",
    shortBadge: "Escola Piloto 2026",
    category: "Escola Parceira",
    tagline: "Escola comprometida com saúde emocional e aprendizagem feliz",
    accentHex: "#4EAD2B",
    sealMonogram: "CHV",
    benefitContribution: "Atividades coletivas de clima escolar e celebração com famílias",
  },
  {
    id: "cultura-viva",
    name: "Rede Cine & Cultura Viva",
    shortBadge: "Parceiro da Educação · Cultura",
    category: "Parceiro Cultural",
    tagline: "Apoiando jovens leitores, teatro, cinema e museus com propósito",
    accentHex: "#D71765",
    sealMonogram: "CCV",
    benefitContribution: "Passes culturais promocionais e convites para experiências em família",
  },
  {
    id: "empresa-amiga",
    name: "Livraria & Café Aurora Social",
    shortBadge: "Parceiro da Educação · Impacto",
    category: "Parceiro da Educação",
    tagline: "Cada conquista estudantil multiplica leitura e gentileza na cidade",
    accentHex: "#D97706",
    sealMonogram: "AAS",
    benefitContribution: "Vales-leitura para estudantes e homenagens a professores da rede",
  },
] as const;

export const SCIENTIFIC_DOING_GOOD_STUDIES: readonly ScientificDoingGoodStudy[] = [
  {
    id: "dunn-2008",
    authorsAndYear: "Dunn, Aknin & Norton (2008)",
    journal: "Science · Vol. 319",
    headlineMetric: "+ Felicidade Pró-Social",
    summaryPtBr:
      "Participantes que usaram até pequenos valores em benefício de outras pessoas relataram níveis significativamente mais altos de felicidade do que quem gastou apenas consigo mesmo.",
    mechanismPtBr:
      "O cérebro interpreta gestos generosos como sinal de abundância e pertencimento, prolongando o bem-estar muito além do prazer passageiro.",
  },
  {
    id: "nelson-2016",
    authorsAndYear: "Nelson, Layous, Cole & Lyubomirsky (2016)",
    journal: "Emotion · APA",
    headlineMetric: "Mais Florescimento",
    summaryPtBr:
      "Em experimento randomizado de 6 semanas, praticar atos de bondade voltados aos outros gerou maiores ganhos de emoções positivas e florescimento psicológico do que focar apenas em autoindulgência.",
    mechanismPtBr:
      "Fazer o bem ativa empatia e propósito (M do PERMA), quebrando a adaptação hedônica típica de prêmios puramente individuais.",
  },
  {
    id: "curry-2018",
    authorsAndYear: "Curry et al. (2018)",
    journal: "Journal of Experimental Social Psychology",
    headlineMetric: "27 Estudos · d = 0,28",
    summaryPtBr:
      "Meta-análise reunindo 27 estudos experimentais e mais de 4.000 participantes confirmou um efeito positivo consistente e replicável de atos de gentileza sobre o bem-estar subjetivo.",
    mechanismPtBr:
      "Um tamanho de efeito d = 0,28 é considerado robusto em psicologia positiva — comparável a intervenções estruturadas de gratidão.",
  },
  {
    id: "post-2005",
    authorsAndYear: "Stephen Post (2005) · Helper's High",
    journal: "International Journal of Behavioral Medicine",
    headlineMetric: "Efeito Helper's High",
    summaryPtBr:
      "Ações altruístas e reconhecimento genuíno (como agradecer um professor ou familiar) ativam circuitos de recompensa social ligados à redução de estresse e maior vitalidade emocional.",
    mechanismPtBr:
      "A combinação de dopamina (conquista), ocitocina (vínculo) e serotonina (orgulho saudável) fortalece a consolidação da memória do que foi aprendido.",
  },
] as const;

export const PEDAGOGICAL_ROADMAP_STEPS: readonly RoadmapStep[] = [
  {
    stepNumber: "01",
    title: "Assista às aulas no seu ritmo",
    description:
      "Explore os vídeos curtos e as dinâmicas práticas da Ciência do Bem-Estar sem pressão.",
    accentHex: "#00C2CB",
  },
  {
    stepNumber: "02",
    title: "Provinha & Diplominha ao Vivo",
    description:
      "Responda 5 questões rápidas, digite seu nome e veja seu Diplominha de prestígio nascer na hora em PDF.",
    accentHex: "#4EAD2B",
  },
  {
    stepNumber: "03",
    title: "Gire a Roleta do Bem-Estar",
    description:
      "Concorra a benefícios para você, sua família, sua escola, seus professores ou causas sociais.",
    accentHex: "#FFBD0C",
  },
  {
    stepNumber: "04",
    title: "Espalhe o Bem & Fixe na Memória",
    description:
      "Baixe seu poema ou presente em PDF, compartilhe com quem importa e ative o ciclo científico de fazer o bem.",
    accentHex: "#D71765",
  },
] as const;

export const IMPACT_WHEEL_SLICES: readonly ImpactWheelSlice[] = [
  {
    id: "individual",
    label: "Individual · Desenvolvimento",
    shortLabel: "Individual",
    permaDimension: "Realização & Emoções Positivas (P + A)",
    permaCode: "A",
    colorHex: "#00B4BE",
    softTintHex: "#E8FAFA",
    darkTextHex: "#0A5A60",
    neurochemicals: ["dopamina", "serotonina"],
    neurochemistryNote:
      "Dopamina da conquista pessoal + serotonina da autoconfiança ao celebrar seu progresso real.",
    studyId: "post-2005",
    giftPdfKind: "voucher-individual",
    giftPdfButtonLabel: "Baixar Cartão-Passe Individual (PDF)",
    tiers: {
      semente: {
        prizeTitle: "Passe Descoberta + Guia de 7 Dias de Savoring",
        prizeDescription:
          "Você desbloqueou um cartão personalizado de conquista + desafio prático de 5 minutos/dia para desacelerar a adaptação hedônica.",
        nextActionHint: "Conclua 3 módulos para elevar seu passe para o Nível Flor com vantagens culturais.",
      },
      flor: {
        prizeTitle: "Acesso Promocional · Clube Cultura & Bem-Estar",
        prizeDescription:
          "Seu progresso libera vantagem especial em experiências de cinema, livrarias, parques ou oficinas criativas com Parceiros da Educação.",
        nextActionHint: "Faltam poucos passos para o Nível Prisma — Embaixador do Bem-Estar.",
      },
      prisma: {
        prizeTitle: "Passe Embaixador Prisma · Experiência Premium",
        prizeDescription:
          "Prioridade nos sorteios de experiências culturais, oficinas criativas e reconhecimento especial da rede de parceiros.",
        nextActionHint: "Compartilhe seu Diplominha com amigos e multiplique a corrente positiva.",
      },
    },
  },
  {
    id: "familia",
    label: "Família · Vínculo & Afeto",
    shortLabel: "Família",
    permaDimension: "Relacionamentos Positivos (R)",
    permaCode: "R",
    colorHex: "#D71765",
    softTintHex: "#FDF0F5",
    darkTextHex: "#9F1249",
    neurochemicals: ["ocitocina", "serotonina"],
    neurochemistryNote:
      "Ocitocina do vínculo afetivo: compartilhar uma descoberta da aula com a família transforma aprendizado em memória duradoura.",
    studyId: "dunn-2008",
    giftPdfKind: "poema-familia",
    giftPdfButtonLabel: "Baixar Poema Ilustrado da Aula 1 para a Família (PDF)",
    tiers: {
      semente: {
        prizeTitle: "Poema Ilustrado da Aula 1 · Presente para a Família (PDF)",
        prizeDescription:
          "Baseado na Aula 1 (O Falso Algoritmo e o Miswanting): um poema exclusivo assinado com o seu nome para baixar em PDF e emocionar sua família hoje.",
        nextActionHint: "Envie no grupo da família ou entregue impresso na mesa do jantar!",
      },
      flor: {
        prizeTitle: "Poema PDF + Convite de Experiência em Família",
        prizeDescription:
          "Além do Poema Ilustrado da Aula 1 em PDF, você desbloqueia participação em experiências culturais para curtir com quem você ama.",
        nextActionHint: "Combine 15 minutos sem celular para ler o poema juntos.",
      },
      prisma: {
        prizeTitle: "Kit Noite da Alegria em Família + Poema Colecionável",
        prizeDescription:
          "Poema edição especial em PDF + passe prioritário para passeios culturais familiares apoiados pelos parceiros do Instituto.",
        nextActionHint: "Experiências compartilhadas vencem bens materiais — ciência comprovada!",
      },
    },
    aula1Poem: {
      title: "O Mapa Secreto do Que Realmente Brilha",
      subtitle: "Poema inspirado na Aula 1 · Desvendando o Miswanting",
      dedicationLine: "Um presente de carinho e ciência compartilhado com a minha família",
      stanzas: [
        [
          "O mundo grita que a alegria mora longe,",
          "num filtro perfeito, num prêmio que passa,",
          "mas hoje aprendi que a mente se engana",
          "quando corre atrás do que brilha e se apaga.",
        ],
        [
          "A ciência chamou esse truque de engano:",
          "querer o que não nutre o peito por dentro.",
          "Mas quando eu paro, respiro e te escuto,",
          "descubro o tesouro que mora no tempo.",
        ],
        [
          "Não é o que a vitrine promete vender,",
          "é o riso na mesa, o abraço sem pressa,",
          "é saber que o amor que a gente cultiva",
          "é a fonte mais viva da nossa alegria.",
        ],
      ],
      closingReflection:
        "Estudos de Psicologia Positiva mostram que vínculos familiares e momentos simples saboreados juntos elevam o bem-estar muito mais do que qualquer conquista material passageira.",
    },
  },
  {
    id: "escola",
    label: "Escola · Clima & Turma",
    shortLabel: "Escola",
    permaDimension: "Engajamento & Pertencimento (E)",
    permaCode: "E",
    colorHex: "#4EAD2B",
    softTintHex: "#EEF9E9",
    darkTextHex: "#2B6A15",
    neurochemicals: ["dopamina", "ocitocina"],
    neurochemistryNote:
      "Pertencimento coletivo: quando uma conquista individual vira benefício para a turma, o clima escolar inteiro se ilumina.",
    studyId: "curry-2018",
    giftPdfKind: "kit-escola",
    giftPdfButtonLabel: "Baixar Kit Dinâmica Positiva para a Turma (PDF)",
    tiers: {
      semente: {
        prizeTitle: "Kit Mural das 3 Coisas Boas para a Turma (PDF)",
        prizeDescription:
          "Cartaz imprimível + roteiro de 5 minutos para ativar uma rodada de gratidão e leveza com seus colegas na sala de aula.",
        nextActionHint: "Leve o PDF para sua turma ou representante de sala testar nesta semana.",
      },
      flor: {
        prizeTitle: "Pontuação Coletiva da Escola + Kit Dinâmica Prismática",
        prizeDescription:
          "Sua aprovação soma energia coletiva (sem placar individual punitivo!) para desbloquear oficinas presenciais ou online para a escola.",
        nextActionHint: "Quanto mais colegas participam, maior o impacto positivo no clima escolar.",
      },
      prisma: {
        prizeTitle: "Selo Turma Embaixadora + Roda de Bem-Estar na Escola",
        prizeDescription:
          "Certificado coletivo para a turma + prioridade em palestras e dinâmicas gamificadas conduzidas pela rede do Instituto.",
        nextActionHint: "Mostre para a coordenação da sua escola este benefício coletivo!",
      },
    },
  },
  {
    id: "professor",
    label: "Professor · Gratidão",
    shortLabel: "Professor",
    permaDimension: "Reconhecimento & Significado (P + R)",
    permaCode: "P",
    colorHex: "#F59E0B",
    softTintHex: "#FFF8E6",
    darkTextHex: "#925200",
    neurochemicals: ["ocitocina", "serotonina"],
    neurochemistryNote:
      "Reconhecer um professor reduz a exaustão docente e aciona o efeito Helper's High em quem escreve e em quem recebe.",
    studyId: "nelson-2016",
    giftPdfKind: "cartao-professor",
    giftPdfButtonLabel: "Baixar Cartão-Poema de Gratidão para Professor (PDF)",
    tiers: {
      semente: {
        prizeTitle: "Cartão-Poema de Gratidão para um Professor Especial (PDF)",
        prizeDescription:
          "Um cartão poético ilustrado em PDF, ligado à Aula 1, pronto para baixar e enviar ao WhatsApp ou entregar em mãos a um professor que faz diferença na sua vida.",
        nextActionHint: "Um único gesto sincero de gratidão pode transformar a semana inteira de um educador.",
      },
      flor: {
        prizeTitle: "Cartão-Poema PDF + Mimo Docente de Parceiro",
        prizeDescription:
          "Além do Cartão-Poema personalizado em PDF, você indica um professor para concorrer a cortesias culturais e cafés de Parceiros da Educação.",
        nextActionHint: "Envie o cartão hoje e conte qual aula dele marcou você!",
      },
      prisma: {
        prizeTitle: "Homenagem Educador Prisma + Kit Bem-Estar Docente",
        prizeDescription:
          "Destaque especial para seu professor no programa Parceiros da Alegria + acesso prioritário ao Estúdio Educador IA.",
        nextActionHint: "Cuidar de quem ensina multiplica o bem-estar de centenas de alunos.",
      },
    },
    aula1Poem: {
      title: "Para Quem Acende Bússolas na Sala de Aula",
      subtitle: "Cartão-Poema de Gratidão · Inspirado na Aula 1 de Ciência do Bem-Estar",
      dedicationLine: "Com admiração e gratidão a um(a) professor(a) que transforma futuros",
      stanzas: [
        [
          "Num mundo apressado de telas e notas,",
          "que às vezes confunde vencer com correr,",
          "você nos lembra, com voz e presença,",
          "que aprender de verdade também é florescer.",
        ],
        [
          "Hoje na Aula 1 descobri um segredo:",
          "a mente se engana no que busca sozinha,",
          "mas quando um mestre confia na gente,",
          "acende uma luz que muda a nossa trilha.",
        ],
        [
          "Obrigado por cada pergunta pacientes,",
          "por acreditar antes mesmo de eu ver.",
          "Seu cuidado diário é ciência viva:",
          "multiplica coragem, sentido e prazer de aprender.",
        ],
      ],
      closingReflection:
        "Pesquisas de Psicologia Positiva mostram que expressar gratidão específica eleva o bem-estar de quem agradece e atua como poderoso antídoto contra o esgotamento docente.",
    },
  },
  {
    id: "sociedade",
    label: "Sociedade · Impacto Social",
    shortLabel: "Sociedade",
    permaDimension: "Propósito & Contribuição Social (M)",
    permaCode: "M",
    colorHex: "#7C3AED",
    softTintHex: "#F4F0FF",
    darkTextHex: "#5B21B6",
    neurochemicals: ["dopamina", "ocitocina", "serotonina"],
    neurochemistryNote:
      "Ativação tripla de propósito: contribuir para uma causa social cria o nível mais duradouro de significado (M do PERMA).",
    studyId: "dunn-2008",
    giftPdfKind: "impacto-sociedade",
    giftPdfButtonLabel: "Baixar Certificado de Missão Solidária (PDF)",
    tiers: {
      semente: {
        prizeTitle: "Missão Micro-Gentileza na Comunidade + Selo Social (PDF)",
        prizeDescription:
          "Desbloqueia um cartão de missão prática de gentileza urbana/comunitária para espalhar bem-estar real no seu bairro.",
        nextActionHint: "Pequenos atos voluntários geram efeito dominó comprovado em até 3 graus de conexão.",
      },
      flor: {
        prizeTitle: "Voto de Impacto Social · Parceiro da Educação",
        prizeDescription:
          "Sua conquista direciona pontos de apoio cultural/leitura patrocinados por Parceiros da Educação para projetos juvenis comunitários.",
        nextActionHint: "Empresas e escolas do bem convertem sua aprendizagem em impacto social real.",
      },
      prisma: {
        prizeTitle: "Embaixador de Impacto ODS + Doação Cultural Apoiada",
        prizeDescription:
          "Certificado de Embaixador Jovem ODS 3 & 4 + cota de livros ou ingressos culturais revertidos para jovens de escolas públicas parceiras.",
        nextActionHint: "Aprender a ser feliz fica ainda maior quando ajuda outra pessoa a sorrir também.",
      },
    },
  },
] as const;

export const PROVINHA_POPOUT_VOICE_SCRIPT_PT_BR =
  "Novidades por aqui! Agora, sempre que você concluir suas aulas, pode fazer a Provinha da Alegria, digitar o seu nome e ver o seu Diplominha de prestígio nascer na hora bem na sua frente! E o mais legal: logo depois você gira a nossa Roleta do Bem-Estar. Você pode ganhar benefícios para o seu desenvolvimento pessoal, um poema ilustrado em PDF para emocionar sua família, um cartão de gratidão para um professor especial, ações para a sua escola ou impacto positivo para a sociedade. A ciência comprova que fazer o bem para quem está ao nosso redor multiplica a nossa própria felicidade! Teste agora mesmo aqui nesta janela: digite seu nome no Diplominha e gire a roleta para ver a magia acontecer!";

export function getPartnerById(partnerId: string): MarketingPartnerProfile {
  return (
    MARKETING_PARTNERS.find((p) => p.id === partnerId) ?? MARKETING_PARTNERS[0]
  );
}

export function getStudyById(studyId: string): ScientificDoingGoodStudy {
  return (
    SCIENTIFIC_DOING_GOOD_STUDIES.find((s) => s.id === studyId) ??
    SCIENTIFIC_DOING_GOOD_STUDIES[0]
  );
}

export function getSliceById(id: ImpactCategoryId): ImpactWheelSlice {
  return IMPACT_WHEEL_SLICES.find((s) => s.id === id) ?? IMPACT_WHEEL_SLICES[0];
}

/**
 * Converte a rotação acumulada (em graus horários) da roda em qual fatia
 * parou exatamente sob o ponteiro fixo no topo (12 horas = 0°).
 *
 * Fatia i cobre o intervalo [i * sliceDeg, (i + 1) * sliceDeg) na roda sem rotação,
 * começando em 0° (topo) no sentido horário.
 * Quando a roda gira `rotationDeg` no sentido horário, o ponto original sob o topo (0°)
 * é `(360 - (rotationDeg % 360)) % 360`.
 */
export function resolveWheelSliceFromAngle(
  rotationDeg: number,
  sliceCount: number = IMPACT_WHEEL_SLICES.length,
): number {
  const safeCount = Math.max(1, sliceCount);
  const normalized = ((rotationDeg % 360) + 360) % 360;
  const pointerAngleOnWheel = (360 - normalized) % 360;
  const sliceDeg = 360 / safeCount;
  const idx = Math.floor(pointerAngleOnWheel / sliceDeg);
  return Math.min(safeCount - 1, Math.max(0, idx));
}

/**
 * Calcula um ângulo alvo determinístico (com voltas extras) para fazer a roda
 * parar confortavelmente dentro da fatia `targetSliceIndex` sob o ponteiro superior.
 */
export function computeSpinTargetAngle(
  currentRotationDeg: number,
  targetSliceIndex: number,
  extraTurns: number = 5,
  sliceCount: number = IMPACT_WHEEL_SLICES.length,
  offsetFraction: number = 0.5,
): number {
  const safeCount = Math.max(1, sliceCount);
  const clampedIdx = ((targetSliceIndex % safeCount) + safeCount) % safeCount;
  const clampedOffset = Math.min(0.82, Math.max(0.18, offsetFraction));
  const sliceDeg = 360 / safeCount;
  // Ângulo desejado na roda que deve alinhar ao ponteiro do topo (0°)
  const targetWheelAngle = clampedIdx * sliceDeg + sliceDeg * clampedOffset;
  // Rotação final mod 360 que coloca targetWheelAngle sob 0°
  const desiredMod = (360 - targetWheelAngle + 360) % 360;
  const currentMod = ((currentRotationDeg % 360) + 360) % 360;
  const deltaForward = (desiredMod - currentMod + 360) % 360;
  const fullTurns = Math.max(3, Math.floor(extraTurns)) * 360;
  return currentRotationDeg + fullTurns + deltaForward;
}

/**
 * Formata o nome digitado ao vivo pelo estudante para o Diplominha,
 * preservando a experiência de digitação imediata sem perder a elegância se vazio.
 */
export function formatLiveDiplomaName(rawName: string): {
  readonly displayText: string;
  readonly isPlaceholder: boolean;
} {
  const cleaned = rawName.replace(/\s+/g, " ").trim().slice(0, 64);
  if (!cleaned) {
    return {
      displayText: "Seu Nome Aqui",
      isPlaceholder: true,
    };
  }
  return {
    displayText: cleaned,
    isPlaceholder: false,
  };
}

export type ProvinhaPopoutTab = "metodo" | "diploma" | "roleta";

export const PROVINHA_POPOUT_OPEN_EVENT = "ift:open-provinha-novidade";

export function openProvinhaNovidadePopout(tab: ProvinhaPopoutTab = "metodo"): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(PROVINHA_POPOUT_OPEN_EVENT, { detail: { tab } }));
}

