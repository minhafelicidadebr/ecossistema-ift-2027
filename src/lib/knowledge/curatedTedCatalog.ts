/**
 * Catálogo Auditado de 45 TED Talks (Lotes 1 a 9) — Ciência da Felicidade, PERMA+V, FIB e ODS
 *
 * Protocolo Anti-Alucinação (PAA):
 * - Todos os 45 registros possuem URL direta e URL de embed PT-BR oficiais do TED.com.
 * - Classificados como Nível de Evidência N4 (Divulgação Científica Curada).
 * - Notas PAA obrigatórias aplicadas em TED-006 (anti-neuromito hemisférios),
 *   TED-012 (atualização US$ 75k / Killingsworth, Kahneman & Mellers 2023 PNAS) e
 *   TED-044 (heurística retórica de palestra sobre "90%" e "31%").
 */

import type { EvidenceLevel, PermaPillar } from "./canonicalEvidenceRegistry.ts";
import { TED_PERMA_CATALOG, type TedVideoProvider } from "../../data/tedPermaCatalog.ts";

export interface CuratedTedTalk {
  readonly id: string;
  readonly batch: number;
  readonly batchTheme: string;
  readonly titlePtBr: string;
  readonly originalTitle: string;
  readonly speaker: string;
  readonly year: number;
  readonly videoProvider: TedVideoProvider;
  readonly directUrl: string;
  readonly embedUrlPtBr: string;
  readonly thumbnailUrl: string;
  readonly fallbackThumbnailUrl?: string;
  readonly evidenceLevel: EvidenceLevel;
  readonly permaPillars: readonly PermaPillar[];
  readonly axisNumbers: readonly number[];
  readonly fibDomain: string;
  readonly primaryOds: string;
  readonly centralThesisPtBr: string;
  readonly reflectionPromptPtBr: string;
  readonly paaCautionNote?: string;
  readonly paaVerified: true;
}

type RawCuratedTedTalk = Omit<
  CuratedTedTalk,
  "videoProvider" | "thumbnailUrl" | "fallbackThumbnailUrl"
>;

const TED_EMBED = (slug: string) => `https://embed.ted.com/talks/lang/pt-br/${slug}`;
const TED_DIRECT = (slug: string) => `https://www.ted.com/talks/${slug}`;

