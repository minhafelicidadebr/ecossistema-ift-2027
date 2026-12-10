export type CrisisAudienceTab = "adolescentes" | "professores";
export type ScienceModalKind = "crise" | "ciencia" | "organizacional";

export interface IntersectionFlipCard {
  id: string;
  audience: CrisisAudienceTab;
  challengeMetric: string;
  challengeHeadline: string;
  challengeDetail: string;
  challengeSource: string;
  positiveMetric: string;
  positiveMetricLabel: string;
  positiveSource: string;
  scienceHeadline: string;
  scienceTurn: string;
  ecosystemAction: string;
  collectiveCue: string;
  accentHex: string;
  softGradientFrom: string;
  softGradientTo: string;
}

export interface CrisisDeepStat {
  id: string;
  audience: CrisisAudienceTab;
  value: string;
  numericPercent?: number;
  label: string;
  title: string;
  detail: string;
  source: string;
  accentHex: string;
}

export interface OrganizationalBenefitMetric {
  id: string;
  value: string;
  numericMagnitude: number;
  direction: "gain" | "reduction";
  label: string;
  interpretation: string;
  schoolAndOrgApplication: string;
  accentHex: string;
}

export interface FloralPhase {
  step: string;
  name: string;
  tagline: string;
  description: string;
  instruments: string;
  accentHex: string;
}

export interface GovernancePrinciple {
  id: string;
  title: string;
  summary: string;
  detail: string;
  accentHex: string;
}

export const CVV_SUPPORT_NOTICE = {
  title: "Acolhimento humano gratuito e sigiloso",
  text: "Se você ou alguém que você conhece está em sofrimento emocional, o CVV (Centro de Valorização da Vida) atende gratuitamente, 24 horas por dia: ligue 188 ou acesse cvv.org.br.",
} as const;

export const YALE_INDEPENDENCE_NOTICE =
  "Iniciativa educacional brasileira independente desenvolvida pelo Instituto Felicidade para Todos. Inspirada em pesquisas acadêmicas públicas da ciência do bem-estar, sem afiliação, patrocínio, certificação ou endosso de Yale University ou Coursera.";

export const LYUBOMIRSKY_DONUT_SLICES = [
  {
    id: "genetica",
    label: "Base genética",
    percent: 50,
    color: "#94A3B8",
    note: "Ponto de partida biológico e temperamental",
  },
  {
    id: "circunstancias",
    label: "Circunstâncias externas",
    percent: 10,
    color: "#FEA917",
    note: "Bens materiais, status e eventos passageiros",
  },
  {
    id: "treinavel",
    label: "Hábitos, pensamentos e relações (Treinável)",
    percent: 40,
    color: "#0B6E75",
    note: "Margem de neuroplasticidade ativa onde a ciência e a comunidade atuam",
  },
] as const;

