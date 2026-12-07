/**
 * Protocolos de Ativação de 7 Dias (PERMA+V) & Prescritor Comportamental — PAA v2.0
 *
 * Origem destilada e auditada:
 * - Protocolos de Ativação de 7 Dias (Dimensões V = Vitalidade e P = Emoções Positivas)
 * - Cadernos científicos PERMA+V (Dimensões E = Engajamento, R = Relacionamentos, A = Realização, V = Vitalidade)
 * - Fundamentos de Significado (Frankl, Steger, Seligman 2011, VanderWeele 2017)
 *
 * Travas PAA v2.0 integradas:
 * - Escopo estritamente educacional (não substitui acompanhamento médico ou psicológico).
 * - Nota Kral, Davidson et al. (2022) em Vitalidade/Mindfulness (benefícios funcionais).
 * - Nota Brown, Sokal & Friedman (2013) em Emoções Positivas (Broaden-and-Build válida sem razão rígida 3:1).
 * - Nota Oettingen (2014) / Gollwitzer (1999) em Realização (WOOP e intenções Se-Então).
 */

import type { PermaPillar } from "./canonicalEvidenceRegistry.ts";
import { CURATED_TED_CATALOG, type CuratedTedTalk } from "./curatedTedCatalog.ts";
import { YOUTH_MICRO_PRACTICES, type YouthMicroPractice } from "./youthMicroPractices.ts";

export interface SevenDayProtocolStep {
  readonly day: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  readonly title: string;
  readonly durationLabel: string;
  readonly microActionPtBr: string;
  readonly reflectionCuePtBr: string;
  readonly evidenceAnchor: string;
}

export interface PermaSevenDayProtocol {
  readonly pillar: PermaPillar;
  readonly pillarNamePtBr: string;
  readonly colorHex: string;
  readonly protocolTitlePtBr: string;
  readonly subtitlePtBr: string;
  readonly scientificFoundationPtBr: string;
  readonly targetBehaviorPtBr: string;
  readonly paaGuardrailNotePtBr: string;
  readonly primaryAxisNumber: number;
  readonly recommendedTedIds: readonly string[];
  readonly days: readonly SevenDayProtocolStep[];
}

export interface PrescribedSevenDayProtocol {
  readonly primaryPillar: PermaPillar;
  readonly secondaryPillar: PermaPillar;
  readonly primaryProtocol: PermaSevenDayProtocol;
  readonly secondaryProtocol: PermaSevenDayProtocol;
  readonly matchedPractices: readonly YouthMicroPractice[];
  readonly matchedTedTalks: readonly CuratedTedTalk[];
  readonly summaryPtBr: string;
}