const RAW_CURATED_TED_CATALOG: readonly RawCuratedTedTalk[] = [
  // ─── LOTE 1 · Pais Fundadores & Pilares Empíricos ──────────────────────────
  {
    id: "TED-001",
    batch: 1,
    batchTheme: "Pilares da Psicologia Positiva",
    titlePtBr: "A nova era da psicologia positiva",
    originalTitle: "The new era of positive psychology",
    speaker: "Martin Seligman",
    year: 2004,
    directUrl: TED_DIRECT("martin_seligman_the_new_era_of_positive_psychology"),
    embedUrlPtBr: TED_EMBED("martin_seligman_the_new_era_of_positive_psychology"),
    evidenceLevel: "N4",
    permaPillars: ["M", "E", "P"],
    axisNumbers: [1],
    fibDomain: "Bem-estar Psicológico",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Propõe expandir a psicologia além do reparo da patologia para cultivar forças, distinguindo Vida Agradável, Vida Engajada (Flow) e Vida Significativa.",
    reflectionPromptPtBr:
      "Na sua semana, qual atividade traz mais engajamento profundo e sentido além do prazer passageiro?",
    paaVerified: true,
  },
  {
    id: "TED-002",
    batch: 1,
    batchTheme: "Pilares da Psicologia Positiva",
    titlePtBr: "Flow, o segredo da felicidade",
    originalTitle: "Flow, the secret to happiness",
    speaker: "Mihaly Csikszentmihalyi",
    year: 2004,
    directUrl: TED_DIRECT("mihaly_csikszentmihalyi_flow_the_secret_to_happiness"),
    embedUrlPtBr: TED_EMBED("mihaly_csikszentmihalyi_flow_the_secret_to_happiness"),
    evidenceLevel: "N4",
    permaPillars: ["E"],
    axisNumbers: [1, 3],
    fibDomain: "Uso do Tempo",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Apresenta o estado de Flow: absorção plena que emerge quando desafio e habilidade estão calibrados, superando tanto o tédio quanto a ansiedade.",
    reflectionPromptPtBr:
      "Qual tarefa da sua rotina precisa de um pequeno ajuste de desafio ou menos distrações para facilitar o Flow?",
    paaVerified: true,
  },
  {
    id: "TED-003",
    batch: 1,
    batchTheme: "Pilares da Psicologia Positiva",
    titlePtBr: "Do que é feita uma vida boa? Lições do mais longo estudo sobre felicidade",
    originalTitle: "What makes a good life? Lessons from the longest study on happiness",
    speaker: "Robert Waldinger",
    year: 2015,
    directUrl: TED_DIRECT("robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness"),
    embedUrlPtBr: TED_EMBED("robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness"),
    evidenceLevel: "N4",
    permaPillars: ["R", "V"],
    axisNumbers: [1, 7],
    fibDomain: "Vitalidade Comunitária",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Sintetiza décadas do Estudo de Harvard sobre Desenvolvimento Adulto: a qualidade (não a quantidade) dos vínculos confiáveis protege saúde física, memória e longevidade.",
    reflectionPromptPtBr:
      "Quem é 1 pessoa importante com quem você pode retomar contato genuíno ainda hoje?",
    paaVerified: true,
  },
  {
    id: "TED-004",
    batch: 1,
    batchTheme: "Pilares da Psicologia Positiva",
    titlePtBr: "A surpreendente ciência da felicidade",
    originalTitle: "The surprising science of happiness",
    speaker: "Dan Gilbert",
    year: 2004,
    directUrl: TED_DIRECT("dan_gilbert_the_surprising_science_of_happiness"),
    embedUrlPtBr: TED_EMBED("dan_gilbert_the_surprising_science_of_happiness"),
    evidenceLevel: "N4",
    permaPillars: ["P"],
    axisNumbers: [1, 3],
    fibDomain: "Bem-estar Psicológico",
    primaryOds: "ODS 12",
    centralThesisPtBr:
      "Explora o sistema imunológico psicológico e a 'felicidade sintética': a capacidade humana de reconstruir bem-estar real mesmo quando não obtemos o resultado desejado.",
    reflectionPromptPtBr:
      "Qual contratempo passado acabou gerando um aprendizado ou caminho valioso que você não previu na hora?",
    paaVerified: true,
  },
  {
    id: "TED-005",
    batch: 1,
    batchTheme: "Pilares da Psicologia Positiva",
    titlePtBr: "O poder da vulnerabilidade",
    originalTitle: "The power of vulnerability",
    speaker: "Brené Brown",
    year: 2010,
    directUrl: TED_DIRECT("brene_brown_the_power_of_vulnerability"),
    embedUrlPtBr: TED_EMBED("brene_brown_the_power_of_vulnerability"),
    evidenceLevel: "N4",
    permaPillars: ["R", "M"],
    axisNumbers: [1, 7],
    fibDomain: "Bem-estar Psicológico e Vitalidade Comunitária",
    primaryOds: "ODS 10",
    centralThesisPtBr:
      "Demonstra que conexões autênticas exigem coragem para a imperfeição; entorpecer emoções difíceis também entorpece a alegria e a gratidão.",
    reflectionPromptPtBr:
      "Em qual relação segura você pode praticar uma conversa mais honesta nesta semana?",
    paaVerified: true,
  },

  // ─── LOTE 2 · Neurociência da Emoção e Meditação ───────────────────────────
  {
    id: "TED-006",
    batch: 2,
    batchTheme: "Neurociência da Emoção e Meditação",
    titlePtBr: "O meu derrame de perspicácia",
    originalTitle: "My stroke of insight",
    speaker: "Jill Bolte Taylor",
    year: 2008,
    directUrl: TED_DIRECT("jill_bolte_taylor_my_stroke_of_insight"),
    embedUrlPtBr: TED_EMBED("jill_bolte_taylor_my_stroke_of_insight"),
    evidenceLevel: "N4",
    permaPillars: ["M", "V"],
    axisNumbers: [1],
    fibDomain: "Bem-estar Psicológico",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Relato em primeira pessoa da neuroanatomista sobre sua experiência de AVC e percepção de presença e interconexão durante a recuperação.",
    reflectionPromptPtBr:
      "Como distinguir narrativas inspiradoras de evidências neurocientíficas replicadas ao estudar consciência?",
    paaCautionNote:
      "Selo Anti-Neuromito PAA: a dicotomia rígida 'hemisfério esquerdo = ego/ansiedade vs. direito = paz/nirvana' é um relato fenomenológico individual de AVC, e NÃO consenso de neuroanatomia funcional.",
    paaVerified: true,
  },
  {
    id: "TED-007",
    batch: 2,
    batchTheme: "Neurociência da Emoção e Meditação",
    titlePtBr: "Os hábitos da felicidade",
    originalTitle: "The habits of happiness",
    speaker: "Matthieu Ricard",
    year: 2004,
    directUrl: TED_DIRECT("matthieu_ricard_the_habits_of_happiness"),
    embedUrlPtBr: TED_EMBED("matthieu_ricard_the_habits_of_happiness"),
    evidenceLevel: "N4",
    permaPillars: ["P", "M"],
    axisNumbers: [1],
    fibDomain: "Bem-estar Psicológico e Cultura",
    primaryOds: "ODS 16",
    centralThesisPtBr:
      "Apresenta o bem-estar duradouro (Sukha) como habilidade cultivável pelo treinamento deliberado da atenção e da compaixão, diferenciando-o do prazer transitório.",
    reflectionPromptPtBr:
      "Qual hábito mental de 3 minutos você poderia treinar diariamente como quem pratica um instrumento?",
    paaCautionNote:
      "Nota PAA: o treinamento mental tem benefícios psicológicos documentados, mas mudanças estruturais de massa cinzenta em 8 semanas não se replicaram em iniciantes (Kral & Davidson, 2022, Science Advances).",
    paaVerified: true,
  },
  {
    id: "TED-008",
    batch: 2,
    batchTheme: "Neurociência da Emoção e Meditação",
    titlePtBr: "Você não é refém das suas emoções",
    originalTitle: "You aren't at the mercy of your emotions",
    speaker: "Lisa Feldman Barrett",
    year: 2017,
    directUrl: TED_DIRECT("lisa_feldman_barrett_you_aren_t_at_the_mercy_of_your_emotions"),
    embedUrlPtBr: TED_EMBED("lisa_feldman_barrett_you_aren_t_at_the_mercy_of_your_emotions"),
    evidenceLevel: "N4",
    permaPillars: ["P", "A"],
    axisNumbers: [1, 4],
    fibDomain: "Educação e Bem-estar Psicológico",
    primaryOds: "ODS 4",
    centralThesisPtBr:
      "Explica a Teoria da Emoção Construída e a granularidade emocional: ampliar o vocabulário emocional melhora a regulação das respostas do cérebro.",
    reflectionPromptPtBr:
      "Em vez de dizer apenas 'estou estressado(a)', quais 2 palavras mais precisas descrevem o que você sente hoje?",
    paaVerified: true,
  },
  {
    id: "TED-009",
    batch: 2,
    batchTheme: "Neurociência da Emoção e Meditação",
    titlePtBr: "Os benefícios do exercício para o cérebro",
    originalTitle: "The brain-changing benefits of exercise",
    speaker: "Wendy Suzuki",
    year: 2017,
    directUrl: TED_DIRECT("wendy_suzuki_the_brain_changing_benefits_of_exercise"),
    embedUrlPtBr: TED_EMBED("wendy_suzuki_the_brain_changing_benefits_of_exercise"),
    evidenceLevel: "N4",
    permaPillars: ["V"],
    axisNumbers: [1, 4],
    fibDomain: "Saúde",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Mostra como o movimento aeróbico regular favorece humor, foco atencional, função pré-frontal e proteção cognitiva ao longo da vida.",
    reflectionPromptPtBr:
      "Onde cabe uma caminhada ou pausa ativa de 10 minutos na sua agenda de amanhã?",
    paaVerified: true,
  },
  {
    id: "TED-010",
    batch: 2,
    batchTheme: "Neurociência da Emoção e Meditação",
    titlePtBr: "Quer ser feliz? Seja grato",
    originalTitle: "Want to be happy? Be grateful",
    speaker: "David Steindl-Rast",
    year: 2013,
    directUrl: TED_DIRECT("david_steindl_rast_want_to_be_happy_be_grateful"),
    embedUrlPtBr: TED_EMBED("david_steindl_rast_want_to_be_happy_be_grateful"),
    evidenceLevel: "N4",
    permaPillars: ["P", "M"],
    axisNumbers: [1, 2],
    fibDomain: "Bem-estar Psicológico e Vitalidade Comunitária",
    primaryOds: "ODS 12",
    centralThesisPtBr:
      "Propõe o método 'Pare, Olhe, Siga' para cultivar gratidão ativa pelas oportunidades do presente, promovendo suficiência e generosidade.",
    reflectionPromptPtBr:
      "Qual pequena oportunidade deste dia merece um 'Pare, Olhe, Siga' de 30 segundos?",
    paaVerified: true,
  },

  // ─── LOTE 3 · Paradoxos da Escolha e Economia da Felicidade ────────────────
  {
    id: "TED-011",
    batch: 3,
    batchTheme: "Paradoxos da Escolha e Economia da Felicidade",
    titlePtBr: "O paradoxo da escolha",
    originalTitle: "The paradox of choice",
    speaker: "Barry Schwartz",
    year: 2005,
    directUrl: TED_DIRECT("barry_schwartz_the_paradox_of_choice"),
    embedUrlPtBr: TED_EMBED("barry_schwartz_the_paradox_of_choice"),
    evidenceLevel: "N4",
    permaPillars: ["P"],
    axisNumbers: [3, 2],
    fibDomain: "Bem-estar Psicológico e Padrão de Vida",
    primaryOds: "ODS 12",
    centralThesisPtBr:
      "Explica por que o excesso de opções gera paralisia, arrependimento e escalada de expectativas, comparando 'maximizadores' e 'satisfatores'.",
    reflectionPromptPtBr:
      "Em qual decisão cotidiana adotar o critério 'bom o suficiente' economizaria sua energia mental?",
    paaVerified: true,
  },
  {
    id: "TED-012",
    batch: 3,
    batchTheme: "Paradoxos da Escolha e Economia da Felicidade",
    titlePtBr: "O enigma da experiência versus memória",
    originalTitle: "The riddle of experience vs. memory",
    speaker: "Daniel Kahneman",
    year: 2010,
    directUrl: TED_DIRECT("daniel_kahneman_the_riddle_of_experience_vs_memory"),
    embedUrlPtBr: TED_EMBED("daniel_kahneman_the_riddle_of_experience_vs_memory"),
    evidenceLevel: "N4",
    permaPillars: ["P", "M", "A"],
    axisNumbers: [3, 1, 7],
    fibDomain: "Bem-estar Psicológico",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Distingue o 'Eu que Experimenta' (afeto no momento) do 'Eu que Lembra' (avaliação narrativa e regra do Pico-Fim), esclarecendo diferenças críticas na medição do bem-estar.",
    reflectionPromptPtBr:
      "Suas escolhas de tempo hoje estão nutrindo mais o bem-estar sentido no dia a dia ou apenas a memória futura?",
    paaCautionNote:
      "Atualização PAA obrigatória: o artigo original Kahneman & Deaton (2010, PNAS) apontava platô de US$ 75k/ano (não US$ 60k), e foi revisado por Killingsworth, Kahneman & Mellers (2023, PNAS): o bem-estar emocional continua subindo com a renda na maioria da população, com platô concentrado nos ~15–20% menos felizes.",
    paaVerified: true,
  },
  {
    id: "TED-013",
    batch: 3,
    batchTheme: "Paradoxos da Escolha e Economia da Felicidade",
    titlePtBr: "Temos controle sobre nossas próprias decisões?",
    originalTitle: "Are we in control of our own decisions?",
    speaker: "Dan Ariely",
    year: 2008,
    directUrl: TED_DIRECT("dan_ariely_are_we_in_control_of_our_own_decisions"),
    embedUrlPtBr: TED_EMBED("dan_ariely_are_we_in_control_of_our_own_decisions"),
    evidenceLevel: "N4",
    permaPillars: ["E", "A"],
    axisNumbers: [3, 5],
    fibDomain: "Boa Governança",
    primaryOds: "ODS 12",
    centralThesisPtBr:
      "Ilustra ilusões cognitivas e o peso das opções padrão (arquitetura de escolha / nudge) em decisões individuais e políticas públicas.",
    reflectionPromptPtBr:
      "Qual 'opção padrão' do seu ambiente (celular, mesa, rotina) você pode redesenhar a favor do seu bem-estar?",
    paaVerified: true,
  },
  {
    id: "TED-014",
    batch: 3,
    batchTheme: "Paradoxos da Escolha e Economia da Felicidade",
    titlePtBr: "O Índice do Planeta Feliz",
    originalTitle: "The Happy Planet Index",
    speaker: "Nic Marks",
    year: 2010,
    directUrl: TED_DIRECT("nic_marks_the_happy_planet_index"),
    embedUrlPtBr: TED_EMBED("nic_marks_the_happy_planet_index"),
    evidenceLevel: "N4",
    permaPillars: ["M", "V"],
    axisNumbers: [2, 5, 7],
    fibDomain: "Diversidade Ecológica e Padrão de Vida",
    primaryOds: "ODS 13",
    centralThesisPtBr:
      "Questiona o PIB como único termômetro de progresso e apresenta o Happy Planet Index (bem-estar × expectativa de vida ÷ pegada ecológica) e as 5 ações para o bem-estar.",
    reflectionPromptPtBr:
      "Qual das 5 ações (Conectar, Ser Ativo, Prestar Atenção, Aprender, Doar) pede mais espaço nesta semana?",
    paaVerified: true,
  },
  {
    id: "TED-015",
    batch: 3,
    batchTheme: "Paradoxos da Escolha e Economia da Felicidade",
    titlePtBr: "Menos coisas, mais felicidade",
    originalTitle: "Less stuff, more happiness",
    speaker: "Graham Hill",
    year: 2011,
    directUrl: TED_DIRECT("graham_hill_less_stuff_more_happiness"),
    embedUrlPtBr: TED_EMBED("graham_hill_less_stuff_more_happiness"),
    evidenceLevel: "N4",
    permaPillars: ["E", "P"],
    axisNumbers: [2, 3],
    fibDomain: "Padrão de Vida e Uso do Tempo",
    primaryOds: "ODS 12",
    centralThesisPtBr:
      "Defende a edição intencional da vida (menos acúmulo material, menos sobrecarga cognitiva e menor pegada ecológica) para liberar tempo e experiências.",
    reflectionPromptPtBr:
      "Que excesso físico ou digital você pode simplificar hoje para ganhar leveza?",
    paaVerified: true,
  },

  // ─── LOTE 4 · Resiliência e Agilidade Emocional ────────────────────────────
  {
    id: "TED-016",
    batch: 4,
    batchTheme: "Resiliência e Agilidade Emocional",
    titlePtBr: "O dom e o poder da coragem emocional",
    originalTitle: "The gift and power of emotional courage",
    speaker: "Susan David",
    year: 2017,
    directUrl: TED_DIRECT("susan_david_the_gift_and_power_of_emotional_courage"),
    embedUrlPtBr: TED_EMBED("susan_david_the_gift_and_power_of_emotional_courage"),
    evidenceLevel: "N4",
    permaPillars: ["P", "M"],
    axisNumbers: [1, 6],
    fibDomain: "Bem-estar Psicológico",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Critica a positividade tóxica e apresenta a Agilidade Emocional: tratar emoções difíceis como dados que sinalizam valores, não como ordens rígidas.",
    reflectionPromptPtBr:
      "Que emoção desconfortável recente está apontando para um valor importante que você deseja proteger?",
    paaVerified: true,
  },
  {
    id: "TED-017",
    batch: 4,
    batchTheme: "Resiliência e Agilidade Emocional",
    titlePtBr: "Como fazer do estresse seu amigo",
    originalTitle: "How to make stress your friend",
    speaker: "Kelly McGonigal",
    year: 2013,
    directUrl: TED_DIRECT("kelly_mcgonigal_how_to_make_stress_your_friend"),
    embedUrlPtBr: TED_EMBED("kelly_mcgonigal_how_to_make_stress_your_friend"),
    evidenceLevel: "N4",
    permaPillars: ["R", "V"],
    axisNumbers: [1, 6],
    fibDomain: "Saúde e Vitalidade Comunitária",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Explica como a reavaliação cognitiva da resposta ao estresse e a busca de apoio social ampliam a resiliência fisiológica diante de desafios agudos.",
    reflectionPromptPtBr:
      "Como diferenciar estresse desafiador pontual de sobrecarga crônica estrutural que exige mudança no ambiente?",
    paaCautionNote:
      "Nota PAA: reavaliar o estresse ajuda em desafios pontuais, mas NÃO substitui a redução de sobrecarga ocupacional crônica (NR-1 / Maslach).",
    paaVerified: true,
  },
  {
    id: "TED-018",
    batch: 4,
    batchTheme: "Resiliência e Agilidade Emocional",
    titlePtBr: "Por que todos nós precisamos praticar primeiros socorros emocionais",
    originalTitle: "Why we all need to practice emotional first aid",
    speaker: "Guy Winch",
    year: 2014,
    directUrl: TED_DIRECT("guy_winch_why_we_all_need_to_practice_emotional_first_aid"),
    embedUrlPtBr: TED_EMBED("guy_winch_why_we_all_need_to_practice_emotional_first_aid"),
    evidenceLevel: "N4",
    permaPillars: ["V", "P"],
    axisNumbers: [1, 4],
    fibDomain: "Saúde e Uso do Tempo",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Defende práticas diárias de higiene emocional para interromper ruminação, cuidar da solidão e responder ao fracasso com autocompaixão.",
    reflectionPromptPtBr:
      "Qual estratégia saudável você usa para interromper ciclos de ruminação antes que drenem seu dia?",
    paaVerified: true,
  },
  {
    id: "TED-019",
    batch: 4,
    batchTheme: "Resiliência e Agilidade Emocional",
    titlePtBr: "Como os piores momentos da vida nos transformam em quem somos",
    originalTitle: "How the worst moments in our lives make us who we are",
    speaker: "Andrew Solomon",
    year: 2014,
    directUrl: TED_DIRECT("andrew_solomon_how_the_worst_moments_in_our_lives_make_us_who_we_are"),
    embedUrlPtBr: TED_EMBED("andrew_solomon_how_the_worst_moments_in_our_lives_make_us_who_we_are"),
    evidenceLevel: "N4",
    permaPillars: ["M", "R"],
    axisNumbers: [1, 7],
    fibDomain: "Diversidade Cultural e Bem-estar Psicológico",
    primaryOds: "ODS 10",
    centralThesisPtBr:
      "Distingue 'superar' de 'forjar sentido' após adversidades profundas, integrando vulnerabilidade, dignidade e pertencimento.",
    reflectionPromptPtBr:
      "De que forma narrativas de acolhimento reduzem estigma e fortalecem comunidades?",
    paaVerified: true,
  },
  {
    id: "TED-020",
    batch: 4,
    batchTheme: "Resiliência e Agilidade Emocional",
    titlePtBr: "Por que você deve definir seus medos em vez de seus objetivos",
    originalTitle: "Why you should define your fears instead of your goals",
    speaker: "Tim Ferriss",
    year: 2017,
    directUrl: TED_DIRECT("tim_ferriss_why_you_should_define_your_fears_instead_of_your_goals"),
    embedUrlPtBr: TED_EMBED("tim_ferriss_why_you_should_define_your_fears_instead_of_your_goals"),
    evidenceLevel: "N4",
    permaPillars: ["A", "E"],
    axisNumbers: [3, 1],
    fibDomain: "Bem-estar Psicológico e Uso do Tempo",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Apresenta o exercício estoico de Fear-Setting: nomear piores cenários, ações preventivas e planos de reparo para destravar decisões paralisadas pelo medo.",
    reflectionPromptPtBr:
      "Qual decisão importante você tem adiado cujo pior cenário real é menor do que o custo da inação?",
    paaVerified: true,
  },

  // ─── LOTE 5 · Altruísmo, Bondade e Conexão Humana ──────────────────────────
  {
    id: "TED-021",
    batch: 5,
    batchTheme: "Altruísmo, Bondade e Conexão Humana",
    titlePtBr: "Como comprar felicidade",
    originalTitle: "How to buy happiness",
    speaker: "Michael Norton",
    year: 2011,
    directUrl: TED_DIRECT("michael_norton_how_to_buy_happiness"),
    embedUrlPtBr: TED_EMBED("michael_norton_how_to_buy_happiness"),
    evidenceLevel: "N4",
    permaPillars: ["R", "M"],
    axisNumbers: [7, 3],
    fibDomain: "Vitalidade Comunitária e Padrão de Vida",
    primaryOds: "ODS 10",
    centralThesisPtBr:
      "Apresenta evidências experimentais em múltiplos países de que o gasto pró-social (investir em outras pessoas) eleva mais o bem-estar do que gastar consigo mesmo.",
    reflectionPromptPtBr:
      "Qual micro-gesto pró-social acessível você pode praticar por alguém hoje?",
    paaVerified: true,
  },
  {
    id: "TED-022",
    batch: 5,
    batchTheme: "Altruísmo, Bondade e Conexão Humana",
    titlePtBr: "Ajudar os outros nos torna mais felizes — mas importa como fazemos isso",
    originalTitle: "Helping others makes us happier -- but it matters how we do it",
    speaker: "Elizabeth Dunn",
    year: 2019,
    directUrl: TED_DIRECT("elizabeth_dunn_helping_others_makes_us_happier_but_it_matters_how_we_do_it"),
    embedUrlPtBr: TED_EMBED("elizabeth_dunn_helping_others_makes_us_happier_but_it_matters_how_we_do_it"),
    evidenceLevel: "N4",
    permaPillars: ["M", "R"],
    axisNumbers: [7, 1],
    fibDomain: "Vitalidade Comunitária",
    primaryOds: "ODS 17",
    centralThesisPtBr:
      "Demonstra que a generosidade maximiza bem-estar quando combina 3 ingredientes: Conexão social, Volição (escolha livre) e Impacto visível.",
    reflectionPromptPtBr:
      "Como tornar uma ação solidária da sua escola ou equipe mais conectada, voluntária e com impacto visível?",
    paaVerified: true,
  },
  {
    id: "TED-023",
    batch: 5,
    batchTheme: "Altruísmo, Bondade e Conexão Humana",
    titlePtBr: "Você é um doador ou um tomador?",
    originalTitle: "Are you a giver or a taker?",
    speaker: "Adam Grant",
    year: 2016,
    directUrl: TED_DIRECT("adam_grant_are_you_a_giver_or_a_taker"),
    embedUrlPtBr: TED_EMBED("adam_grant_are_you_a_giver_or_a_taker"),
    evidenceLevel: "N4",
    permaPillars: ["R", "A"],
    axisNumbers: [6, 7],
    fibDomain: "Uso do Tempo e Vitalidade Comunitária",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Mostra por que culturas organizacionais florescem quando protegem doadores estratégicos (com limites saudáveis contra burnout) e desestimulam comportamentos predatórios.",
    reflectionPromptPtBr:
      "Que 'ajuda de 5 minutos' sustentável você pode oferecer sem sacrificar seus próprios limites?",
    paaVerified: true,
  },
  {
    id: "TED-024",
    batch: 5,
    batchTheme: "Altruísmo, Bondade e Conexão Humana",
    titlePtBr: "Estamos vivendo uma escassez de empatia, mas podemos consertar isso",
    originalTitle: "We're experiencing an empathy shortage, but we can fix it",
    speaker: "Jamil Zaki",
    year: 2017,
    directUrl: TED_DIRECT("jamil_zaki_we_re_experiencing_an_empathy_shortage_but_we_can_fix_it"),
    embedUrlPtBr: TED_EMBED("jamil_zaki_we_re_experiencing_an_empathy_shortage_but_we_can_fix_it"),
    evidenceLevel: "N4",
    permaPillars: ["R"],
    axisNumbers: [7, 4],
    fibDomain: "Educação e Vitalidade Comunitária",
    primaryOds: "ODS 16",
    centralThesisPtBr:
      "Trata a empatia como habilidade treinável (não traço fixo) que pode ser cultivada deliberadamente em escolas, famílias e instituições.",
    reflectionPromptPtBr:
      "Em qual conversa difícil desta semana você pode praticar curiosidade genuína antes de responder?",
    paaVerified: true,
  },
  {
    id: "TED-025",
    batch: 5,
    batchTheme: "Altruísmo, Bondade e Conexão Humana",
    titlePtBr: "Meu desejo: A Carta pela Compaixão",
    originalTitle: "My wish: The Charter for Compassion",
    speaker: "Karen Armstrong",
    year: 2008,
    directUrl: TED_DIRECT("karen_armstrong_my_wish_the_charter_for_compassion"),
    embedUrlPtBr: TED_EMBED("karen_armstrong_my_wish_the_charter_for_compassion"),
    evidenceLevel: "N4",
    permaPillars: ["M", "R"],
    axisNumbers: [5, 7],
    fibDomain: "Cultura e Vitalidade Comunitária",
    primaryOds: "ODS 16",
    centralThesisPtBr:
      "Propõe a Regra de Ouro e a compaixão prática como ética cívica universal capaz de sustentar convivência democrática e direitos humanos.",
    reflectionPromptPtBr:
      "Como traduzir compaixão em regras justas de convivência no seu grupo ou instituição?",
    paaVerified: true,
  },

  // ─── LOTE 6 · Hábitos Atômicos e Otimização Pessoal ────────────────────────
  {
    id: "TED-026",
    batch: 6,
    batchTheme: "Hábitos e Mudança Comportamental",
    titlePtBr: "Garra: O poder da paixão e da perseverança",
    originalTitle: "Grit: The power of passion and perseverance",
    speaker: "Angela Duckworth",
    year: 2013,
    directUrl: TED_DIRECT("angela_lee_duckworth_grit_the_power_of_passion_and_perseverance"),
    embedUrlPtBr: TED_EMBED("angela_lee_duckworth_grit_the_power_of_passion_and_perseverance"),
    evidenceLevel: "N4",
    permaPillars: ["A", "E"],
    axisNumbers: [3, 4],
    fibDomain: "Educação e Uso do Tempo",
    primaryOds: "ODS 4",
    centralThesisPtBr:
      "Destaca o papel da consistência de esforço e interesse sustentado no longo prazo (Grit), conectado à mentalidade de crescimento.",
    reflectionPromptPtBr:
      "Qual meta de médio prazo merece um passo consistente de 10 minutos por dia em vez de intensidade episódica?",
    paaVerified: true,
  },
  {
    id: "TED-027",
    batch: 6,
    batchTheme: "Hábitos e Mudança Comportamental",
    titlePtBr: "Dentro da mente de um mestre da procrastinação",
    originalTitle: "Inside the mind of a master procrastinator",
    speaker: "Tim Urban",
    year: 2016,
    directUrl: TED_DIRECT("tim_urban_inside_the_mind_of_a_master_procrastinator"),
    embedUrlPtBr: TED_EMBED("tim_urban_inside_the_mind_of_a_master_procrastinator"),
    evidenceLevel: "N4",
    permaPillars: ["A", "E"],
    axisNumbers: [3, 4],
    fibDomain: "Uso do Tempo e Bem-estar Psicológico",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Ilustra com humor o conflito entre gratificação instantânea e metas de longo prazo sem prazo externo (saúde, relações, projeto de vida).",
    reflectionPromptPtBr:
      "Qual área sem prazo externo (saúde, vínculos ou estudo) você quer tirar do modo adiamento nesta semana?",
    paaVerified: true,
  },
  {
    id: "TED-028",
    batch: 6,
    batchTheme: "Hábitos e Mudança Comportamental",
    titlePtBr: "Tente algo novo por 30 dias",
    originalTitle: "Try something new for 30 days",
    speaker: "Matt Cutts",
    year: 2011,
    directUrl: TED_DIRECT("matt_cutts_try_something_new_for_30_days"),
    embedUrlPtBr: TED_EMBED("matt_cutts_try_something_new_for_30_days"),
    evidenceLevel: "N4",
    permaPillars: ["A", "E"],
    axisNumbers: [3, 1],
    fibDomain: "Uso do Tempo e Saúde",
    primaryOds: "ODS 12",
    centralThesisPtBr:
      "Mostra como experimentos pequenos e sustentáveis de 30 dias quebram a inércia, aumentam autoeficácia e tornam o tempo vivido mais memorável.",
    reflectionPromptPtBr:
      "Qual pequeno experimento de 7 a 30 dias você gostaria de testar sem perfeccionismo?",
    paaVerified: true,
  },
  {
    id: "TED-029",
    batch: 6,
    batchTheme: "Hábitos e Mudança Comportamental",
    titlePtBr: "Esqueça as grandes mudanças, comece com um minúsculo hábito",
    originalTitle: "Forget big change, start with a tiny habit",
    speaker: "BJ Fogg",
    year: 2012,
    directUrl: TED_DIRECT("bj_fogg_forget_big_change_start_with_a_tiny_habit"),
    embedUrlPtBr: TED_EMBED("bj_fogg_forget_big_change_start_with_a_tiny_habit"),
    evidenceLevel: "N4",
    permaPillars: ["A", "P"],
    axisNumbers: [1, 3, 4],
    fibDomain: "Saúde e Bem-estar Psicológico",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Apresenta o modelo B=MAP e a fórmula 'Depois de [âncora existente], farei [hábito minúsculo] e celebrarei', reduzindo dependência de motivação volátil.",
    reflectionPromptPtBr:
      "A qual rotina fixa do seu dia (escovar dentes, abrir o notebook) você pode ancorar um micro-hábito de 30 segundos?",
    paaVerified: true,
  },
  {
    id: "TED-030",
    batch: 6,
    batchTheme: "Hábitos e Mudança Comportamental",
    titlePtBr: "Como alcançar seus objetivos mais ambiciosos",
    originalTitle: "How to Achieve Your Most Ambitious Goals",
    speaker: "Stephen Duneier",
    year: 2017,
    directUrl: TED_DIRECT("stephen_duneier_how_to_achieve_your_most_ambitious_goals"),
    embedUrlPtBr: TED_EMBED("stephen_duneier_how_to_achieve_your_most_ambitious_goals"),
    evidenceLevel: "N4",
    permaPillars: ["A", "E"],
    axisNumbers: [3, 4],
    fibDomain: "Educação e Uso do Tempo",
    primaryOds: "ODS 4",
    centralThesisPtBr:
      "Demonstra o poder dos ajustes marginais e da fragmentação de grandes objetivos em micro-decisões gerenciáveis de 5 a 10 minutos.",
    reflectionPromptPtBr:
      "Qual grande objetivo atual pode ser quebrado hoje em um primeiro bloco de 5 minutos?",
    paaVerified: true,
  },

  // ─── LOTE 7 · Criatividade e o Brincar ─────────────────────────────────────
  {
    id: "TED-031",
    batch: 7,
    batchTheme: "Criatividade e o Brincar",
    titlePtBr: "As escolas matam a criatividade?",
    originalTitle: "Do schools kill creativity?",
    speaker: "Sir Ken Robinson",
    year: 2006,
    directUrl: TED_DIRECT("sir_ken_robinson_do_schools_kill_creativity"),
    embedUrlPtBr: TED_EMBED("sir_ken_robinson_do_schools_kill_creativity"),
    evidenceLevel: "N4",
    permaPillars: ["E", "A"],
    axisNumbers: [4],
    fibDomain: "Educação e Cultura",
    primaryOds: "ODS 4",
    centralThesisPtBr:
      "Questiona modelos escolares padronizados que estigmatizam o erro e defende uma educação que valorize diversidade de talentos e criatividade.",
    reflectionPromptPtBr:
      "Como criar ambientes de aprendizagem onde errar seja parte segura da investigação?",
    paaVerified: true,
  },
  {
    id: "TED-032",
    batch: 7,
    batchTheme: "Criatividade e o Brincar",
    titlePtBr: "Seu gênio criativo elusivo",
    originalTitle: "Your elusive creative genius",
    speaker: "Elizabeth Gilbert",
    year: 2009,
    directUrl: TED_DIRECT("elizabeth_gilbert_your_elusive_creative_genius"),
    embedUrlPtBr: TED_EMBED("elizabeth_gilbert_your_elusive_creative_genius"),
    evidenceLevel: "N4",
    permaPillars: ["M", "V"],
    axisNumbers: [4, 6],
    fibDomain: "Bem-estar Psicológico",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Propõe aliviar a pressão perfeccionista sobre o ego criativo, focando no comparecimento constante ao processo de trabalho.",
    reflectionPromptPtBr:
      "O que muda na sua ansiedade de desempenho quando você foca no processo em vez de exigir perfeição imediata?",
    paaVerified: true,
  },
  {
    id: "TED-033",
    batch: 7,
    batchTheme: "Criatividade e o Brincar",
    titlePtBr: "Brincar é mais do que diversão",
    originalTitle: "Play is more than just fun",
    speaker: "Stuart Brown",
    year: 2008,
    directUrl: TED_DIRECT("stuart_brown_play_is_more_than_just_fun"),
    embedUrlPtBr: TED_EMBED("stuart_brown_play_is_more_than_just_fun"),
    evidenceLevel: "N4",
    permaPillars: ["P", "R"],
    axisNumbers: [4, 1],
    fibDomain: "Uso do Tempo e Saúde",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Apresenta o comportamento lúdico como necessidade biológica para adaptabilidade, confiança social e saúde mental em todas as idades.",
    reflectionPromptPtBr:
      "Qual atividade lúdica sem objetivo utilitário recarrega sua criatividade e leveza?",
    paaVerified: true,
  },
  {
    id: "TED-034",
    batch: 7,
    batchTheme: "Criatividade e o Brincar",
    titlePtBr: "Meu ano de dizer sim para tudo",
    originalTitle: "My year of saying yes to everything",
    speaker: "Shonda Rhimes",
    year: 2016,
    directUrl: TED_DIRECT("shonda_rhimes_my_year_of_saying_yes_to_everything"),
    embedUrlPtBr: TED_EMBED("shonda_rhimes_my_year_of_saying_yes_to_everything"),
    evidenceLevel: "N4",
    permaPillars: ["R", "V"],
    axisNumbers: [6, 1],
    fibDomain: "Uso do Tempo",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Relata sua recuperação do esgotamento ao resgatar 15 minutos de presença e brincadeira genuína em família, mostrando que o trabalho não se sustenta sem pausa e afeto.",
    reflectionPromptPtBr:
      "A qual momento de presença familiar ou pessoal você pode dizer 'sim' por 15 minutos hoje?",
    paaVerified: true,
  },
  {
    id: "TED-035",
    batch: 7,
    batchTheme: "Criatividade e o Brincar",
    titlePtBr: "Contos de criatividade e brincadeira",
    originalTitle: "Tales of creativity and play",
    speaker: "Tim Brown",
    year: 2008,
    directUrl: TED_DIRECT("tim_brown_tales_of_creativity_and_play"),
    embedUrlPtBr: TED_EMBED("tim_brown_tales_of_creativity_and_play"),
    evidenceLevel: "N4",
    permaPillars: ["E", "A"],
    axisNumbers: [4, 6],
    fibDomain: "Padrão de Vida e Bem-estar Psicológico",
    primaryOds: "ODS 9",
    centralThesisPtBr:
      "Conecta segurança psicológica, prototipagem lúdica e inovação criativa: adultos só exploram ideias novas quando perdem o medo do julgamento punitivo.",
    reflectionPromptPtBr:
      "Como usar um protótipo rápido e sem julgamento para destravar um projeto da sua turma ou equipe?",
    paaVerified: true,
  },

  // ─── LOTE 8 · Natureza, Silêncio e Saúde Mental ────────────────────────────
  {
    id: "TED-036",
    batch: 8,
    batchTheme: "Natureza, Silêncio e Saúde Mental",
    titlePtBr: "A arte da quietude",
    originalTitle: "The art of stillness",
    speaker: "Pico Iyer",
    year: 2014,
    directUrl: TED_DIRECT("pico_iyer_the_art_of_stillness"),
    embedUrlPtBr: TED_EMBED("pico_iyer_the_art_of_stillness"),
    evidenceLevel: "N4",
    permaPillars: ["V", "M"],
    axisNumbers: [2, 1],
    fibDomain: "Uso do Tempo e Saúde",
    primaryOds: "ODS 3",
    centralThesisPtBr:
      "Defende pausas deliberadas de desconexão digital e quietude como estratégia de clareza mental e sanidade na era da hiperaceleração.",
    reflectionPromptPtBr:
      "Onde você pode criar 10 minutos diários de quietude intencional longe das notificações?",
    paaVerified: true,
  },
  {
    id: "TED-037",
    batch: 8,
    batchTheme: "Natureza, Silêncio e Saúde Mental",
    titlePtBr: "Nublado com chance de alegria",
    originalTitle: "Cloudy with a chance of joy",
    speaker: "Gavin Pretor-Pinney",
    year: 2013,
    directUrl: TED_DIRECT("gavin_pretor_pinney_cloudy_with_a_chance_of_joy"),
    embedUrlPtBr: TED_EMBED("gavin_pretor_pinney_cloudy_with_a_chance_of_joy"),
    evidenceLevel: "N4",
    permaPillars: ["P", "E"],
    axisNumbers: [2],
    fibDomain: "Diversidade Ecológica e Bem-estar Psicológico",
    primaryOds: "ODS 15",
    centralThesisPtBr:
      "Celebra a contemplação do céu e o cultivo de admiração (Awe) como antídotos acessíveis contra a hiperprodutividade exaustiva.",
    reflectionPromptPtBr:
      "Quando foi a última vez que você parou 2 minutos apenas para observar o céu ou a natureza ao redor?",
    paaVerified: true,
  },
  {
    id: "TED-038",
    batch: 8,
    batchTheme: "Natureza, Silêncio e Saúde Mental",
    titlePtBr: "Natureza. Beleza. Gratidão.",
    originalTitle: "Nature. Beauty. Gratitude.",
    speaker: "Louie Schwartzberg",
    year: 2011,
    directUrl: TED_DIRECT("louie_schwartzberg_nature_beauty_gratitude"),
    embedUrlPtBr: TED_EMBED("louie_schwartzberg_nature_beauty_gratitude"),
    evidenceLevel: "N4",
    permaPillars: ["M", "P"],
    axisNumbers: [2, 1],
    fibDomain: "Diversidade Ecológica e Cultura",
    primaryOds: "ODS 15",
    centralThesisPtBr:
      "Integra imagens em time-lapse da biodiversidade à reflexão sobre gratidão pelo presente e interdependência ecológica.",
    reflectionPromptPtBr:
      "Que detalhe vivo da natureza perto de você costuma passar despercebido na correria?",
    paaVerified: true,
  },
  {
    id: "TED-039",
    batch: 8,
    batchTheme: "Natureza, Silêncio e Saúde Mental",
    titlePtBr: "5 maneiras de ouvir melhor",
    originalTitle: "5 ways to listen better",
    speaker: "Julian Treasure",
    year: 2011,
    directUrl: TED_DIRECT("julian_treasure_5_ways_to_listen_better"),
    embedUrlPtBr: TED_EMBED("julian_treasure_5_ways_to_listen_better"),
    evidenceLevel: "N4",
    permaPillars: ["R", "E"],
    axisNumbers: [2, 7],
    fibDomain: "Saúde e Vitalidade Comunitária",
    primaryOds: "ODS 11",
    centralThesisPtBr:
      "Apresenta o protocolo RASA (Receber, Apreciar, Sintetizar, Perguntar) e 3 minutos diários de silêncio para restaurar a escuta consciente em cidades ruidosas.",
    reflectionPromptPtBr:
      "Em qual conversa de hoje você pode praticar o protocolo RASA sem interromper?",
    paaVerified: true,
  },
  {
    id: "TED-040",
    batch: 8,
    batchTheme: "Natureza, Silêncio e Saúde Mental",
    titlePtBr: "Como as árvores conversam umas com as outras",
    originalTitle: "How trees talk to each other",
    speaker: "Suzanne Simard",
    year: 2016,
    directUrl: TED_DIRECT("suzanne_simard_how_trees_talk_to_each_other"),
    embedUrlPtBr: TED_EMBED("suzanne_simard_how_trees_talk_to_each_other"),
    evidenceLevel: "N4",
    permaPillars: ["R", "M"],
    axisNumbers: [2],
    fibDomain: "Diversidade Ecológica e Resiliência Ecológica",
    primaryOds: "ODS 15",
    centralThesisPtBr:
      "Demonstra redes cooperativas de micorrizas em florestas, oferecendo uma ponte científica entre ecologia, interdependência e sistemas comunitários resilientes.",
    reflectionPromptPtBr:
      "O que a interdependência de uma floresta ensina sobre redes de apoio em escolas e organizações?",
    paaVerified: true,
  },

  // ─── LOTE 9 · Futuro do Trabalho, Propósito e Liderança Humanizada ─────────
  {
    id: "TED-041",
    batch: 9,
    batchTheme: "Futuro do Trabalho e Liderança Humanizada",
    titlePtBr: "Como grandes líderes inspiram ação",
    originalTitle: "How great leaders inspire action",
    speaker: "Simon Sinek",
    year: 2009,
    directUrl: TED_DIRECT("simon_sinek_how_great_leaders_inspire_action"),
    embedUrlPtBr: TED_EMBED("simon_sinek_how_great_leaders_inspire_action"),
    evidenceLevel: "N4",
    permaPillars: ["M"],
    axisNumbers: [6],
    fibDomain: "Boa Governança e Padrão de Vida",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Apresenta o 'Círculo Dourado' (Porquê → Como → O Quê), destacando o papel da clareza de propósito para alinhar equipes e decisões éticas.",
    reflectionPromptPtBr:
      "Sua equipe consegue explicar com clareza qual impacto humano positivo o trabalho dela gera?",
    paaVerified: true,
  },
  {
    id: "TED-042",
    batch: 9,
    batchTheme: "Futuro do Trabalho e Liderança Humanizada",
    titlePtBr: "O quebra-cabeça da motivação",
    originalTitle: "The puzzle of motivation",
    speaker: "Dan Pink",
    year: 2009,
    directUrl: TED_DIRECT("dan_pink_the_puzzle_of_motivation"),
    embedUrlPtBr: TED_EMBED("dan_pink_the_puzzle_of_motivation"),
    evidenceLevel: "N4",
    permaPillars: ["E", "M"],
    axisNumbers: [6, 3],
    fibDomain: "Uso do Tempo e Padrão de Vida",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Mostra que, em tarefas cognitivas e criativas, a motivação intrínseca depende de Autonomia, Maestria e Propósito mais do que incentivos meramente contingentes.",
    reflectionPromptPtBr:
      "Entre Autonomia, Maestria e Propósito, qual pilar mais precisa ser fortalecido no seu trabalho atual?",
    paaVerified: true,
  },
  {
    id: "TED-043",
    batch: 9,
    batchTheme: "Futuro do Trabalho e Liderança Humanizada",
    titlePtBr: "Esqueça a hierarquia no trabalho",
    originalTitle: "Forget the pecking order at work",
    speaker: "Margaret Heffernan",
    year: 2015,
    directUrl: TED_DIRECT("margaret_heffernan_forget_the_pecking_order_at_work"),
    embedUrlPtBr: TED_EMBED("margaret_heffernan_forget_the_pecking_order_at_work"),
    evidenceLevel: "N4",
    permaPillars: ["R"],
    axisNumbers: [6, 7],
    fibDomain: "Vitalidade Comunitária",
    primaryOds: "ODS 17",
    centralThesisPtBr:
      "Usa o experimento das 'supergalinhas' para demonstrar que capital social, confiança e ajuda mútua superam culturas hipercompetitivas de estrelas isoladas.",
    reflectionPromptPtBr:
      "Qual ritual simples da sua equipe fortalece o capital social sem virar reunião burocrática?",
    paaVerified: true,
  },
  {
    id: "TED-044",
    batch: 9,
    batchTheme: "Futuro do Trabalho e Liderança Humanizada",
    titlePtBr: "O segredo feliz para trabalhar melhor",
    originalTitle: "The happy secret to better work",
    speaker: "Shawn Achor",
    year: 2011,
    directUrl: TED_DIRECT("shawn_achor_the_happy_secret_to_better_work"),
    embedUrlPtBr: TED_EMBED("shawn_achor_the_happy_secret_to_better_work"),
    evidenceLevel: "N4",
    permaPillars: ["P", "A"],
    axisNumbers: [6, 3],
    fibDomain: "Bem-estar Psicológico",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Propõe inverter a lógica 'sucesso → felicidade' para 'bem-estar → desempenho sustentável', sugerindo micro-hábitos diários de gratidão, diário e conexão.",
    reflectionPromptPtBr:
      "Que pequeno hábito de apreciação antes de iniciar o expediente muda o tom do seu dia?",
    paaCautionNote:
      "Nota PAA obrigatória: afirmações como '90% da felicidade prevista pelo cérebro' ou '+31% de produtividade' são heurísticas retóricas de palestra; para produtividade em campo rigorosa, cite Bellet, De Neve & Ward (2024, Management Science: +13%).",
    paaVerified: true,
  },
  {
    id: "TED-045",
    batch: 9,
    batchTheme: "Futuro do Trabalho e Liderança Humanizada",
    titlePtBr: "O que nos faz sentir bem com nosso trabalho?",
    originalTitle: "What makes us feel good about our work?",
    speaker: "Dan Ariely",
    year: 2012,
    directUrl: TED_DIRECT("dan_ariely_what_makes_us_feel_good_about_our_work"),
    embedUrlPtBr: TED_EMBED("dan_ariely_what_makes_us_feel_good_about_our_work"),
    evidenceLevel: "N4",
    permaPillars: ["M", "A"],
    axisNumbers: [6, 3],
    fibDomain: "Uso do Tempo e Bem-estar Psicológico",
    primaryOds: "ODS 8",
    centralThesisPtBr:
      "Demonstra experimentalmente (experimento dos Legos / Condição de Sísifo e Efeito IKEA) que reconhecimento e sensação visível de progresso são combustíveis centrais da motivação.",
    reflectionPromptPtBr:
      "Que entrega recente de alguém da sua equipe ou turma merece reconhecimento concreto hoje?",
    paaVerified: true,
  },
];

const VERIFIED_MEDIA_BY_CODE = new Map(
  TED_PERMA_CATALOG.map((item) => [item.code, item]),
);

/**
 * Fonte Única da Verdade de Mídia (45/45 vídeos HTTP 200 + 45 capas oficiais 16:9).
 * Herda automaticamente URLs reparadas (TED-008, TED-024, TED-029, TED-030) e capas CDN
 * de `TED_PERMA_CATALOG`, preservando as notas PAA e o mapeamento de eixos deste catálogo.
 */
export const CURATED_TED_CATALOG: readonly CuratedTedTalk[] = RAW_CURATED_TED_CATALOG.map(
  (entry) => {
    const media = VERIFIED_MEDIA_BY_CODE.get(entry.id);
    if (!media) {
      return {
        ...entry,
        videoProvider: "ted",
        thumbnailUrl: "",
      };
    }
    return {
      ...entry,
      videoProvider: media.videoProvider,
      directUrl: media.directUrl,
      embedUrlPtBr: media.embedUrl,
      thumbnailUrl: media.thumbnailUrl,
      fallbackThumbnailUrl: media.fallbackThumbnailUrl,
    };
  },
);