/** Cartas interativas de intersecção: "Você sabia? -> Como enfrentamos juntos com ciência" */
export const INTERSECTION_FLIP_CARDS: readonly IntersectionFlipCard[] = [
  // Adolescentes
  {
    id: "ado-tristeza",
    audience: "adolescentes",
    challengeMetric: "41%",
    challengeHeadline: "das meninas se sentem tristes na maioria dos dias",
    challengeDetail:
      "Entre adolescentes de 13 a 17 anos, 30% relatam tristeza frequente — chegando a 41% entre meninas, quase 2,5x mais que meninos.",
    challengeSource: "PeNSE / IBGE 2024",
    positiveMetric: "40%",
    positiveMetricLabel: "da felicidade é treinável todos os dias",
    positiveSource: "Lyubomirsky (2008)",
    scienceHeadline: "Neuroplasticidade em ação",
    scienceTurn:
      "O cérebro adolescente recalibra o viés de negatividade quando pratica atenção intencional, gratidão específica e micro-rituais positivos.",
    ecosystemAction: "Diário das 3 Coisas Boas + PERMA Lab",
    collectiveCue: "Vamos treinar a alegria juntos",
    accentHex: "#D71765",
    softGradientFrom: "#FFF8FB",
    softGradientTo: "#FFFDF6",
  },
  {
    id: "ado-preocupacao",
    audience: "adolescentes",
    challengeMetric: "61%",
    challengeHeadline: "vivem com preocupação excessiva diária",
    challengeDetail:
      "A pressão escolar, a incerteza sobre o futuro e o ritmo hiperconectado mantêm mais de seis em cada dez jovens em estado crônico de alerta.",
    challengeSource: "PeNSE / IBGE 2024",
    positiveMetric: "60 seg",
    positiveMetricLabel: "de prática já ajudam a acalmar a mente",
    positiveSource: "Neurociência afetiva & regulação",
    scienceHeadline: "Respirar, nomear e retomar o foco",
    scienceTurn:
      "Técnicas validadas de respiração fisiológica e nomeação emocional reduzem o pico da ansiedade e devolvem clareza para aprender e viver.",
    ecosystemAction: "Tutora AlegrIA 24h + Dinâmicas Ativas",
    collectiveCue: "Vamos desacelerar juntos",
    accentHex: "#0B6E75",
    softGradientFrom: "#F2FDFD",
    softGradientTo: "#FFFDF7",
  },
  {
    id: "ado-pertencimento",
    audience: "adolescentes",
    challengeMetric: "33%",
    challengeHeadline: "sentem que ninguém se preocupa com elas",
    challengeDetail:
      "O isolamento emocional é um dos maiores aceleradores de sofrimento juvenil — mas pertencimento coletivo é o fator de proteção mais potente na ciência.",
    challengeSource: "World Happiness Report 2024 (Oxford + Gallup)",
    positiveMetric: "+16,3%",
    positiveMetricLabel: "do ganho acadêmico vem de vínculos reais",
    positiveSource: "Estudo do Butão · Seligman & Adler",
    scienceHeadline: "Missões coletivas sem placar individual",
    scienceTurn:
      "Quando a escola celebra conquistas cooperativas em vez de rankings excludentes, o pertencimento protege a mente e acelera o aprendizado.",
    ecosystemAction: "Temporadas Coletivas + Rodas de Conexão",
    collectiveCue: "Ninguém fica para trás · Vamos juntos",
    accentHex: "#4EAD2B",
    softGradientFrom: "#F4FBF2",
    softGradientTo: "#FFFDF6",
  },
  {
    id: "ado-redes",
    audience: "adolescentes",
    challengeMetric: ">40%",
    challengeHeadline: "insatisfação corporal & impacto passivo das redes",
    challengeDetail:
      "Mais de 40% dos adolescentes estão insatisfeitos com a própria imagem corporal, e a Geração Z registra a maior queda de felicidade em 15 anos em países ocidentais.",
    challengeSource: "PeNSE / IBGE 2024 · World Happiness Report 2024",
    positiveMetric: "+11 pts",
    positiveMetricLabel: "ganho percentil no desempenho escolar",
    positiveSource: "Durlak et al. · 270.034 alunos",
    scienceHeadline: "Desvendando o que traz felicidade de verdade",
    scienceTurn:
      "Inspirado nas pesquisas do curso mais concorrido da história de Yale, o Módulo 1 desmonta com humor as armadilhas da comparação e dos likes.",
    ecosystemAction: "Módulo 1 Grátis: 'As Mentiras sobre Felicidade'",
    collectiveCue: "Vamos virar o jogo juntos",
    accentHex: "#D97706",
    softGradientFrom: "#FFFBEB",
    softGradientTo: "#FFF8F1",
  },

  // Professores
  {
    id: "prof-estrutural",
    audience: "professores",
    challengeMetric: "97,6%",
    challengeHeadline: "associam adoecimento mental ao ambiente de trabalho",
    challengeDetail:
      "Mais de 150 mil professores foram afastados em 2023 no Brasil — mostrando que o desafio é sistêmico e pede cuidado institucional, não culpa individual.",
    challengeSource: "Apeoesp / Ministério da Previdência (2026)",
    positiveMetric: "+70%",
    positiveMetricLabel: "mais colaboradores prosperando em equipes muito engajadas",
    positiveSource: "Gallup · meta-análise Q12 (2024)",
    scienceHeadline: "Cuidar de quem ensina é cuidar do futuro",
    scienceTurn:
      "Unindo o Curso Ciência da Felicidade (7 Eixos) e o Playbook NR-1 à rotina escolar, a gestão fortalece o ambiente psicossocial inteiro.",
    ecosystemAction: "Formação 7 Eixos + Playbook NR-1 Escolar",
    collectiveCue: "Vamos cuidar de quem cuida",
    accentHex: "#0B6E75",
    softGradientFrom: "#F2FDFD",
    softGradientTo: "#FFFDF7",
  },
  {
    id: "prof-exaustao",
    audience: "professores",
    challengeMetric: "72%",
    challengeHeadline: "relatam exaustão emocional severa",
    challengeDetail:
      "Quem sustenta o acolhimento dos jovens todos os dias está no limite. Sem regeneração emocional da equipe, nenhuma reforma pedagógica se mantém.",
    challengeSource: "CNTE / Fiocruz (2025)",
    positiveMetric: "-70%",
    positiveMetricLabel: "de burnout frequente entre quem se sente apoiado pelo gestor",
    positiveSource: "Gallup · Employee Burnout (2018)",
    scienceHeadline: "Energia renovada com ciência prática",
    scienceTurn:
      "Culturas que integram micro-rituais de vitalidade, apoio entre pares e ferramentas prontas protegem a saúde mental docente o ano todo.",
    ecosystemAction: "Rituais de Vitalidade + Estúdio Educador IA",
    collectiveCue: "Vamos regenerar a sala dos professores",
    accentHex: "#D71765",
    softGradientFrom: "#FFF8FB",
    softGradientTo: "#FFFDF6",
  },
  {
    id: "prof-burnout",
    audience: "professores",
    challengeMetric: "+800%",
    challengeHeadline: "aumento de Burnout em 4 anos no Brasil",
    challengeDetail:
      "Afastamentos por saúde mental cresceram 15% apenas entre 2024 e 2025, pressionando escolas públicas e privadas a adotarem gestão preventiva auditável.",
    challengeSource: "DIEESE / Fundacentro / G1 (2025)",
    positiveMetric: "-78%",
    positiveMetricLabel: "de absenteísmo em equipes muito engajadas",
    positiveSource: "Gallup · meta-análise Q12 (2024)",
    scienceHeadline: "Prevenção orientada por dados éticos",
    scienceTurn:
      "FIB-T, COPSOQ II e PERMA+V com anonimato rigoroso (k ≥ 5) transformam sinais precoces em ações coletivas antes do esgotamento.",
    ecosystemAction: "Matriz Científica NR-1 + Painel Agregado (k ≥ 5)",
    collectiveCue: "Vamos prevenir antes de adoecer",
    accentHex: "#D97706",
    softGradientFrom: "#FFFBEB",
    softGradientTo: "#FFF8F1",
  },
  {
    id: "prof-apagao",
    audience: "professores",
    challengeMetric: "50%",
    challengeHeadline: "não recomendariam a carreira docente hoje",
    challengeDetail:
      "Projeções apontam déficit de até 235 mil professores na educação básica até 2040 — e reter educadores exige devolver sentido, autonomia e suporte real.",
    challengeSource: "Revista Educação / CNTE (2026)",
    positiveMetric: "-51%",
    positiveMetricLabel: "de rotatividade em equipes muito engajadas (organizações de baixa rotatividade)",
    positiveSource: "Gallup · meta-análise Q12 (2024)",
    scienceHeadline: "Sentido, pertencimento e criatividade",
    scienceTurn:
      "Ambientes que cultivam bem-estar científico retêm talentos, ampliam a criatividade pedagógica e devolvem o prazer de ensinar em comunidade.",
    ecosystemAction: "Ecossistema Escolar 360° (Alunos + Equipe)",
    collectiveCue: "Vamos florescer a escola juntos",
    accentHex: "#4EAD2B",
    softGradientFrom: "#F4FBF2",
    softGradientTo: "#FFFDF6",
  },
];

