/**
 * Acervo Revisado de 36 Micro-Práticas Cotidianas (1 a 10 min) — Jornada 40 Dias PERMA+V
 *
 * Origem destilada: eBook "40 Dias para Florescer e Ser mais FELIZ" (Instituto Felicidade para Todos).
 * Curadoria PAA aplicada:
 * - Correções editoriais aplicadas ("Engagement", "Accomplishment", "O Videogame da Vida Real").
 * - Nota neurocientífica atualizada nas práticas de atenção/vitalidade (Kral, Davidson et al., 2022).
 * - Linguagem inclusiva para jovens, estudantes, docentes, famílias e equipes.
 */

import type { EcosystemPersona, PermaPillar } from "./canonicalEvidenceRegistry.ts";

export interface YouthMicroPractice {
  readonly id: string;
  readonly pillar: PermaPillar;
  readonly pillarMetaphor: string;
  readonly title: string;
  readonly durationMinutes: number;
  readonly durationLabel: string;
  readonly instructionPtBr: string;
  readonly evidenceAnchor: string;
  readonly paaNote?: string;
  readonly axisNumbers: readonly number[];
  readonly personas: readonly EcosystemPersona[];
  readonly paaVerified: true;
}

export const YOUTH_MICRO_PRACTICES: readonly YouthMicroPractice[] = [
  // ─── P · EMOÇÕES POSITIVAS ("A Lanterna do Cérebro") ───────────────────────
  {
    id: "mp-p1",
    pillar: "P",
    pillarMetaphor: "A Lanterna do Cérebro",
    title: "Diário de 3 Coisas Boas",
    durationMinutes: 5,
    durationLabel: "5 min",
    instructionPtBr:
      "Antes de dormir, anote 3 coisas concretas que deram certo hoje e escreva em uma frase por que elas aconteceram.",
    evidenceAnchor: "Seligman et al. (2005); Emmons & McCullough (2003)",
    axisNumbers: [1, 4],
    personas: ["estudante", "docente", "familia", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-p2",
    pillar: "P",
    pillarMetaphor: "A Lanterna do Cérebro",
    title: "Playlist da Energia",
    durationMinutes: 4,
    durationLabel: "3–5 min",
    instructionPtBr:
      "Monte uma playlist com 3 músicas que elevam sua disposição e escute uma delas com 100% de atenção, sem fazer outra tarefa.",
    evidenceAnchor: "Bryant & Veroff (2007) — Savoring",
    axisNumbers: [1, 4],
    personas: ["estudante", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-p3",
    pillar: "P",
    pillarMetaphor: "A Lanterna do Cérebro",
    title: "Caça ao Tesouro da Beleza",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "No trajeto de estudo ou trabalho, pare por 30 segundos e observe (ou fotografe) um detalhe simples e belo: o céu, uma planta ou uma luz na parede.",
    evidenceAnchor: "Fredrickson (2001) — Broaden-and-Build; Awe/Savoring",
    axisNumbers: [1, 2],
    personas: ["estudante", "geral", "familia"],
    paaVerified: true,
  },
  {
    id: "mp-p4",
    pillar: "P",
    pillarMetaphor: "A Lanterna do Cérebro",
    title: "Arquivo de Risadas",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "Mantenha uma pasta rápida no celular com 3 lembranças, vídeos ou memes genuinamente leves para acionar uma quebra de tensão em dias difíceis.",
    evidenceAnchor: "Fredrickson (2001/2003) — efeito desfazimento do estresse",
    axisNumbers: [1, 4],
    personas: ["estudante", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-p5",
    pillar: "P",
    pillarMetaphor: "A Lanterna do Cérebro",
    title: "Microdose de Natureza",
    durationMinutes: 5,
    durationLabel: "5 min",
    instructionPtBr:
      "Passe 5 minutos próximo a uma janela com luz natural, área verde ou planta, observando cores e texturas sem olhar para telas.",
    evidenceAnchor: "White et al. (2019, Scientific Reports — meta semanal 120 min)",
    axisNumbers: [2, 1],
    personas: ["estudante", "docente", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-p6",
    pillar: "P",
    pillarMetaphor: "A Lanterna do Cérebro",
    title: "Alongamento da Gratidão",
    durationMinutes: 2,
    durationLabel: "1–2 min",
    instructionPtBr:
      "Ao se espreguiçar pela manhã ou entre tarefas, reconheça conscientemente uma função do seu corpo pela qual você é grato hoje.",
    evidenceAnchor: "Emmons & McCullough (2003); Davis et al. (2016)",
    axisNumbers: [1, 4],
    personas: ["estudante", "docente", "familia", "geral"],
    paaVerified: true,
  },

  // ─── E · ENGAJAMENTO / FLOW ("O Modo Avião da Mente") ──────────────────────
  {
    id: "mp-e1",
    pillar: "E",
    pillarMetaphor: "O Modo Avião da Mente",
    title: "Pomodoro Curto de Imersão",
    durationMinutes: 10,
    durationLabel: "10–15 min",
    instructionPtBr:
      "Escolha apenas UMA tarefa, silencie notificações, ative um timer de 10 a 15 minutos e mergulhe sem alternar de tela.",
    evidenceAnchor: "Csikszentmihalyi (1990) — Teoria do Flow",
    axisNumbers: [3, 4],
    personas: ["estudante", "empresa", "docente", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-e2",
    pillar: "E",
    pillarMetaphor: "O Modo Avião da Mente",
    title: "Calibrar o Desafio",
    durationMinutes: 3,
    durationLabel: "3 min",
    instructionPtBr:
      "Tarefa entediante? Crie um desafio saudável (ex.: resumir em 3 frases). Tarefa difícil demais? Quebre-a no menor primeiro passo possível.",
    evidenceAnchor: "Csikszentmihalyi (1990) — equilíbrio desafio × habilidade",
    axisNumbers: [3, 4],
    personas: ["estudante", "docente", "empresa"],
    paaVerified: true,
  },
  {
    id: "mp-e3",
    pillar: "E",
    pillarMetaphor: "O Modo Avião da Mente",
    title: "Arrumar a Mesa Digital",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "Antes de estudar ou trabalhar, feche todas as abas e aplicativos não essenciais para reduzir a carga cognitiva de alternância.",
    evidenceAnchor: "Gollwitzer (1999) — design de foco e If-Then Planning",
    axisNumbers: [3, 4, 6],
    personas: ["estudante", "empresa", "docente"],
    paaVerified: true,
  },
  {
    id: "mp-e4",
    pillar: "E",
    pillarMetaphor: "O Modo Avião da Mente",
    title: "Quebra-Cabeça ou Jogo Rápido",
    durationMinutes: 10,
    durationLabel: "10 min",
    instructionPtBr:
      "Reserve 10 minutos para um quebra-cabeça, palavras cruzadas ou jogo de estratégia que exija atenção plena com feedback imediato.",
    evidenceAnchor: "Csikszentmihalyi (1990); Brown (2008) — engajamento lúdico",
    axisNumbers: [4, 1],
    personas: ["estudante", "familia", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-e5",
    pillar: "E",
    pillarMetaphor: "O Modo Avião da Mente",
    title: "Aprender Uma Micro-Habilidade",
    durationMinutes: 10,
    durationLabel: "10 min",
    instructionPtBr:
      "Dedique 10 minutos à curiosidade ativa: aprender um acorde, 3 palavras novas de outro idioma ou um conceito visual fora da obrigação.",
    evidenceAnchor: "Dweck (2006) — Growth Mindset; Csikszentmihalyi (1990)",
    axisNumbers: [4, 3],
    personas: ["estudante", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-e6",
    pillar: "E",
    pillarMetaphor: "O Modo Avião da Mente",
    title: "Ritual de Início em 20 Segundos",
    durationMinutes: 1,
    durationLabel: "1 min",
    instructionPtBr:
      "Antes de iniciar um bloco de estudo ou entrega, faça 3 respirações profundas, tome um gole de água e diga uma frase de intenção clara ('Agora, foco só nisso').",
    evidenceAnchor: "Gollwitzer (1999) — intenções de implementação Se-Então",
    axisNumbers: [3, 4, 6],
    personas: ["estudante", "docente", "empresa", "geral"],
    paaVerified: true,
  },

  // ─── R · RELACIONAMENTOS ("O Wi-Fi Humano") ────────────────────────────────
  {
    id: "mp-r1",
    pillar: "R",
    pillarMetaphor: "O Wi-Fi Humano",
    title: "Mensagem de Apreciação Específica",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "Envie uma mensagem para alguém dizendo não apenas 'obrigado', mas exatamente qual gesto daquela pessoa fez diferença para você.",
    evidenceAnchor: "Algoe (2012); Waldinger & Schulz (2023) — Estudo de Harvard",
    axisNumbers: [7, 1, 4],
    personas: ["estudante", "docente", "familia", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-r2",
    pillar: "R",
    pillarMetaphor: "O Wi-Fi Humano",
    title: "Escuta Ativa 90/10",
    durationMinutes: 5,
    durationLabel: "5 min",
    instructionPtBr:
      "Em uma conversa hoje, ouça 90% do tempo com o celular guardado e fale 10%, apenas fazendo perguntas de compreensão antes de opinar.",
    evidenceAnchor: "Treasure (2011, RASA); Holt-Lunstad et al. (2010)",
    axisNumbers: [7, 4, 6],
    personas: ["estudante", "docente", "familia", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-r3",
    pillar: "R",
    pillarMetaphor: "O Wi-Fi Humano",
    title: "Micro-Ato de Gentileza",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "Pratique um gesto pró-social voluntário e direto (oferecer ajuda, elogiar um colega, ceder espaço com cordialidade).",
    evidenceAnchor: "Dunn, Aknin & Norton (2008, Science); WHR 2025 Caring & Sharing",
    axisNumbers: [7, 1, 4],
    personas: ["estudante", "geral", "empresa"],
    paaVerified: true,
  },
  {
    id: "mp-r4",
    pillar: "R",
    pillarMetaphor: "O Wi-Fi Humano",
    title: "Caminhada e Conversa",
    durationMinutes: 10,
    durationLabel: "10 min",
    instructionPtBr:
      "Convide um amigo, familiar ou colega para uma caminhada curta de 10 minutos sem telas; o movimento lado a lado facilita conversas genuínas.",
    evidenceAnchor: "Waldinger & Schulz (2023); White et al. (2019)",
    axisNumbers: [7, 2, 1],
    personas: ["estudante", "familia", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-r5",
    pillar: "R",
    pillarMetaphor: "O Wi-Fi Humano",
    title: "Comemorar a Vitória do Outro (RAC)",
    durationMinutes: 3,
    durationLabel: "3 min",
    instructionPtBr:
      "Quando alguém compartilhar uma boa notícia, pratique a Resposta Ativa-Construtiva: demonstre entusiasmo genuíno e faça 1 pergunta para que a pessoa reviva a conquista.",
    evidenceAnchor: "Gable et al. (2004, JPSP) — Capitalização & RAC",
    axisNumbers: [7, 4, 6],
    personas: ["estudante", "docente", "familia", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-r6",
    pillar: "R",
    pillarMetaphor: "O Wi-Fi Humano",
    title: "Pedir um Conselho Genuíno",
    durationMinutes: 3,
    durationLabel: "3 min",
    instructionPtBr:
      "Peça a perspectiva de alguém que você admira sobre uma dúvida real; pedir conselho demonstra confiança e aprofunda vínculos.",
    evidenceAnchor: "Brooks, Gino & Schweitzer (2015); Grant (2016)",
    axisNumbers: [7, 6],
    personas: ["estudante", "empresa", "geral"],
    paaVerified: true,
  },

  // ─── M · SIGNIFICADO ("O GPS da Alma") ─────────────────────────────────────
  {
    id: "mp-m1",
    pillar: "M",
    pillarMetaphor: "O GPS da Alma",
    title: "Conexão Tarefa-Valor",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "Antes de uma tarefa burocrática ou difícil, pergunte: 'Como fazer isso bem serve a um valor meu (cuidado, autonomia, aprendizado) ou ajuda alguém?'",
    evidenceAnchor: "Steger et al. (2006); Schippers & Ziegler (2019) — Life Crafting",
    axisNumbers: [1, 6],
    personas: ["estudante", "empresa", "docente", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-m2",
    pillar: "M",
    pillarMetaphor: "O GPS da Alma",
    title: "Revisão Rápida de 3 Valores",
    durationMinutes: 5,
    durationLabel: "5 min",
    instructionPtBr:
      "Escreva seus 3 valores centrais hoje, escolha 1 deles e defina uma pequena atitude concreta para honrá-lo antes do fim do dia.",
    evidenceAnchor: "VanderWeele (2017/2025); Hill & Turiano (2014)",
    axisNumbers: [1, 2],
    personas: ["estudante", "geral", "docente"],
    paaVerified: true,
  },
  {
    id: "mp-m3",
    pillar: "M",
    pillarMetaphor: "O GPS da Alma",
    title: "Mapa de Impacto",
    durationMinutes: 5,
    durationLabel: "5 min",
    instructionPtBr:
      "Trace em 3 setas como uma entrega sua desta semana beneficia concretamente colegas, família, estudantes ou a comunidade.",
    evidenceAnchor: "Ariely (2012); Grant (2008) — significado pró-social",
    axisNumbers: [6, 2, 1],
    personas: ["empresa", "docente", "estudante"],
    paaVerified: true,
  },
  {
    id: "mp-m4",
    pillar: "M",
    pillarMetaphor: "O GPS da Alma",
    title: "Mentoria Expressa de 5 Minutos",
    durationMinutes: 5,
    durationLabel: "5 min",
    instructionPtBr:
      "Ofereça 5 minutos do seu tempo para explicar algo ou tirar uma dúvida de um colega mais novo; ensinar fortalece propósito e domínio.",
    evidenceAnchor: "Grant (2016) — ajuda de 5 minutos; WHR 2025",
    axisNumbers: [4, 6, 7],
    personas: ["estudante", "docente", "empresa"],
    paaVerified: true,
  },
  {
    id: "mp-m5",
    pillar: "M",
    pillarMetaphor: "O GPS da Alma",
    title: "Ato de Serviço Discreto",
    durationMinutes: 3,
    durationLabel: "3 min",
    instructionPtBr:
      "Deixe um espaço comum (sala, cozinha ou documento compartilhado) melhor para a próxima pessoa sem precisar anunciar quem fez.",
    evidenceAnchor: "Dunn (2019); VanderWeele (2025) — virtude e contribuição",
    axisNumbers: [2, 7, 1],
    personas: ["estudante", "familia", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-m6",
    pillar: "M",
    pillarMetaphor: "O GPS da Alma",
    title: "Declaração de Missão do Dia",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "Complete em uma linha pela manhã: 'Hoje, minha missão principal é ______' (ex.: 'trazer clareza para a equipe' ou 'cuidar do meu ritmo').",
    evidenceAnchor: "Hill & Turiano (2014, Psychological Science) — propósito",
    axisNumbers: [1, 6],
    personas: ["estudante", "docente", "empresa", "geral"],
    paaVerified: true,
  },

  // ─── A · REALIZAÇÃO ("O Videogame da Vida Real") ───────────────────────────
  {
    id: "mp-a1",
    pillar: "A",
    pillarMetaphor: "O Videogame da Vida Real",
    title: "A Meta ÚNICA do Dia",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "Defina UMA prioridade essencial para hoje — aquilo que, se concluído, já fará o dia ter valido a pena.",
    evidenceAnchor: "Oettingen (2014, WOOP); Locke & Latham (2002)",
    axisNumbers: [3, 6],
    personas: ["estudante", "empresa", "docente", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-a2",
    pillar: "A",
    pillarMetaphor: "O Videogame da Vida Real",
    title: "A Regra dos 2 Minutos",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "Identifique uma pendência pequena que leva menos de 2 minutos (responder um recado, organizar a mochila/mesa) e execute agora para liberar memória mental.",
    evidenceAnchor: "Fogg (2019, Tiny Habits); Duneier (2017)",
    axisNumbers: [3, 4],
    personas: ["estudante", "geral", "empresa"],
    paaVerified: true,
  },
  {
    id: "mp-a3",
    pillar: "A",
    pillarMetaphor: "O Videogame da Vida Real",
    title: "Primeiro Dominó",
    durationMinutes: 3,
    durationLabel: "3 min",
    instructionPtBr:
      "Quebre a tarefa mais difícil no menor gesto inicial possível (abrir o arquivo e escrever o título) e execute apenas esse primeiro passo.",
    evidenceAnchor: "Oettingen (2014, WOOP/MCII); Gollwitzer (1999)",
    axisNumbers: [3, 4],
    personas: ["estudante", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-a4",
    pillar: "A",
    pillarMetaphor: "O Videogame da Vida Real",
    title: "Checklist 'Feito!' (3 a 5 micro-entregas)",
    durationMinutes: 3,
    durationLabel: "3 min",
    instructionPtBr:
      "Liste 3 a 5 micro-passos realistas para o turno e marque visualmente cada conclusão para reforçar a percepção de progresso.",
    evidenceAnchor: "Amabile & Kramer (2011) — Princípio do Progresso",
    axisNumbers: [3, 6],
    personas: ["estudante", "empresa", "docente"],
    paaVerified: true,
  },
  {
    id: "mp-a5",
    pillar: "A",
    pillarMetaphor: "O Videogame da Vida Real",
    title: "Corrente de 5 Dias (Streak Gentil)",
    durationMinutes: 2,
    durationLabel: "2 min/dia",
    instructionPtBr:
      "Escolha um micro-hábito minúsculo (ex.: 1 minuto de respiração ou 1 página de leitura) e registre 5 dias seguidos sem cobrança de perfeição.",
    evidenceAnchor: "Fogg (2019, B=MAP); Cutts (2011)",
    axisNumbers: [3, 4, 1],
    personas: ["estudante", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-a6",
    pillar: "A",
    pillarMetaphor: "O Videogame da Vida Real",
    title: "Recompensa Consciente Pós-Esforço",
    durationMinutes: 5,
    durationLabel: "5 min",
    instructionPtBr:
      "Após concluir uma etapa desafiadora, celebre com uma pausa nutritiva (uma música, chá, alongamento ou olhar pela janela) para consolidar o hábito.",
    evidenceAnchor: "Fogg (2019) — celebração imediata consolida hábitos",
    axisNumbers: [3, 1],
    personas: ["estudante", "empresa", "geral"],
    paaVerified: true,
  },

  // ─── V · VITALIDADE ("A Bateria do Cérebro") ───────────────────────────────
  {
    id: "mp-v1",
    pillar: "V",
    pillarMetaphor: "A Bateria do Cérebro",
    title: "Pausa Ativa de 2 Minutos",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "A cada 50–60 minutos sentado(a), levante-se por 2 minutos para alongar ombros, caminhar pelo ambiente ou subir um lance de escada.",
    evidenceAnchor: "Suzuki (2017); Protocolo Escolar Pausa Ativa 5–3–1",
    axisNumbers: [4, 6, 1],
    personas: ["estudante", "docente", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-v2",
    pillar: "V",
    pillarMetaphor: "A Bateria do Cérebro",
    title: "Caminhada Pós-Almoço",
    durationMinutes: 10,
    durationLabel: "10 min",
    instructionPtBr:
      "Faça uma caminhada leve de 10 minutos após o almoço para estabilizar a energia da tarde e reduzir sonolência cognitiva.",
    evidenceAnchor: "OMS Diretrizes de Atividade Física; Suzuki (2017)",
    axisNumbers: [1, 6, 2],
    personas: ["empresa", "docente", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-v3",
    pillar: "V",
    pillarMetaphor: "A Bateria do Cérebro",
    title: "Hidratação Inteligente à Vista",
    durationMinutes: 1,
    durationLabel: "1 min",
    instructionPtBr:
      "Mantenha uma garrafa de água visível na mesa de estudo ou trabalho e beba um copo a cada transição de bloco; desidratação leve já reduz foco e humor.",
    evidenceAnchor: "Protocolo PERMA+V Vitalidade; design de ambiente (Thaler & Sunstein)",
    axisNumbers: [4, 6, 1],
    personas: ["estudante", "docente", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-v4",
    pillar: "V",
    pillarMetaphor: "A Bateria do Cérebro",
    title: "Respiração Parassimpática 4–6",
    durationMinutes: 2,
    durationLabel: "2 min",
    instructionPtBr:
      "Inspire suavemente contando até 4 e expire devagar contando até 6 durante 2 minutos; a expiração prolongada aciona o freio fisiológico do estresse.",
    evidenceAnchor: "Balban et al. (2023, Cell Reports Medicine); protocolo respiratório",
    axisNumbers: [1, 4, 6],
    personas: ["estudante", "docente", "familia", "empresa", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-v5",
    pillar: "V",
    pillarMetaphor: "A Bateria do Cérebro",
    title: "Luz Solar Matinal",
    durationMinutes: 10,
    durationLabel: "5–10 min",
    instructionPtBr:
      "Exponha-se a 5–10 minutos de luz natural logo nas primeiras horas da manhã (janela aberta ou varanda) para sincronizar o ritmo circadiano e o sono noturno.",
    evidenceAnchor: "Walker (2017); protocolos de higiene do sono e ritmos circadianos",
    axisNumbers: [4, 1, 2],
    personas: ["estudante", "familia", "geral"],
    paaVerified: true,
  },
  {
    id: "mp-v6",
    pillar: "V",
    pillarMetaphor: "A Bateria do Cérebro",
    title: "Escaneamento Corporal (Body Scan)",
    durationMinutes: 5,
    durationLabel: "5 min",
    instructionPtBr:
      "Antes de dormir, leve a atenção gentilmente dos pés à cabeça, percebendo pontos de tensão e soltando ombros e mandíbula sem julgamento.",
    evidenceAnchor: "Kabat-Zinn (MBSR); atualizado com Kral, Davidson et al. (2022, Science Advances)",
    paaNote:
      "Nota PAA: o mindfulness apoia relaxamento e autorregulação subjetiva, mas estudos controlados recentes (Kral & Davidson, 2022) não confirmaram aumento estrutural de massa cinzenta em 8 semanas em iniciantes.",
    axisNumbers: [1, 4],
    personas: ["estudante", "docente", "familia", "geral"],
    paaVerified: true,
  },
];