export const PERMA_SEVEN_DAY_PROTOCOLS: Record<PermaPillar, PermaSevenDayProtocol> = {
  P: {
    pillar: "P",
    pillarNamePtBr: "Emoções Positivas",
    colorHex: "#D97706",
    protocolTitlePtBr: "Protocolo de 7 Dias · Ativação de Emoções Positivas (P)",
    subtitlePtBr: "Treino diário de apreciação, gratidão específica e ampliação afetiva (3–8 min/dia)",
    scientificFoundationPtBr:
      "Baseado na Teoria Broaden-and-Build (Fredrickson, 2001), no Savoring (Bryant & Veroff, 2007) e em intervenções de gratidão e memória positiva (Seligman et al., 2005; Davis et al., 2016).",
    targetBehaviorPtBr:
      "Reduzir o piloto automático do viés de negatividade e prolongar micro-momentos genuínos de serenidade, curiosidade e gratidão.",
    paaGuardrailNotePtBr:
      "Rigor PAA: emoções positivas ampliam repertório cognitivo (Fredrickson, 2001), mas não exigem positividade tóxica nem razão matemática rígida 3:1 (Brown, Sokal & Friedman, 2013).",
    primaryAxisNumber: 1,
    recommendedTedIds: ["TED-001", "TED-008", "TED-011"],
    days: [
      {
        day: 1,
        title: "Três Coisas Boas com Porquê",
        durationLabel: "5 min",
        microActionPtBr:
          "Antes de dormir, registre 3 fatos concretos que funcionaram bem hoje e escreva em uma frase qual papel você ou outra pessoa teve nisso.",
        reflectionCuePtBr: "Qual desses três momentos teria passado despercebido no piloto automático?",
        evidenceAnchor: "Seligman et al. (2005) · American Psychologist",
      },
      {
        day: 2,
        title: "Savoring Sensorial de 90 Segundos",
        durationLabel: "2 min",
        microActionPtBr:
          "Escolha uma pausa simples (café, sol no rosto ou uma música) e descreva mentalmente 3 detalhes sensoriais sem olhar notificações.",
        reflectionCuePtBr: "O que mudou no seu ritmo interno ao desacelerar por 90 segundos?",
        evidenceAnchor: "Bryant & Veroff (2007) · Savoring",
      },
      {
        day: 3,
        title: "Caça ao Encantamento Cotidiano (Awe)",
        durationLabel: "5 min",
        microActionPtBr:
          "Durante o deslocamento ou intervalo, observe propositalmente o céu, árvores, arquitetura ou um gesto de cuidado ao redor.",
        reflectionCuePtBr: "Que sensação física acompanhou o momento de admiração?",
        evidenceAnchor: "Fredrickson (2001); Keltner (2023)",
      },
      {
        day: 4,
        title: "Mensagem de Gratidão Específica",
        durationLabel: "4 min",
        microActionPtBr:
          "Envie um texto ou áudio curto a alguém agradecendo uma atitude específica que facilitou sua semana — sem esperar nada em troca.",
        reflectionCuePtBr: "Como foi expressar reconhecimento de forma concreta em vez de genérica?",
        evidenceAnchor: "Davis et al. (2016) · Meta-análise de Gratidão",
      },
      {
        day: 5,
        title: "Reenquadramento Gentil de Contratempo",
        durationLabel: "5 min",
        microActionPtBr:
          "Diante de um aborrecimento leve do dia, nomeie a emoção desconfortável sem negá-la e pergunte: 'Qual recurso pequeno eu ainda tenho agora?'",
        reflectionCuePtBr: "Nomear a emoção com precisão diminuiu a urgência da reação?",
        evidenceAnchor: "Gross (2015) · Regulação Emocional; David (2016)",
      },
      {
        day: 6,
        title: "Memória Fotográfica de Leveza",
        durationLabel: "3 min",
        microActionPtBr:
          "Revise 2 fotos ou lembranças autênticas de momentos de alegria e conte a história de uma delas para alguém próximo.",
        reflectionCuePtBr: "Compartilhar uma memória boa ampliou a emoção positiva?",
        evidenceAnchor: "Langston (1994) · Capitalização Positiva",
      },
      {
        day: 7,
        title: "Revisão Semanal da Lanterna Emocional",
        durationLabel: "6 min",
        microActionPtBr:
          "Releia suas anotações dos dias 1 a 6, destaque as 2 práticas que geraram mais leveza real e agende-as na sua próxima semana.",
        reflectionCuePtBr: "Qual micro-hábito positivo cabe de forma natural na sua rotina real?",
        evidenceAnchor: "Lyubomirsky & Layous (2013) · Person-Activity Fit",
      },
    ],
  },

  E: {
    pillar: "E",
    pillarNamePtBr: "Engajamento (Flow)",
    colorHex: "#0891B2",
    protocolTitlePtBr: "Protocolo de 7 Dias · Engajamento & Arquitetura de Flow (E)",
    subtitlePtBr: "Proteção de atenção profunda, calibração desafio-habilidade e uso de Forças VIA",
    scientificFoundationPtBr:
      "Baseado na Teoria do Flow (Csikszentmihalyi, 1990), atenção ao momento presente (Killingsworth & Gilbert, 2010, Science) e aplicação ativa de Forças de Caráter (Peterson & Seligman, 2004).",
    targetBehaviorPtBr:
      "Substituir alternância compulsiva de telas por blocos protegidos de imersão com meta clara e feedback imediato.",
    paaGuardrailNotePtBr:
      "Rigor PAA: Flow não exige horas ininterruptas; começa com blocos curtos (15–25 min) com desafio calibrado levemente acima da habilidade atual.",
    primaryAxisNumber: 4,
    recommendedTedIds: ["TED-002", "TED-022", "TED-023"],
    days: [
      {
        day: 1,
        title: "Auditoria de Ladrões de Atenção",
        durationLabel: "4 min",
        microActionPtBr:
          "Liste as 3 interrupções que mais quebram seu foco hoje e desative notificações não humanas por 2 horas.",
        reflectionCuePtBr: "Quantas vezes você pegou o celular por impulso automático?",
        evidenceAnchor: "Killingsworth & Gilbert (2010) · Science",
      },
      {
        day: 2,
        title: "Primeiro Bloco Protegido de 20 Minutos",
        durationLabel: "20 min",
        microActionPtBr:
          "Escolha 1 tarefa com começo e fim claros, coloque o celular fora do campo de visão e trabalhe 20 minutos sem alternar abas.",
        reflectionCuePtBr: "Qual foi o nível de absorção ao eliminar multitarefa?",
        evidenceAnchor: "Csikszentmihalyi (1990) · Flow",
      },
      {
        day: 3,
        title: "Calibração Desafio × Habilidade",
        durationLabel: "5 min",
        microActionPtBr:
          "Identifique uma tarefa tediosa (desafio baixo) ou travada (desafio alto demais) e ajuste o escopo em 1 passo intermediário claro.",
        reflectionCuePtBr: "O ajuste reduziu a procrastinação ou o tédio?",
        evidenceAnchor: "Nakamura & Csikszentmihalyi (2002)",
      },
      {
        day: 4,
        title: "Força de Caráter em Ação Nova",
        durationLabel: "8 min",
        microActionPtBr:
          "Escolha uma de suas forças principais (curiosidade, criatividade, persistência, humor ou empatia) e aplique-a de modo intencional hoje.",
        reflectionCuePtBr: "Usar essa força aumentou sua energia durante a tarefa?",
        evidenceAnchor: "Seligman et al. (2005); Peterson & Seligman (2004)",
      },
      {
        day: 5,
        title: "Monotarefa em Atividade Cotidiana",
        durationLabel: "5 min",
        microActionPtBr:
          "Faça uma refeição, caminhada ou leitura curta sem segunda tela, trazendo a atenção de volta sempre que a mente divagar.",
        reflectionCuePtBr: "Onde sua mente tendeu a ir quando ficou sem estímulo digital?",
        evidenceAnchor: "Killingsworth & Gilbert (2010) · Mind-Wandering",
      },
      {
        day: 6,
        title: "Hobby Analógico ou Criativo",
        durationLabel: "15 min",
        microActionPtBr:
          "Dedique 15 minutos a uma atividade pelo prazer do processo (desenhar, cozinhar, tocar, escrever ou montar algo) sem buscar performance.",
        reflectionCuePtBr: "Como é agir sem pressão de avaliação externa?",
        evidenceAnchor: "Csikszentmihalyi (1990) · Experiência Autotélica",
      },
      {
        day: 7,
        title: "Mapa Semanal dos Seus Gatilhos de Flow",
        durationLabel: "5 min",
        microActionPtBr:
          "Anote o horário, o ambiente e o tipo de tarefa em que você mais entrou em imersão na semana e reserve 2 blocos fixos para a próxima.",
        reflectionCuePtBr: "Qual condição ambiental foi decisiva para seu melhor foco?",
        evidenceAnchor: "Gollwitzer (1999) · Implementação de Rotina",
      },
    ],
  },

  R: {
    pillar: "R",
    pillarNamePtBr: "Relacionamentos Positivos",
    colorHex: "#BE185D",
    protocolTitlePtBr: "Protocolo de 7 Dias · Vínculos, Escuta & Pertencimento (R)",
    subtitlePtBr: "Qualidade relacional, Resposta Ativa-Construtiva (ACR) e micro-conexões reais",
    scientificFoundationPtBr:
      "Fundamentado no Harvard Study of Adult Development (Waldinger & Schulz, 2023), na meta-análise de conexão social e mortalidade (Holt-Lunstad et al., 2015), na Resposta Ativa-Construtiva (Gable et al., 2004) e no WHR 2025 ('Caring and Sharing').",
    targetBehaviorPtBr:
      "Fortalecer segurança relacional por meio de escuta sem tela, celebração genuína e atos simples de cuidado mútuo.",
    paaGuardrailNotePtBr:
      "Rigor PAA: qualidade e confiança dos vínculos pesam mais do que volume de contatos digitais; respeitar limites saudáveis também faz parte de R.",
    primaryAxisNumber: 7,
    recommendedTedIds: ["TED-003", "TED-016", "TED-026"],
    days: [
      {
        day: 1,
        title: "Check-in Sincero sem Pressa",
        durationLabel: "3 min",
        microActionPtBr:
          "Envie uma mensagem genuína a alguém importante perguntando como a pessoa está de verdade — sem pedir favor nem falar de trabalho.",
        reflectionCuePtBr: "Como a pessoa reagiu ao receber interesse autêntico?",
        evidenceAnchor: "Sandstrom & Dunn (2014); Waldinger & Schulz (2023)",
      },
      {
        day: 2,
        title: "Escuta Sem Tela (5 Minutos Inteiros)",
        durationLabel: "5 min",
        microActionPtBr:
          "Em uma conversa hoje, vire o celular para baixo, mantenha contato visual confortável e ouça sem interromper nem preparar conselho imediato.",
        reflectionCuePtBr: "O que você percebeu na outra pessoa que normalmente perderia?",
        evidenceAnchor: "Rogers (1961); Przybylski & Weinstein (2013)",
      },
      {
        day: 3,
        title: "Resposta Ativa-Construtiva (ACR)",
        durationLabel: "4 min",
        microActionPtBr:
          "Quando alguém compartilhar uma boa notícia (mesmo pequena), demonstre entusiasmo genuíno e faça 2 perguntas curiosas para reviver o momento.",
        reflectionCuePtBr: "Como celebrar o acerto alheio fortaleceu a confiança entre vocês?",
        evidenceAnchor: "Gable, Reis, Impett & Asher (2004) · JPSP",
      },
      {
        day: 4,
        title: "Refeição ou Café Compartilhado",
        durationLabel: "15 min",
        microActionPtBr:
          "Combine fazer ao menos uma refeição ou pausa de café acompanhado(a) com conversa leve — um dos preditores destacados no WHR 2025.",
        reflectionCuePtBr: "Qual foi o impacto dessa pausa no seu humor ao longo da tarde?",
        evidenceAnchor: "Helliwell et al. (2025) · World Happiness Report",
      },
      {
        day: 5,
        title: "Micro-Ato de Benevolência Observável",
        durationLabel: "3 min",
        microActionPtBr:
          "Pratique um gesto concreto de gentileza com um colega, familiar ou desconhecido (elogio específico, ajuda prática ou atenção cordial).",
        reflectionCuePtBr: "Como esse gesto influenciou o clima do ambiente?",
        evidenceAnchor: "Dunn, Aknin & Norton (2008) · Science",
      },
      {
        day: 6,
        title: "Mapa da Rede de Apoio Real",
        durationLabel: "5 min",
        microActionPtBr:
          "Escreva o nome de 3 pessoas com quem você pode contar em dias difíceis e identifique 1 vínculo antigo que vale reativar.",
        reflectionCuePtBr: "Qual relação merece manutenção preventiva antes de uma crise?",
        evidenceAnchor: "Holt-Lunstad et al. (2015) · Perspectives on Psych. Science",
      },
      {
        day: 7,
        title: "Ritual Semanal de Pertencimento",
        durationLabel: "5 min",
        microActionPtBr:
          "Agende no calendário 1 encontro fixo de qualidade (presencial ou chamada de voz) para a próxima semana.",
        reflectionCuePtBr: "O que torna um encontro verdadeiramente restaurador para você?",
        evidenceAnchor: "Waldinger & Schulz (2023) · Social Fitness",
      },
    ],
  },

  M: {
    pillar: "M",
    pillarNamePtBr: "Significado & Propósito",
    colorHex: "#6D28D9",
    protocolTitlePtBr: "Protocolo de 7 Dias · Clareza de Valores & Propósito (M)",
    subtitlePtBr: "Alinhamento entre valores pessoais, rotina cotidiana e contribuição ao bem comum",
    scientificFoundationPtBr:
      "Ancorado na Eudaimonia (Aristóteles), busca de sentido (Frankl, 1946; Steger, 2009), Florescimento Humano (VanderWeele, 2017, PNAS; Global Flourishing Study 2025) e ODS da ONU.",
    targetBehaviorPtBr:
      "Conectar escolhas pequenas do dia a dia a valores autênticos e impacto útil para outras pessoas ou causas.",
    paaGuardrailNotePtBr:
      "Rigor PAA: propósito não precisa ser uma 'missão grandiosa única'; constrói-se em coerência cotidiana, pertencimento e serviço concreto.",
    primaryAxisNumber: 2,
    recommendedTedIds: ["TED-005", "TED-035", "TED-042"],
    days: [
      {
        day: 1,
        title: "Bússola de 3 Valores Inegociáveis",
        durationLabel: "5 min",
        microActionPtBr:
          "Escreva 3 valores centrais que definem quem você quer ser (ex.: integridade, cuidado, aprendizado) e dê 1 exemplo prático de cada.",
        reflectionCuePtBr: "Suas últimas 48 horas refletiram ao menos um desses valores?",
        evidenceAnchor: "Schwartz (2012); Steger (2009)",
      },
      {
        day: 2,
        title: "Quem se Beneficia do Que Eu Faço?",
        durationLabel: "4 min",
        microActionPtBr:
          "Escolha uma tarefa rotineira de estudo ou trabalho e anote concretamente quem será beneficiado se ela for bem feita.",
        reflectionCuePtBr: "Mudar o olhar de 'obrigação' para 'utilidade' alterou sua disposição?",
        evidenceAnchor: "Grant (2008) · Impacto Pró-Social",
      },
      {
        day: 3,
        title: "Filtro Anti-Miswanting",
        durationLabel: "5 min",
        microActionPtBr:
          "Revise 1 desejo de consumo ou status recente e pergunte: 'Isso nutre meus valores daqui a 6 meses ou é apenas comparação social?'",
        reflectionCuePtBr: "Qual desejo revelou ser externo em vez de autêntico?",
        evidenceAnchor: "Wilson & Gilbert (2003); Santos (2018)",
      },
      {
        day: 4,
        title: "Micro-Contribuição para um ODS",
        durationLabel: "6 min",
        microActionPtBr:
          "Escolha 1 ação prática alinhada a um Objetivo de Desenvolvimento Sustentável (reduzir desperdício, apoiar educação, cuidado comunitário).",
        reflectionCuePtBr: "Como agir pelo coletivo alimentou seu senso de pertencimento?",
        evidenceAnchor: "ONU Agenda 2030; WHR 2025",
      },
      {
        day: 5,
        title: "Carta Curta do Seu Eu de 1 Ano à Frente",
        durationLabel: "7 min",
        microActionPtBr:
          "Escreva 5 linhas como se fosse você daqui a 1 ano agradecendo por uma decisão corajosa e coerente tomada nesta semana.",
        reflectionCuePtBr: "Qual pequena escolha hoje aproxima você dessa versão?",
        evidenceAnchor: "Hershfield (2011) · Future Self-Continuity",
      },
      {
        day: 6,
        title: "Conversa Sobre o Que Importa",
        durationLabel: "8 min",
        microActionPtBr:
          "Pergunte a alguém de confiança: 'Qual momento recente te deu a sensação de que seu esforço valeu a pena?' e compartilhe o seu.",
        reflectionCuePtBr: "Que temas surgiram em comum entre vocês?",
        evidenceAnchor: "VanderWeele (2017) · PNAS",
      },
      {
        day: 7,
        title: "Declaração Viva de Propósito Semanal",
        durationLabel: "5 min",
        microActionPtBr:
          "Resuma em uma frase simples: 'Nesta semana, quero colocar [valor] em prática através de [ação concreta] para [quem/causa].'",
        reflectionCuePtBr: "Essa frase é pequena o suficiente para ser lembrada na terça-feira?",
        evidenceAnchor: "Seligman (2011) · Flourish",
      },
    ],
  },

  A: {
    pillar: "A",
    pillarNamePtBr: "Realização & Conquistas",
    colorHex: "#1D4ED8",
    protocolTitlePtBr: "Protocolo de 7 Dias · Progresso Sustentável & Método WOOP (A)",
    subtitlePtBr: "Micro-vitórias visíveis, planos Se-Então e autoeficácia sem perfeccionismo paralisante",
    scientificFoundationPtBr:
      "Fundamentado no método WOOP (Oettingen, 2014), Intenções de Implementação (Gollwitzer, 1999), Princípio do Progresso (Amabile & Kramer, 2011), Mentalidade de Crescimento (Dweck, 2006) e Autoeficácia (Bandura, 1997).",
    targetBehaviorPtBr:
      "Transformar metas abstratas em micro-entregas diárias concluídas, celebrando avanço real sem esgotamento.",
    paaGuardrailNotePtBr:
      "Rigor PAA: realização saudável (A) equilibra avanço e recuperação; metas excessivas sem autonomia elevam risco de burnout (Maslach & Leiter, 2016).",
    primaryAxisNumber: 6,
    recommendedTedIds: ["TED-009", "TED-021", "TED-024"],
    days: [
      {
        day: 1,
        title: "Definir 1 Meta WOOP da Semana",
        durationLabel: "5 min",
        microActionPtBr:
          "Escreva: Wish (desejo realista em 7 dias), Outcome (melhor resultado), Obstacle (principal obstáculo interno) e Plan (Se [obstáculo], então [ação]).",
        reflectionCuePtBr: "Nomear o obstáculo antes deixou o plano mais realista?",
        evidenceAnchor: "Oettingen (2014) · Rethinking Positive Thinking",
      },
      {
        day: 2,
        title: "Regra do Primeiro Passo de 5 Minutos",
        durationLabel: "5 min",
        microActionPtBr:
          "Quebre uma tarefa adiada na menor unidade possível e execute apenas os primeiros 5 minutos para vencer a inércia inicial.",
        reflectionCuePtBr: "Começar foi mais leve do que imaginar a tarefa inteira?",
        evidenceAnchor: "Gollwitzer (1999) · American Psychologist",
      },
      {
        day: 3,
        title: "Diário de Micro-Progresso",
        durationLabel: "3 min",
        microActionPtBr:
          "Ao final do expediente ou estudos, registre 2 avanços concretos (por menores que sejam) antes de listar pendências de amanhã.",
        reflectionCuePtBr: "Reconhecer progresso real mudou sua percepção do dia?",
        evidenceAnchor: "Amabile & Kramer (2011) · The Progress Principle",
      },
      {
        day: 4,
        title: "Design de Ambiente (Nudge Prático)",
        durationLabel: "4 min",
        microActionPtBr:
          "Deixe o material da sua prioridade visível na mesa na noite anterior e aumente o atrito de 1 distração concorrente.",
        reflectionCuePtBr: "Quanto menos força de vontade você precisou quando o ambiente ajudou?",
        evidenceAnchor: "Thaler & Sunstein (2008) · Nudge",
      },
      {
        day: 5,
        title: "Releitura de Erro com 'Ainda'",
        durationLabel: "4 min",
        microActionPtBr:
          "Substitua uma autocrítica fixa ('não sou bom nisso') por uma hipótese de processo ('ainda não domino esta etapa; meu próximo teste é...').",
        reflectionCuePtBr: "Qual ajuste concreto de estratégia surgiu dessa troca?",
        evidenceAnchor: "Dweck (2006) · Growth Mindset",
      },
      {
        day: 6,
        title: "Fechamento Limpo de Pendência Curta",
        durationLabel: "10 min",
        microActionPtBr:
          "Resolva 1 pendência aberta que está consumindo memória mental (e-mail, organização ou entrega curta) e marque como concluída.",
        reflectionCuePtBr: "Que alívio cognitivo veio ao fechar um ciclo aberto?",
        evidenceAnchor: "Masicampo & Baumeister (2011) · Efeito Zeigarnik",
      },
      {
        day: 7,
        title: "Balanço de Autoeficácia & Próximo Ciclo",
        durationLabel: "5 min",
        microActionPtBr:
          "Revise sua meta WOOP do Dia 1, celebre o percentual realizado com honestidade e ajuste o escopo para a próxima semana.",
        reflectionCuePtBr: "Que evidência real você construiu esta semana sobre sua capacidade de cumprir combinados?",
        evidenceAnchor: "Bandura (1997) · Self-Efficacy",
      },
    ],
  },

  V: {
    pillar: "V",
    pillarNamePtBr: "Vitalidade",
    colorHex: "#047857",
    protocolTitlePtBr: "Protocolo de 7 Dias · Ativação de Vitalidade (V)",
    subtitlePtBr: "Sono restaurador, luz natural, movimento acessível, natureza e regulação fisiológica",
    scientificFoundationPtBr:
      "Baseado na ciência do sono (Walker, 2017), prescrição verde de 120 min/semana na natureza (White et al., 2019, Scientific Reports), atividade física e humor (Singh et al., 2023, BJSM) e respiração fisiológica (Balban et al., 2023).",
    targetBehaviorPtBr:
      "Restaurar energia física e clareza cognitiva por meio de ajustes simples no ciclo vigília-sono, hidratação, movimento e pausas.",
    paaGuardrailNotePtBr:
      "Rigor PAA: em práticas de atenção/mindfulness, Kral, Davidson et al. (2022, Science Advances) destacam ganhos funcionais de regulação e atenção (não aumento estrutural de massa cinzenta em 8 semanas). Dores persistentes ou insônia crônica exigem avaliação médica.",
    primaryAxisNumber: 3,
    recommendedTedIds: ["TED-018", "TED-025", "TED-030"],
    days: [
      {
        day: 1,
        title: "Luz Natural nos Primeiros 30 Minutos",
        durationLabel: "10 min",
        microActionPtBr:
          "Logo ao acordar, exponha-se à luz natural externa (janela aberta ou breve caminhada) e beba um copo de água antes da primeira rede social.",
        reflectionCuePtBr: "Como ficou seu nível de alerta na primeira metade da manhã?",
        evidenceAnchor: "Walker (2017); Ritmo Circadiano",
      },
      {
        day: 2,
        title: "Suspiro Fisiológico & Expiração Longa",
        durationLabel: "3 min",
        microActionPtBr:
          "Faça 5 ciclos de inspiração suave em 4 segundos e expiração lenta em 6 segundos no intervalo mais tenso do dia.",
        reflectionCuePtBr: "Seus ombros, mandíbula e batimentos desaceleraram após os 5 ciclos?",
        evidenceAnchor: "Balban et al. (2023) · Cell Reports Medicine",
      },
      {
        day: 3,
        title: "Dose de Movimento Acessível (15 min)",
        durationLabel: "15 min",
        microActionPtBr:
          "Inclua 15 minutos contínuos de caminhada ativa, alongamento dinâmico ou dança — escolhendo intensidade sustentável para hoje.",
        reflectionCuePtBr: "Qual foi a diferença de disposição antes e 10 minutos depois de se mover?",
        evidenceAnchor: "Singh et al. (2023) · British Journal of Sports Medicine",
      },
      {
        day: 4,
        title: "Pausa Verde (Dose da Natureza)",
        durationLabel: "20 min",
        microActionPtBr:
          "Passe 20 minutos em parque, praça, jardim ou observando vegetação natural — somando para a referência semanal de 120 min em natureza.",
        reflectionCuePtBr: "Como o ambiente natural influenciou a velocidade dos seus pensamentos?",
        evidenceAnchor: "White et al. (2019) · Scientific Reports",
      },
      {
        day: 5,
        title: "Desaceleração Digital 30 Min Antes de Dormir",
        durationLabel: "30 min",
        microActionPtBr:
          "Reduza luz intensa e notificações 30 minutos antes do horário alvo de dormir, trocando rolagem infinita por leitura leve ou preparo do dia seguinte.",
        reflectionCuePtBr: "Foi mais fácil pegar no sono sem estímulos de tela na cama?",
        evidenceAnchor: "Walker (2017) · Why We Sleep",
      },
      {
        day: 6,
        title: "Pausa de Hidratação e Postura a Cada 90 Min",
        durationLabel: "2 min",
        microActionPtBr:
          "Configure 3 lembretes simples ao longo do dia para levantar, beber água, olhar para um ponto distante (regra 20-20-20) e soltar os ombros.",
        reflectionCuePtBr: "Micro-pausas reduziram o cansaço acumulado no fim da tarde?",
        evidenceAnchor: "Ergonomia Cognitiva & Recuperação Ultradiana",
      },
      {
        day: 7,
        title: "Termômetro de Energia & Contrato de Sono",
        durationLabel: "5 min",
        microActionPtBr:
          "Avalie de 0 a 10 sua energia na semana e defina 1 horário realista de deitar e 2 pausas de movimento fixas para os próximos 7 dias.",
        reflectionCuePtBr: "Qual ajuste corporal gerou o maior retorno de clareza mental?",
        evidenceAnchor: "Butler & Kern (2016) · PERMA-Profiler (+V)",
      },
    ],
  },
};