/** Dados aprofundados da Crise Brasil 2024–2026 (Modal Crise + Página Manifesto) */
export const CRISIS_DEEP_STATS: readonly CrisisDeepStat[] = [
  // Adolescentes
  {
    id: "stat-ado-tristeza",
    audience: "adolescentes",
    value: "41%",
    numericPercent: 41,
    label: "Meninas tristes na maioria dos dias",
    title: "Tristeza & Sofrimento",
    detail:
      "30% dos estudantes de 13 a 17 anos sentem-se tristes sempre ou na maioria das vezes. Entre meninas, esse número sobe para 41% — quase 2,5x mais que meninos.",
    source: "PeNSE / IBGE 2024",
    accentHex: "#D71765",
  },
  {
    id: "stat-ado-autolesao",
    audience: "adolescentes",
    value: "43%",
    numericPercent: 43,
    label: "Meninas com ideação de autolesão (12m)",
    title: "Sinal de Alerta & Desesperança",
    detail:
      "43% das meninas relataram ideação de autolesão em 12 meses e 25% disseram acreditar que a vida não vale a pena ser vivida — o dobro dos meninos (12%).",
    source: "PeNSE / IBGE 2024",
    accentHex: "#BE123C",
  },
  {
    id: "stat-ado-preocupacao",
    audience: "adolescentes",
    value: "61%",
    numericPercent: 61,
    label: "Preocupação excessiva diária",
    title: "Ansiedade & Sobrecarga Mental",
    detail:
      "Mais de seis em cada dez estudantes convivem com preocupação excessiva diária, acompanhada de mais de 40% de insatisfação com a própria imagem corporal (em piora contínua desde 2015).",
    source: "PeNSE / IBGE 2024",
    accentHex: "#FEA917",
  },
  {
    id: "stat-ado-redes",
    audience: "adolescentes",
    value: "33%",
    numericPercent: 33,
    label: "Sentem que ninguém se preocupa",
    title: "Desconexão & Redes Sociais",
    detail:
      "Um terço dos jovens relata sentir que ninguém se preocupa com eles. A Geração Z em países ocidentais registra a maior queda de felicidade em 15 anos, fortemente correlacionada ao uso passivo de redes.",
    source: "World Happiness Report 2024 (Oxford + Gallup)",
    accentHex: "#0B6E75",
  },

  // Professores
  {
    id: "stat-prof-estrutural",
    audience: "professores",
    value: "97,6%",
    numericPercent: 98,
    label: "Associam adoecimento ao trabalho",
    title: "Adoecimento Estrutural",
    detail:
      "97,6% dos profissionais da educação pública estadual de SP associam seu adoecimento mental ao ambiente de trabalho. Mais de 150 mil professores foram afastados em 2023.",
    source: "Apeoesp / Ministério da Previdência (2026)",
    accentHex: "#D71765",
  },
  {
    id: "stat-prof-exaustao",
    audience: "professores",
    value: "72%",
    numericPercent: 72,
    label: "Exaustão emocional severa",
    title: "Síndrome de Burnout (+800%)",
    detail:
      "A síndrome de Burnout cresceu mais de 800% no Brasil em 4 anos. 72% dos professores relatam exaustão emocional e os afastamentos por saúde mental subiram 15% entre 2024 e 2025.",
    source: "CNTE / Fiocruz (2025) · DIEESE / Fundacentro / G1 (2025)",
    accentHex: "#FEA917",
  },
  {
    id: "stat-prof-silencioso",
    audience: "professores",
    value: "28%",
    numericPercent: 28,
    label: "Pensamentos suicidas (rede estadual SC)",
    title: "Sofrimento Silencioso",
    detail:
      "28% dos professores da rede estadual de Santa Catarina relataram pensamentos suicidas entre 2021 e 2024. Ansiedade, cansaço excessivo e distúrbios do sono lideram os sintomas.",
    source: "5ª Pesquisa de Saúde Docente Sinte-SC / UFSC (2025)",
    accentHex: "#BE123C",
  },
  {
    id: "stat-prof-apagao",
    audience: "professores",
    value: "235 mil",
    numericPercent: 50,
    label: "Déficit docente projetado até 2040",
    title: "Risco de Apagão Docente",
    detail:
      "Metade dos professores (50%) afirma que não recomendaria a carreira docente. A projeção aponta déficit de até 235 mil professores na educação básica até 2040.",
    source: "Revista Educação / CNTE (2026)",
    accentHex: "#0B6E75",
  },
];

