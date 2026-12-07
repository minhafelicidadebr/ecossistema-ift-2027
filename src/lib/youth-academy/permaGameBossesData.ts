import type { PermaDimension } from "@/lib/perma-assessment";

export interface PermaDailyBoss {
  pillar: PermaDimension;
  archetypeName: string;
  buffHumorTag: string;
  bossName: string;
  bossDesc: string;
  scienceCounter: string;
  quickQuestTitle: string;
  quickQuestSteps: string[];
  durationSeconds: number;
  xpBonus: number;
}

export const PERMA_GAME_BOSSES: Record<PermaDimension, PermaDailyBoss> = {
  P: {
    pillar: "P",
    archetypeName: "Guardião do Savoring",
    buffHumorTag: "+15% escudo contra viés de negatividade",
    bossName: "O Filtro Cinza do Fim do Dia",
    bossDesc:
      "Quando acontecem 7 coisas boas e 1 chata, seu cérebro resolve fazer documentário em 4K só da coisa chata.",
    scienceCounter:
      "Fredrickson (2001, Broaden-and-Build): nomear 1 detalhe positivo específico amplia repertório mental e reduz ruminação.",
    quickQuestTitle: "Missão Relâmpago · Foto Mental 30s",
    quickQuestSteps: [
      "Pense em 1 momento simples de hoje que valeu a pena (um som, uma risada, um café/lanche).",
      "Feche os olhos por 15 segundos e reviva 2 detalhes sensoriais dessa cena.",
      "Registre em 1 frase curta no seu Diário abaixo para travar a memória boa.",
    ],
    durationSeconds: 60,
    xpBonus: 20,
  },
  E: {
    pillar: "E",
    archetypeName: "Mestre do Flow",
    buffHumorTag: "Modo monotarefa anti-47-abas",
    bossName: "O Loop do Scroll Infinito",
    bossDesc:
      "Você abriu o celular 'só por 2 minutinhos' e de repente descobriu como fazer pão artesanal às 23h50.",
    scienceCounter:
      "Csikszentmihalyi (1990): absorção ativa em um desafio claro gera mais prazer real do que consumo passivo de tela.",
    quickQuestTitle: "Missão Relâmpago · Sprint Focado de 90s",
    quickQuestSteps: [
      "Coloque o celular virado para baixo fora do alcance das mãos.",
      "Escolha 1 micro-tarefa escolar ou criativa que cabe em 90 segundos.",
      "Inicie o cronômetro abaixo e sinta a fricção desaparecer depois do primeiro minuto.",
    ],
    durationSeconds: 90,
    xpBonus: 25,
  },
  R: {
    pillar: "R",
    archetypeName: "Tecelão de Vínculos",
    buffHumorTag: "Aura de contágio social +15% (1º grau)",
    bossName: "O Fantasma do 'Depois Eu Mando Mensagem'",
    bossDesc:
      "Você pensa em alguém querido, decide mandar oi depois… e passa 3 semanas só reagindo com emoji.",
    scienceCounter:
      "Waldinger & Schulz (2023) + Fowler & Christakis (2008): micro-gestos ativos mantêm vínculos vivos e regulam estresse.",
    quickQuestTitle: "Missão Relâmpago · Ping de Gentileza Real",
    quickQuestSteps: [
      "Escolha 1 pessoa real (amigo, familiar, Dona Cida, Seu João ou professor).",
      "Prepare 1 frase sincera agradecendo algo concreto que ela fez recentemente.",
      "Anote sua mensagem abaixo e envie hoje mesmo!",
    ],
    durationSeconds: 60,
    xpBonus: 20,
  },
  M: {
    pillar: "M",
    archetypeName: "Bússola de Propósito",
    buffHumorTag: "Claridade contra o 'tanto faz'",
    bossName: "A Névoa da Comparação de Feed",
    bossDesc:
      "Parece que todo mundo já sabe o rumo da vida inteira enquanto você só queria decidir o que estudar hoje.",
    scienceCounter:
      "Damon (2008) & Steger (2009): propósito adolescente nasce de contribuir em algo pequeno que importa para você e para outros.",
    quickQuestTitle: "Missão Relâmpago · Causa de 1 Centímetro",
    quickQuestSteps: [
      "Pergunte: 'Quem na minha turma ou família se beneficiaria de uma pequena ajuda minha esta semana?'",
      "Escolha 1 ação que caiba em 5 minutos reais.",
      "Registre sua micro-contribuição no pilar M.",
    ],
    durationSeconds: 60,
    xpBonus: 20,
  },
  A: {
    pillar: "A",
    archetypeName: "Arquiteto do 1º Dominó",
    buffHumorTag: "Efeito SE-ENTÃO (d = 0,65)",
    bossName: "O Dragão da Procrastinação Perfeccionista",
    bossDesc:
      "Como o trabalho precisa ficar perfeito, o cérebro conclui brilhantemente que a melhor estratégia é não começar nunca.",
    scienceCounter:
      "Gollwitzer & Sheeran (2006) & Oettingen (2014): reduzir o primeiro passo para 2 minutos + plano SE-ENTÃO quebra a paralisia.",
    quickQuestTitle: "Missão Relâmpago · Derrubar o 1º Dominó",
    quickQuestSteps: [
      "Pegue uma tarefa que você está adiando e corte o tamanho dela em 90% (ex.: abrir o caderno e escrever 3 linhas).",
      "Defina o gatilho: 'SE [obstáculo], ENTÃO faço apenas os 2 primeiros minutos.'",
      "Marque a vitória e celebre o progresso real, não a perfeição.",
    ],
    durationSeconds: 90,
    xpBonus: 25,
  },
  V: {
    pillar: "V",
    archetypeName: "Piloto da Energia",
    buffHumorTag: "Buff lendário: dormir antes das 2h da manhã",
    bossName: "O Modo Zumbi de Bateria 7%",
    bossDesc:
      "Tentar resolver problemas emocionais complexos com 4 horas de sono e respiração curta no topo do peito.",
    scienceCounter:
      "Balban et al. (2023) & Walker (2017): 6 ciclos de expiração longa (4-6) ativam o nervo vago em menos de 1 minuto.",
    quickQuestTitle: "Missão Relâmpago · Reset Vagal 4-6",
    quickQuestSteps: [
      "Solte os ombros longe das orelhas e apoie os pés no chão.",
      "Inspire pelo nariz por 4 segundos e expire devagar pela boca por 6 segundos.",
      "Complete 6 ciclos (60 segundos) no pacer abaixo e observe seu ritmo cardíaco desacelerar.",
    ],
    durationSeconds: 60,
    xpBonus: 25,
  },
};

export interface PillarRechargeRecommendation {
  recommendedPillar: PermaDimension;
  reasonPt: string;
  boss: PermaDailyBoss;
}

export function getRecommendedPillarQuest(
  scores: Record<PermaDimension, number>,
): PillarRechargeRecommendation {
  const pillars: PermaDimension[] = ["P", "E", "R", "M", "A", "V"];
  let lowest: PermaDimension = "V";
  let lowestVal = scores.V ?? 6;

  for (const p of pillars) {
    const val = scores[p] ?? 6;
    if (val < lowestVal) {
      lowestVal = val;
      lowest = p;
    }
  }

  const boss = PERMA_GAME_BOSSES[lowest];
  return {
    recommendedPillar: lowest,
    reasonPt: `Pilar ${lowest} (${boss.archetypeName}) está com ${lowestVal.toFixed(1)}/10 — enfrentar "${boss.bossName}" agora traz o maior ganho rápido de equilíbrio.`,
    boss,
  };
}