export function prescribeSevenDayProtocol(params: {
  scores: Record<PermaPillar, number>;
  participantFirstName?: string;
}): PrescribedSevenDayProtocol {
  const ordered = (["P", "E", "R", "M", "A", "V"] as const)
    .map((pillar) => ({ pillar, score: params.scores[pillar] ?? 50 }))
    .sort((a, b) => a.score - b.score);

  const primaryPillar = ordered[0].pillar;
  const secondaryPillar = ordered[1].pillar;

  const primaryProtocol = PERMA_SEVEN_DAY_PROTOCOLS[primaryPillar];
  const secondaryProtocol = PERMA_SEVEN_DAY_PROTOCOLS[secondaryPillar];

  const matchedPractices = YOUTH_MICRO_PRACTICES.filter(
    (p) => p.pillar === primaryPillar || p.pillar === secondaryPillar,
  ).slice(0, 4);

  const tedIds = new Set([
    ...primaryProtocol.recommendedTedIds,
    ...secondaryProtocol.recommendedTedIds.slice(0, 1),
  ]);
  const matchedTedTalks = CURATED_TED_CATALOG.filter((t) => tedIds.has(t.id));

  const namePrefix = params.participantFirstName ? `${params.participantFirstName}, ` : "";
  const summaryPtBr =
    `${namePrefix}prescrevemos iniciar pelo ${primaryProtocol.protocolTitlePtBr} ` +
    `(menor pontuação atual: ${ordered[0].score}%), com reforço complementar em ` +
    `${secondaryProtocol.pillarNamePtBr} (${ordered[1].score}%). São micro-ações de 2 a 20 min/dia com base científica auditada.`;

  return {
    primaryPillar,
    secondaryPillar,
    primaryProtocol,
    secondaryProtocol,
    matchedPractices,
    matchedTedTalks,
    summaryPtBr,
  };
}