/**
 * Gallup, meta-análise Q12 (11ª ed., 2024): equipes no quartil superior de engajamento
 * comparadas às do quartil inferior. Associações observadas, não efeito garantido.
 * Números antes atribuídos a "Delivering Happiness / Achor / Seligman" (+300% inovação,
 * +45% adaptabilidade, -59%, -48%, 4x burnout) foram retirados por falta de fonte primária
 * (auditoria de fontes, dez/2026).
 */
export const ORGANIZATIONAL_BENEFITS: readonly OrganizationalBenefitMetric[] = [
  {
    id: "lucratividade",
    value: "+23%",
    numericMagnitude: 23,
    direction: "gain",
    label: "Lucratividade",
    interpretation: "Unidades no quartil superior de engajamento tiveram, em média, 23% mais lucratividade que as do quartil inferior.",
    schoolAndOrgApplication: "Sustentabilidade financeira de redes e empresas que cuidam do engajamento das equipes.",
    accentHex: "#0B6E75",
  },
  {
    id: "produtividade",
    value: "+18%",
    numericMagnitude: 18,
    direction: "gain",
    label: "Produtividade (vendas)",
    interpretation: "Média de 18% mais produtividade em vendas (e 14% em produção) no quartil superior de engajamento.",
    schoolAndOrgApplication: "Melhor aproveitamento do tempo pedagógico e operacional.",
    accentHex: "#FEA917",
  },
  {
    id: "bem-estar",
    value: "+70%",
    numericMagnitude: 70,
    direction: "gain",
    label: "Colaboradores prosperando",
    interpretation: "Equipes muito engajadas tiveram 70% mais colaboradores classificados como prosperando em bem-estar.",
    schoolAndOrgApplication: "Equipes escolares e corporativas com mais energia e saúde emocional.",
    accentHex: "#4EAD2B",
  },
  {
    id: "turnover",
    value: "-51%",
    numericMagnitude: 51,
    direction: "reduction",
    label: "Rotatividade",
    interpretation: "51% menos rotatividade em organizações de baixa rotatividade e 21% menos nas de alta rotatividade.",
    schoolAndOrgApplication: "Retenção de educadores experientes e redução do apagão docente.",
    accentHex: "#D71765",
  },
  {
    id: "acidentes",
    value: "-63%",
    numericMagnitude: 63,
    direction: "reduction",
    label: "Incidentes de segurança",
    interpretation: "Unidades no quartil superior de engajamento registraram 63% menos incidentes de segurança.",
    schoolAndOrgApplication: "Ambientes escolares e corporativos mais seguros e em conformidade NR-1.",
    accentHex: "#0B6E75",
  },
  {
    id: "absenteismo",
    value: "-78%",
    numericMagnitude: 78,
    direction: "reduction",
    label: "Absenteísmo",
    interpretation: "Unidades no quartil superior de engajamento tiveram 78% menos absenteísmo.",
    schoolAndOrgApplication: "Continuidade letiva preservada para estudantes e estabilidade para a gestão.",
    accentHex: "#4EAD2B",
  },
  {
    id: "qualidade",
    value: "-32%",
    numericMagnitude: 32,
    direction: "reduction",
    label: "Defeitos de qualidade",
    interpretation: "Unidades no quartil superior de engajamento tiveram 32% menos defeitos de qualidade.",
    schoolAndOrgApplication: "Processos mais consistentes e menos retrabalho.",
    accentHex: "#D71765",
  },
];

export const FLORAL_METHODOLOGY_PHASES: readonly FloralPhase[] = [
  {
    step: "01",
    name: "Mensurar",
    tagline: "Diagnóstico ético sem expor indivíduos",
    description:
      "Mapeamos o ponto de partida real com instrumentos reconhecidos pela ciência (FIB, PERMA+V, VIA e COPSOQ II), respeitando privacidade por design e regra de anonimato k ≥ 5.",
    instruments: "Mini PERMA+V · FIB-T · VIA · COPSOQ II",
    accentHex: "#0B6E75",
  },
  {
    step: "02",
    name: "Educar",
    tagline: "Ciência acessível em linguagem viva",
    description:
      "Traduzimos neurociência afetiva, psicologia positiva e economia comportamental em microaprendizagens em português — inspiradas na ciência do curso mais concorrido da história de Yale.",
    instruments: "5 Módulos Jovens · 7 Eixos Adultos/Docentes",
    accentHex: "#FEA917",
  },
  {
    step: "03",
    name: "Transformar",
    tagline: "Hábitos coletivos, divertidos e treináveis",
    description:
      "Conhecimento sem prática não muda o cérebro. Ativamos os 40% treináveis da felicidade com rituais de 60 segundos, missões cooperativas, PERMA Lab e acompanhamento da Tutora AlegrIA.",
    instruments: "PERMA Lab · Missões Coletivas · AlegrIA",
    accentHex: "#D71765",
  },
  {
    step: "04",
    name: "Evoluir",
    tagline: "Evidências auditáveis e impacto ODS",
    description:
      "Acompanhamos a evolução agregada ao longo de temporadas (5 a 10 semanas), alimentando decisões pedagógicas, planos NR-1 e metas conectadas aos Objetivos de Desenvolvimento Sustentável.",
    instruments: "Painel k ≥ 5 · Playbook NR-1 · ODS 3, 4 e 8",
    accentHex: "#4EAD2B",
  },
];

export const GOVERNANCE_PRINCIPLES: readonly GovernancePrinciple[] = [
  {
    id: "privacidade",
    title: "Privacidade por Design",
    summary: "LGPD Art. 14 + supressão automática k ≥ 5",
    detail:
      "Relatos pessoais e conversas com a IA pertencem exclusivamente ao participante. Gestores visualizam apenas indicadores agregados de grupos com no mínimo 5 respondentes.",
    accentHex: "#0B6E75",
  },
  {
    id: "sem-placar",
    title: "Sem Placar Individual Punitivo",
    summary: "Gamificação cooperativa e pró-social",
    detail:
      "Substituímos rankings excludentes por missões coletivas, auto-evolução e celebração do cuidado mútuo — evitando que a tecnologia reproduza a pressão tóxica das redes sociais.",
    accentHex: "#D71765",
  },
  {
    id: "evidencias",
    title: "Evidências Auditáveis",
    summary: "Rastreabilidade científica de cada dinâmica",
    detail:
      "Cada recomendação da nossa matriz nasce de literatura revisada por pares (Seligman, Adler, Lyubomirsky, Durlak, Brackett, Santos, Furtado, Kristensen), jamais de achismo.",
    accentHex: "#FEA917",
  },
  {
    id: "impacto-ods",
    title: "Impacto ODS & Bem Comum",
    summary: "Saúde mental (ODS 3), Educação (ODS 4) e Trabalho Digno (ODS 8)",
    detail:
      "Nossa boa intenção é estrutural: democratizar o acesso gratuito para jovens e cidadãos, financiar inovação via ecossistema institucional e gerar impacto social mensurável.",
    accentHex: "#4EAD2B",
  },
];
