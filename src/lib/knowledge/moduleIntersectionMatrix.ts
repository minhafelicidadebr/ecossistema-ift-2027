/**
 * Matriz Canônica de Intersecção Pedagógica & RAG v3.0 (35 Módulos · 7 Eixos)
 *
 * Conecta de forma determinística e cientificamente auditada (PAA v3.0):
 * - Os 35 módulos oficiais da Formação em Ciência da Felicidade (`m1-1` a `m7-5`);
 * - Os 8 Laboratórios de Artigos Científicos Animados (`INTERACTIVE_ARTICLES`);
 * - Os 6 Hubs & Protocolos da Arena PERMA+V (`PERMA_HUBS`);
 * - As 45 Palestras TED/TEDx 100% funcionais com capas oficiais 16:9 (`TED_PERMA_CATALOG`);
 * - As Evidências Canônicas N1–N2 + Marcos Jurídicos + DRIVER (`CANONICAL_EVIDENCE_RECORDS`).
 *
 * Módulo 100% isomórfico (sem imports de imagem ou DOM) — seguro para React, Node Express,
 * `node:test` e Vitest.
 */

import {
  CANONICAL_EVIDENCE_RECORDS,
  LEGAL_RIGHTS_ANCHORS,
  type CanonicalEvidenceRecord,
  type LegalNormRecord,
  type PermaPillar,
} from "./canonicalEvidenceRegistry.ts";
import { CURATED_TED_CATALOG } from "./curatedTedCatalog.ts";
import { TED_PERMA_CATALOG, type TedPermaTalk } from "../../data/tedPermaCatalog.ts";
import {
  INTERACTIVE_ARTICLES,
  type InteractiveScientificArticle,
} from "../youth-academy/interactiveArticlesData.ts";
import { PERMA_HUBS, type PermaHubConfig } from "../youth-academy/permaHubsData.ts";

export interface ModulePermaLabBridge {
  readonly pillar: PermaPillar;
  readonly protocolTitle: string;
  readonly duration: string;
  readonly microAction: string;
}

export interface ModuleNeuroNarrative {
  readonly curiosityTrigger: string;
  readonly activeRecallPrompt: string;
  readonly realWorldTransfer: string;
}

export interface ModuleIntersectionEntry {
  readonly moduleId: string;
  readonly axisNumber: number;
  readonly moduleIndex: number; // 0..4
  readonly moduleShortTitle: string;
  readonly primaryPillar: PermaPillar;
  readonly secondaryPillars: readonly PermaPillar[];
  readonly featuredArticleId: string;
  readonly articleBridgeReason: string;
  readonly permaLabBridge: ModulePermaLabBridge;
  readonly tedCodes: readonly string[];
  readonly evidenceCodes: readonly string[];
  readonly neuroNarrative: ModuleNeuroNarrative;
  readonly paaModuleGuardrail: string;
}

export interface ModuleEnrichedBundle {
  readonly entry: ModuleIntersectionEntry;
  readonly article: InteractiveScientificArticle | undefined;
  readonly permaHub: PermaHubConfig | undefined;
  readonly tedTalks: readonly (TedPermaTalk & {
    readonly titlePtBr: string;
    readonly embedUrlPtBr: string;
    readonly centralThesisPtBr: string;
    readonly paaCautionNote?: string;
    readonly reflectionPromptPtBr?: string;
  })[];
  readonly evidences: readonly CanonicalEvidenceRecord[];
  readonly legalAnchors: readonly LegalNormRecord[];
}

export const MODULE_INTERSECTION_MATRIX: readonly ModuleIntersectionEntry[] = [
  // ─── EIXO 1 · FUNDAMENTOS DA CIÊNCIA DA FELICIDADE ────────────────────────
  {
    moduleId: "m1-1",
    axisNumber: 1,
    moduleIndex: 0,
    moduleShortTitle: "Da Filosofia Antiga à Ciência Moderna",
    primaryPillar: "M",
    secondaryPillars: ["P"],
    featuredArticleId: "cognitive-illusions-miswanting",
    articleBridgeReason:
      "Mostra experimentalmente por que nossas intuições sobre o que traz felicidade falham — ligando Aristóteles à psicologia experimental contemporânea.",
    permaLabBridge: {
      pillar: "M",
      protocolTitle: "Bússola Eudaimônica de 3 Minutos",
      duration: "3 min",
      microAction: "Diferencie 1 escolha de prazer rápido de 1 escolha alinhada aos seus valores hoje.",
    },
    tedCodes: ["TED-004", "TED-012"],
    evidenceCodes: ["B01", "PAA-01"],
    neuroNarrative: {
      curiosityTrigger:
        "Se Aristóteles e a neurociência concordam que 'sentir prazer' não basta, por que o cérebro continua perseguindo atalhos?",
      activeRecallPrompt:
        "Explique com suas palavras a diferença entre hedonia (prazer momentâneo) e eudaimonia (florescimento com sentido).",
      realWorldTransfer:
        "Observe 1 decisão de consumo ou uso do tempo hoje e teste se ela alimenta sua eudaimonia.",
    },
    paaModuleGuardrail:
      "Classifique contribuições filosóficas como fundamento conceitual e distinga claramente de achados empíricos N1/N2.",
  },
  {
    moduleId: "m1-2",
    axisNumber: 1,
    moduleIndex: 1,
    moduleShortTitle: "Psicologia Positiva: A Ciência do Florescimento",
    primaryPillar: "P",
    secondaryPillars: ["E", "M"],
    featuredArticleId: "happiness-formula-nuance",
    articleBridgeReason:
      "Desconstrói o modelo 50/40/10 com o rigor de Brown & Rohrer (2020) e evidencia onde a agência intencional realmente atua.",
    permaLabBridge: {
      pillar: "P",
      protocolTitle: "Três Coisas Boas com Causa",
      duration: "4 min",
      microAction: "Anote 1 fato positivo de hoje e o mecanismo causal que permitiu que ele acontecesse.",
    },
    tedCodes: ["TED-001", "TED-007"],
    evidenceCodes: ["B01", "PAA-04", "PAA-02"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que estudar apenas transtornos não ensina automaticamente como cultivar florescimento humano?",
      activeRecallPrompt:
        "Por que o gráfico 50/40/10 deve ser ensinado como heurístico didático e não como fórmula matemática individual?",
      realWorldTransfer:
        "Escolha 1 força pessoal e aplique-a deliberadamente numa tarefa rotineira nas próximas 24 horas.",
    },
    paaModuleGuardrail:
      "Trava PAA-04 obrigatória: 50/40/10 é heurístico populacional (Brown & Rohrer, 2020). PPIs são educativas/preventivas (Carr et al., 2021), não tratamento clínico.",
  },
  {
    moduleId: "m1-3",
    axisNumber: 1,
    moduleIndex: 2,
    moduleShortTitle: "Método PERMA+V",
    primaryPillar: "V",
    secondaryPillars: ["P", "E", "R", "M", "A"],
    featuredArticleId: "harvard-85-years-life-sim",
    articleBridgeReason:
      "Traduz em simulação longitudinal de 85 anos como os 6 pilares PERMA+V (especialmente Relacionamentos e Vitalidade) se acumulam ao longo da vida.",
    permaLabBridge: {
      pillar: "V",
      protocolTitle: "Pulso PERMA+V & Alavanca Prioritária",
      duration: "5 min",
      microAction: "Identifique seu pilar com menor nota atual e ative 1 micro-hábito de 2 minutos para elevá-lo.",
    },
    tedCodes: ["TED-003", "TED-009", "TED-001"],
    evidenceCodes: ["B06", "B01"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que melhorar apenas 1 pilar negligenciado (ex.: sono/vitalidade) gera efeito cascata sobre atenção, humor e vínculos?",
      activeRecallPrompt:
        "Liste os 6 pilares do PERMA+V e dê 1 indicador observável de rotina para o pilar que você menos cultiva hoje.",
      realWorldTransfer:
        "Faça o diagnóstico PERMA+V e teste o Protocolo de Ativação de 7 Dias no pilar de maior alavanca.",
    },
    paaModuleGuardrail:
      "O PERMA-Profiler (Butler & Kern, 2016) é instrumento educacional multidimensional — jamais diagnóstico clínico.",
  },
  {
    moduleId: "m1-4",
    axisNumber: 1,
    moduleIndex: 3,
    moduleShortTitle: "Método SPIRE",
    primaryPillar: "V",
    secondaryPillars: ["M", "P"],
    featuredArticleId: "somatic-emotion-map",
    articleBridgeReason:
      "Conecta a dimensão Física e Emocional do SPIRE ao Atlas Somático de Nummenmaa (2014), mostrando como emoções se expressam no corpo.",
    permaLabBridge: {
      pillar: "V",
      protocolTitle: "Escaneamento Somático + Suspiro Fisiológico",
      duration: "2 min",
      microAction: "Mapeie onde está a tensão corporal agora e faça 3 ciclos de dupla inspiração + expiração longa.",
    },
    tedCodes: ["TED-008", "TED-016", "TED-006"],
    evidenceCodes: ["PAA-02", "B01"],
    neuroNarrative: {
      curiosityTrigger:
        "Se o cérebro constrói emoções integrando sinais do corpo (interocepção), como ler o corpo ajuda na regulação emocional?",
      activeRecallPrompt:
        "Como o SPIRE (Espiritual, Físico, Intelectual, Relacional e Emocional) complementa o modelo PERMA+V?",
      realWorldTransfer:
        "Antes de reagir a uma situação tensa hoje, nomeie a sensação física (peito, ombros, respiração) por 15 segundos.",
    },
    paaModuleGuardrail:
      "Evite neuromitos de lateralização hemisférica (TED-006) e respeite Kral, Davidson et al. (2022) sobre ganhos funcionais de práticas mente-corpo.",
  },
  {
    moduleId: "m1-5",
    axisNumber: 1,
    moduleIndex: 4,
    moduleShortTitle: "Broaden-and-Build & Hedonia vs. Eudaimonia",
    primaryPillar: "P",
    secondaryPillars: ["M"],
    featuredArticleId: "hedonic-treadmill-savoring",
    articleBridgeReason:
      "Simula a Esteira Hedônica (adaptação rápida a bens materiais) e demonstra o Savoring como antídoto baseado em evidência.",
    permaLabBridge: {
      pillar: "P",
      protocolTitle: "Savoring Sensorial de 90 Segundos",
      duration: "2 min",
      microAction: "Desacelere 1 momento agradável do dia e descreva 3 detalhes sensoriais sem olhar para telas.",
    },
    tedCodes: ["TED-010", "TED-015", "TED-004"],
    evidenceCodes: ["PAA-03", "B01"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que uma compra desejada perde o brilho em poucas semanas enquanto memórias compartilhadas crescem com o tempo?",
      activeRecallPrompt:
        "Explique o mecanismo 'ampliar e construir' (Broaden-and-Build) sem recorrer à razão matemática retratada 3:1.",
      realWorldTransfer:
        "Substitua hoje 1 consumo automático por uma micro-experiência compartilhada ou prática de savoring.",
    },
    paaModuleGuardrail:
      "Trava PAA-03 obrigatória: a teoria Broaden-and-Build segue válida, mas a razão matemática 2,9013 / 3:1 foi retratada (Brown, Sokal & Friedman, 2013).",
  },

  // ─── EIXO 2 · SUSTENTABILIDADE, NATUREZA E ODS ────────────────────────────
  {
    moduleId: "m2-1",
    axisNumber: 2,
    moduleIndex: 0,
    moduleShortTitle: "Bem-estar Humano e os 17 ODS",
    primaryPillar: "M",
    secondaryPillars: ["V", "R"],
    featuredArticleId: "hedonic-treadmill-savoring",
    articleBridgeReason:
      "Mostra como sair do hiperconsumo (Esteira Hedônica) reduz a pegada ecológica e eleva simultaneamente o bem-estar subjetivo (ODS 3 e ODS 12).",
    permaLabBridge: {
      pillar: "M",
      protocolTitle: "Conexão Diária com 1 ODS",
      duration: "3 min",
      microAction: "Vincule 1 tarefa do seu estudo ou trabalho a um dos 17 ODS da Agenda 2030.",
    },
    tedCodes: ["TED-014", "TED-015"],
    evidenceCodes: ["B02", "W03"],
    neuroNarrative: {
      curiosityTrigger:
        "Como países conseguem alta expectativa de vida feliz consumindo uma fração dos recursos ecológicos de economias hiperconsumistas?",
      activeRecallPrompt:
        "Quais variáveis compõem o Índice do Planeta Feliz (HPI) e por que o PIB isolado ignora custos ecológicos?",
      realWorldTransfer:
        "Mapeie 1 hábito cotidiano de menor pegada ecológica que também amplia seu bem-estar relacional.",
    },
    paaModuleGuardrail:
      "Indicadores compostos (HPI/FIB/ODS) expressam associações populacionais e escolhas normativas — explicite sempre sua metodologia.",
  },
  {
    moduleId: "m2-2",
    axisNumber: 2,
    moduleIndex: 1,
    moduleShortTitle: "Capital Natural e Bem-estar Psicológico",
    primaryPillar: "V",
    secondaryPillars: ["P", "M"],
    featuredArticleId: "somatic-emotion-map",
    articleBridgeReason:
      "Ajuda o estudante a perceber como a exposição à natureza (biofilia) reduz ativação fisiológica de estresse e restaura o tônus corporal.",
    permaLabBridge: {
      pillar: "V",
      protocolTitle: "Dose de Natureza (Meta 120 min/sem)",
      duration: "10 min",
      microAction: "Faça uma pausa de 10 minutos sob luz natural ou próximo a árvores sem notificações no celular.",
    },
    tedCodes: ["TED-038", "TED-040", "TED-037"],
    evidenceCodes: ["B02", "P09"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que 20 minutos em um parque reduzem ruminação mental de forma mensurável comparado ao mesmo tempo em avenida ruidosa?",
      activeRecallPrompt:
        "O que mostram White et al. (2019) e Bratman et al. (2019) sobre a relação entre contato com a natureza e saúde mental?",
      realWorldTransfer:
        "Agende 2 blocos de 20 minutos ao ar livre esta semana para somar rumo à referência observacional de 120 min/semana.",
    },
    paaModuleGuardrail:
      "A referência de 120 min/semana (White et al., 2019) é associação observacional populacional (N2), não prescrição médica isolada.",
  },
  {
    moduleId: "m2-3",
    axisNumber: 2,
    moduleIndex: 2,
    moduleShortTitle: "Economia Circular e Felicidade Sustentável",
    primaryPillar: "P",
    secondaryPillars: ["M", "E"],
    featuredArticleId: "hedonic-treadmill-savoring",
    articleBridgeReason:
      "Demonstra por que posse excessiva alimenta adaptação hedônica e sobrecarga decisória, favorecendo modelos circulares e suficientes.",
    permaLabBridge: {
      pillar: "P",
      protocolTitle: "Auditoria de Suficiência Consciente",
      duration: "5 min",
      microAction: "Escolha 1 item que você pensava comprar por impulso e aguarde 72h avaliando se traz ganho real.",
    },
    tedCodes: ["TED-015", "TED-011"],
    evidenceCodes: ["B02", "B07"],
    neuroNarrative: {
      curiosityTrigger:
        "Quando ter mais opções e mais objetos começa a reduzir — em vez de aumentar — nossa satisfação cotidiana?",
      activeRecallPrompt:
        "Conecte o Paradoxo da Escolha (Barry Schwartz) à Economia Circular e à adaptação hedônica.",
      realWorldTransfer:
        "Aplique a regra da suficiência em 1 decisão de consumo ou descarte consciente esta semana.",
    },
    paaModuleGuardrail:
      "Separe impacto comportamental individual (micro) de políticas industriais e regulatórias de economia circular (macro).",
  },
  {
    moduleId: "m2-4",
    axisNumber: 2,
    moduleIndex: 3,
    moduleShortTitle: "Cidades Felizes e Urbanismo do Bem-estar",
    primaryPillar: "R",
    secondaryPillars: ["V", "E"],
    featuredArticleId: "christakis-social-contagion",
    articleBridgeReason:
      "Ilustra como espaços públicos caminháveis amplificam redes de confiança e contágio pró-social em até 3 graus de separação no bairro.",
    permaLabBridge: {
      pillar: "R",
      protocolTitle: "Micro-Conexão de Vizinhança",
      duration: "3 min",
      microAction: "Cumprimente pelo nome 1 pessoa do seu trajeto diário (portaria, comércio local ou escola).",
    },
    tedCodes: ["TED-037", "TED-039", "TED-014"],
    evidenceCodes: ["B02", "B06"],
    neuroNarrative: {
      curiosityTrigger:
        "Como o desenho de uma calçada, praça ou paisagem sonora altera diretamente a solidão e a confiança social de uma cidade?",
      activeRecallPrompt:
        "Cite 2 atributos urbanos que elevam simultaneamente a vitalidade física (V) e o capital social (R).",
      realWorldTransfer:
        "Mapeie 1 espaço público do seu bairro que promove convivência e reflita sobre o que falta para torná-lo mais acessível.",
    },
    paaModuleGuardrail:
      "Evidências urbanas mostram associações contextuais dependentes de segurança, mobilidade e renda local.",
  },
  {
    moduleId: "m2-5",
    axisNumber: 2,
    moduleIndex: 4,
    moduleShortTitle: "Ação Climática e Bem-estar Intergeracional",
    primaryPillar: "M",
    secondaryPillars: ["R", "A"],
    featuredArticleId: "woop-if-then-architecture",
    articleBridgeReason:
      "Transforma eco-ansiedade paralisante em plano concreto de ação coletiva usando Intenções SE-ENTÃO (WOOP).",
    permaLabBridge: {
      pillar: "M",
      protocolTitle: "Plano WOOP de Cuidado Intergeracional",
      duration: "5 min",
      microAction: "Defina 1 ação comunitária sustentável e 1 plano SE-ENTÃO para mantê-la no próximo mês.",
    },
    tedCodes: ["TED-025", "TED-036", "TED-040"],
    evidenceCodes: ["B02", "W03"],
    neuroNarrative: {
      curiosityTrigger:
        "Como converter preocupação climática em agência construtiva sem cair nem na negação nem no esgotamento emocional?",
      activeRecallPrompt:
        "Por que pertencimento comunitário e ação concreta reduzem impotência diante de desafios climáticos globais?",
      realWorldTransfer:
        "Estruture 1 compromisso coletivo simples na escola, família ou trabalho alinhado aos ODS 13/15.",
    },
    paaModuleGuardrail:
      "Não individualize integralmente crises sistêmicas: combine agência pessoal com participação cívica e políticas públicas.",
  },

  // ─── EIXO 3 · PROGRESSO SOCIOECONÔMICO E PRODUTIVIDADE ────────────────────
  {
    moduleId: "m3-1",
    axisNumber: 3,
    moduleIndex: 0,
    moduleShortTitle: "O ROI da Felicidade no Trabalho",
    primaryPillar: "A",
    secondaryPillars: ["P"],
    featuredArticleId: "cognitive-illusions-miswanting",
    articleBridgeReason:
      "Revela vieses de decisão que levam gestores a superestimar incentivos puramente financeiros e subestimar bem-estar sustentável.",
    permaLabBridge: {
      pillar: "A",
      protocolTitle: "Checklist da Escada Causal (4 Degraus)",
      duration: "4 min",
      microAction: "Antes de afirmar 'ROI de bem-estar', classifique o dado em Execução, Mudança, Efeito ou Simulação P&L.",
    },
    tedCodes: ["TED-044", "TED-045"],
    evidenceCodes: ["PAA-01", "B03"],
    neuroNarrative: {
      curiosityTrigger:
        "Qual é o impacto real medido em campo do bem-estar sobre a produtividade — e por que devemos desconfiar de números inflados?",
      activeRecallPrompt:
        "Diferencie o dado empírico de Bellet, De Neve & Ward (2024: +13% em contexto específico) de promessas genéricas de palco.",
      realWorldTransfer:
        "Avalie 1 indicador de equipe distinguindo atividade realizada (Execução) de impacto real observado.",
    },
    paaModuleGuardrail:
      "Trava PAA obrigatória (TED-044 + Escada Causal): jamais prometer ROI garantido; rotular projeções financeiras como Simulação P&L.",
  },
  {
    moduleId: "m3-2",
    axisNumber: 3,
    moduleIndex: 1,
    moduleShortTitle: "Psicologia do Flow e Alta Performance",
    primaryPillar: "E",
    secondaryPillars: ["A"],
    featuredArticleId: "wandering-mind-attention",
    articleBridgeReason:
      "Reproduz o Radar da Atenção (Killingsworth & Gilbert 2010 + Gloria Mark 2008) mostrando o custo cognitivo das interrupções para o Flow.",
    permaLabBridge: {
      pillar: "E",
      protocolTitle: "Bloco Protegido de Flow (25 min)",
      duration: "25 min",
      microAction: "Silencie notificações, escolha 1 tarefa de desafio calibrado e trabalhe sem alternar abas.",
    },
    tedCodes: ["TED-002", "TED-035"],
    evidenceCodes: ["B01", "B03"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que uma interrupção de 30 segundos pode custar mais de 20 minutos até o cérebro recuperar foco profundo?",
      activeRecallPrompt:
        "Quais são as 3 condições necessárias para entrar em estado de Flow segundo Csikszentmihalyi?",
      realWorldTransfer:
        "Proteja 1 janela fixa de trabalho profundo amanhã eliminando alertas visuais e sonoros.",
    },
    paaModuleGuardrail:
      "Flow requer metas claras e carga viável — nunca usar 'engajamento' para mascarar sobrecarga crônica de trabalho.",
  },
  {
    moduleId: "m3-3",
    axisNumber: 3,
    moduleIndex: 2,
    moduleShortTitle: "Capital Psicológico (PsyCap)",
    primaryPillar: "A",
    secondaryPillars: ["E", "M"],
    featuredArticleId: "woop-if-then-architecture",
    articleBridgeReason:
      "Operacionaliza Esperança (caminhos + agência) e Autoeficácia do PsyCap por meio do protocolo científico WOOP / SE-ENTÃO.",
    permaLabBridge: {
      pillar: "A",
      protocolTitle: "Micro-Auditoria HERO (PsyCap)",
      duration: "4 min",
      microAction: "Desenhe 1 plano alternativo ('Plano B') para um obstáculo previsto na sua semana (Esperança ativa).",
    },
    tedCodes: ["TED-020", "TED-030", "TED-029"],
    evidenceCodes: ["B03", "B05"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que otimismo realista acompanhado de planos contra obstáculos supera o 'pensamento positivo' ingênuo?",
      activeRecallPrompt:
        "Descreva os 4 recursos do PsyCap (HERO: Hope, Efficacy, Resilience, Optimism) e como podem ser desenvolvidos.",
      realWorldTransfer:
        "Escreva 1 intenção SE-ENTÃO para sustentar sua autoeficácia no próximo desafio profissional ou acadêmico.",
    },
    paaModuleGuardrail:
      "Meta-análise Avey et al. (2011 · N1) mostra ganhos robustos de PsyCap, mas sem substituir condições dignas de trabalho.",
  },
  {
    moduleId: "m3-4",
    axisNumber: 3,
    moduleIndex: 3,
    moduleShortTitle: "Inovação e Segurança Psicológica",
    primaryPillar: "R",
    secondaryPillars: ["E", "A"],
    featuredArticleId: "christakis-social-contagion",
    articleBridgeReason:
      "Demonstra como normas de confiança e escuta se propagam em rede, criando o terreno onde equipes ousam experimentar e aprender.",
    permaLabBridge: {
      pillar: "R",
      protocolTitle: "Pergunta de Abertura Segura",
      duration: "3 min",
      microAction: "Na próxima reunião, pergunte explicitamente: 'Que risco ou dúvida ainda não colocamos na mesa?'",
    },
    tedCodes: ["TED-043", "TED-023", "TED-035"],
    evidenceCodes: ["B03", "P08", "I04"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que times com menor hierarquia defensiva detectam erros mais cedo e inovam com mais consistência?",
      activeRecallPrompt:
        "Diferencie segurança psicológica (espaço para candura e aprendizado) de falta de rigor ou ausência de metas.",
      realWorldTransfer:
        "Reconheça publicamente 1 aprendizado útil vindo de um erro ou hipótese refutada na sua equipe/turma.",
    },
    paaModuleGuardrail:
      "Segurança psicológica é construída por práticas recorrentes de liderança e desenho de equipe (Edmondson, 2019), não por slogans.",
  },
  {
    moduleId: "m3-5",
    axisNumber: 3,
    moduleIndex: 4,
    moduleShortTitle: "Economia da Felicidade: Políticas Baseadas em Evidência",
    primaryPillar: "M",
    secondaryPillars: ["A", "P"],
    featuredArticleId: "happiness-formula-nuance",
    articleBridgeReason:
      "Clarifica o peso real das condições socioeconômicas e institucionais na variação do bem-estar entre populações.",
    permaLabBridge: {
      pillar: "M",
      protocolTitle: "Leitura Crítica de Indicadores (Além do PIB)",
      duration: "5 min",
      microAction: "Compare 1 política pública sob duas lentes: custo financeiro imediato e ganho em bem-estar (WELLBY).",
    },
    tedCodes: ["TED-012", "TED-013", "TED-014"],
    evidenceCodes: ["PAA-01", "W03"],
    neuroNarrative: {
      curiosityTrigger:
        "Afinal, dinheiro aumenta a felicidade acima de US$ 75 mil por ano ou existe um teto? O que diz a revisão PNAS 2023?",
      activeRecallPrompt:
        "Resuma o consenso da colaboração adversarial Killingsworth, Kahneman & Mellers (2023, PNAS).",
      realWorldTransfer:
        "Ao analisar uma notícia econômica esta semana, pergunte: 'Que indicador humano além do PIB foi medido aqui?'",
    },
    paaModuleGuardrail:
      "Trava PAA-01 obrigatória: citar Killingsworth, Kahneman & Mellers (2023, PNAS) sempre que o teto de US$ 75k for mencionado.",
  },

  // ─── EIXO 4 · EDUCAÇÃO POSITIVA E JUVENTUDE ───────────────────────────────
  {
    moduleId: "m4-1",
    axisNumber: 4,
    moduleIndex: 0,
    moduleShortTitle: "Educação Positiva: Fundamentos",
    primaryPillar: "E",
    secondaryPillars: ["P", "R"],
    featuredArticleId: "happiness-formula-nuance",
    articleBridgeReason:
      "Oferece uma base científica limpa para explicar a estudantes e docentes o que a escola pode cultivar sem promessas irreais.",
    permaLabBridge: {
      pillar: "P",
      protocolTitle: "Abertura de Aula com Check-in de 60s",
      duration: "2 min",
      microAction: "Inicie uma aula ou sessão de estudo perguntando 1 pequena conquista ou curiosidade do dia.",
    },
    tedCodes: ["TED-031", "TED-033", "TED-001"],
    evidenceCodes: ["B01", "B04"],
    neuroNarrative: {
      curiosityTrigger:
        "Como ensinar tanto desempenho acadêmico quanto bem-estar emocional sem competir pelo tempo do currículo?",
      activeRecallPrompt:
        "O que define a Educação Positiva (duplo hélice: habilidades acadêmicas + habilidades de florescimento)?",
      realWorldTransfer:
        "Integre 1 pergunta de conexão pessoal ao tema curricular na sua próxima aula ou sessão de estudo.",
    },
    paaModuleGuardrail:
      "Escopo estritamente educacional/preventivo e conformidade obrigatória com a LGPD Art. 14 para dados de crianças e adolescentes.",
  },
  {
    moduleId: "m4-2",
    axisNumber: 4,
    moduleIndex: 1,
    moduleShortTitle: "Competências Socioemocionais (CASEL)",
    primaryPillar: "R",
    secondaryPillars: ["P", "V"],
    featuredArticleId: "somatic-emotion-map",
    articleBridgeReason:
      "Treina autoconhecimento e autogestão (pilares CASEL) traduzindo emoções abstratas em sinais corporais concretos e nomeáveis.",
    permaLabBridge: {
      pillar: "R",
      protocolTitle: "Granularidade Emocional + Escuta Ativa",
      duration: "3 min",
      microAction: "Substitua rótulos vagos ('estou mal') por 2 palavras precisas e valide o sentimento antes de aconselhar.",
    },
    tedCodes: ["TED-008", "TED-018", "TED-024"],
    evidenceCodes: ["B01", "T05/T06"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que estudantes com vocabulário emocional mais preciso regulam melhor frustrações em provas e conflitos?",
      activeRecallPrompt:
        "Cite as 5 competências centrais do framework CASEL e dê 1 exemplo escolar de tomada de decisão responsável.",
      realWorldTransfer:
        "Use o Atlas Somático para identificar seu estado emocional antes de uma tarefa exigente hoje.",
    },
    paaModuleGuardrail:
      "Cipriano et al. (2023 · N1, 424 estudos) comprovam eficácia de programas SEL estruturados; não substituem psicoterapia clínica.",
  },
  {
    moduleId: "m4-3",
    axisNumber: 4,
    moduleIndex: 2,
    moduleShortTitle: "Mindfulness na Educação",
    primaryPillar: "E",
    secondaryPillars: ["V"],
    featuredArticleId: "wandering-mind-attention",
    articleBridgeReason:
      "Mostra por que treinar o retorno gentil da atenção reduz a divagação ansiosa em sala de aula sem recorrer a neuromitos.",
    permaLabBridge: {
      pillar: "V",
      protocolTitle: "Âncora Respiratória Escolar (90s)",
      duration: "2 min",
      microAction: "Pratique 6 respirações lentas voluntárias observando o ar entrar e sair antes de iniciar o estudo.",
    },
    tedCodes: ["TED-007", "TED-036", "TED-006"],
    evidenceCodes: ["PAA-02", "B01"],
    neuroNarrative: {
      curiosityTrigger:
        "O que realmente muda quando estudantes praticam atenção plena — e qual afirmação popular sobre o cérebro precisa ser corrigida?",
      activeRecallPrompt:
        "Explique a diferença entre ganhos funcionais de atenção/regulação e a afirmação não replicada sobre massa cinzenta em 8 semanas.",
      realWorldTransfer:
        "Teste 90 segundos de pausa atencional voluntária antes de abrir cadernos ou iniciar uma prova simulada.",
    },
    paaModuleGuardrail:
      "Trava PAA-02 obrigatória (Kral, Davidson et al., 2022 · Science Advances): enfatizar ganhos funcionais e participação sempre voluntária.",
  },
  {
    moduleId: "m4-4",
    axisNumber: 4,
    moduleIndex: 3,
    moduleShortTitle: "Forças de Caráter na Escola",
    primaryPillar: "M",
    secondaryPillars: ["E", "R"],
    featuredArticleId: "cognitive-illusions-miswanting",
    articleBridgeReason:
      "Combate comparações sociais distorcidas ajudando jovens a reconhecer e exercitar suas forças de assinatura (VIA) em contextos reais.",
    permaLabBridge: {
      pillar: "E",
      protocolTitle: "Caça às Forças VIA em Ação",
      duration: "4 min",
      microAction: "Reconheça explicitamente 1 força de caráter (ex.: curiosidade, bondade, perseverança) em um colega hoje.",
    },
    tedCodes: ["TED-001", "TED-032", "TED-033"],
    evidenceCodes: ["B01", "T03"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que feedback focado em forças observáveis em ação aumenta mais o engajamento do que elogios genéricos de talento?",
      activeRecallPrompt:
        "Qual é a diferença entre usar uma força de caráter de forma equilibrada versus subuso ou excesso?",
      realWorldTransfer:
        "Aplique uma de suas forças VIA de uma maneira nova em um projeto escolar ou comunitário esta semana.",
    },
    paaModuleGuardrail:
      "Forças VIA são traços educáveis e situacionais, nunca rótulos rígidos de personalidade.",
  },
  {
    moduleId: "m4-5",
    axisNumber: 4,
    moduleIndex: 4,
    moduleShortTitle: "Mentalidade de Crescimento e Grit",
    primaryPillar: "A",
    secondaryPillars: ["E"],
    featuredArticleId: "woop-if-then-architecture",
    articleBridgeReason:
      "Traduz Mentalidade de Crescimento e perseverança em planos concretos SE-ENTÃO (Oettingen & Gollwitzer) para vencer a procrastinação.",
    permaLabBridge: {
      pillar: "A",
      protocolTitle: "Tiny Habit + Plano SE-ENTÃO Escolar",
      duration: "3 min",
      microAction: "Quebre a tarefa adiada em um micro-passo de 2 minutos e defina gatilho de hora/lugar.",
    },
    tedCodes: ["TED-026", "TED-027", "TED-029"],
    evidenceCodes: ["B04", "B05"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que apenas dizer 'esforce-se mais' falha — e o que os estudos Nature (2019) e Credé (2017) revelam sobre Mindset e Grit?",
      activeRecallPrompt:
        "Qual condição do ambiente escolar multiplica o efeito da Mentalidade de Crescimento segundo Yeager et al. (2019)?",
      realWorldTransfer:
        "Construa 1 cartão WOOP no laboratório para a disciplina ou habilidade mais desafiadora deste mês.",
    },
    paaModuleGuardrail:
      "Travas PAA obrigatórias: Yeager et al. (2019 · Nature) mostram dependência do clima escolar; Credé et al. (2017) mostram que perseverança supera paixão fixa e jamais substitui equidade estrutural.",
  },

  // ─── EIXO 5 · DIREITO CONSTITUCIONAL E POLÍTICAS PÚBLICAS ─────────────────
  {
    moduleId: "m5-1",
    axisNumber: 5,
    moduleIndex: 0,
    moduleShortTitle: "Felicidade na Constituição: Marcos Globais",
    primaryPillar: "M",
    secondaryPillars: ["R"],
    featuredArticleId: "happiness-formula-nuance",
    articleBridgeReason:
      "Evidencia por que condições institucionais, justiça e garantias básicas moldam a base de florescimento de toda uma sociedade.",
    permaLabBridge: {
      pillar: "M",
      protocolTitle: "Checagem Jurídica PAA (Norma vs. Soft Law)",
      duration: "4 min",
      microAction: "Classifique 3 marcos (CF/88, ONU 65/309 e PEC 19/2010) segundo seu status jurídico real.",
    },
    tedCodes: ["TED-014", "TED-025"],
    evidenceCodes: ["W03", "M01", "P09"],
    neuroNarrative: {
      curiosityTrigger:
        "Afinal, a 'PEC da Felicidade' (PEC 19/2010) virou lei na Constituição do Brasil ou foi arquivada?",
      activeRecallPrompt:
        "Explique a diferença entre o arquivamento da PEC 19/2010 (2014) e o uso argumentativo da busca da felicidade sob a dignidade humana (CF/88).",
      realWorldTransfer:
        "Verifique sempre a fonte oficial (Senado/STF/ONU) antes de citar marcos legais em apresentações ou projetos.",
    },
    paaModuleGuardrail:
      "TRAVA JURÍDICA OBRIGATÓRIA (D02): PEC 19/2010 foi ARQUIVADA em 2014 e nunca integrou a CF/88; ONU 65/309 é soft law não vinculante.",
  },
  {
    moduleId: "m5-2",
    axisNumber: 5,
    moduleIndex: 1,
    moduleShortTitle: "Capabilities Approach: Nussbaum e Sen",
    primaryPillar: "M",
    secondaryPillars: ["A", "R"],
    featuredArticleId: "harvard-85-years-life-sim",
    articleBridgeReason:
      "Ilustra como acesso a saúde, educação, vínculos e liberdade real de escolha (capacidades) define trajetórias inteiras de florescimento.",
    permaLabBridge: {
      pillar: "M",
      protocolTitle: "Mapa das Capacidades Reais",
      duration: "5 min",
      microAction: "Analise 1 meta coletiva perguntando: 'As pessoas têm liberdade real e recursos para exercê-la?'",
    },
    tedCodes: ["TED-019", "TED-024"],
    evidenceCodes: ["B07", "W03"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que Amartya Sen e Martha Nussbaum alertam sobre 'preferências adaptativas' quando medimos felicidade apenas por autorrelato?",
      activeRecallPrompt:
        "Explique a diferença entre 'funcionamentos' (o que alguém faz/é) e 'capacidades' (liberdade substantiva de escolher).",
      realWorldTransfer:
        "Ao desenhar uma ação social, garanta acesso real às condições materiais e não apenas motivação verbal.",
    },
    paaModuleGuardrail:
      "Evite reduzir desigualdades estruturais a 'atitude mental'; a abordagem das capacidades exige liberdades substantivas reais.",
  },
  {
    moduleId: "m5-3",
    axisNumber: 5,
    moduleIndex: 2,
    moduleShortTitle: "Direitos Humanos e Bem-estar Subjetivo",
    primaryPillar: "R",
    secondaryPillars: ["M"],
    featuredArticleId: "christakis-social-contagion",
    articleBridgeReason:
      "Mostra como dignidade, respeito e proteção de direitos geram efeitos positivos multiplicadores em comunidades inteiras.",
    permaLabBridge: {
      pillar: "R",
      protocolTitle: "Ponte DUDH (Arts. 23–24) na Prática",
      duration: "4 min",
      microAction: "Identifique como descanso, lazer e condições dignas sustentam a saúde emocional na sua comunidade.",
    },
    tedCodes: ["TED-005", "TED-016", "TED-025"],
    evidenceCodes: ["W03", "B06"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que a Declaração Universal dos Direitos Humanos de 1948 já previa descanso e lazer (Art. 24) como direitos fundamentais?",
      activeRecallPrompt:
        "Conecte os Arts. 23 e 24 da DUDH às dimensões de Vitalidade (V) e Segurança Psicológica no bem-estar contemporâneo.",
      realWorldTransfer:
        "Defenda pausas reais e participação voluntária em projetos educativos ou comunitários dos quais participa.",
    },
    paaModuleGuardrail:
      "Distinguir declarações internacionais, tratados ratificados e jurisprudência nacional; nunca inventar precedentes vinculantes.",
  },
  {
    moduleId: "m5-4",
    axisNumber: 5,
    moduleIndex: 3,
    moduleShortTitle: "Políticas Públicas de Bem-estar",
    primaryPillar: "A",
    secondaryPillars: ["M"],
    featuredArticleId: "cognitive-illusions-miswanting",
    articleBridgeReason:
      "Demonstra por que avaliação baseada em evidências evita políticas públicas guiadas por vieses intuitivos ou modismos.",
    permaLabBridge: {
      pillar: "A",
      protocolTitle: "Desenho de Piloto Público Mensurável",
      duration: "5 min",
      microAction: "Defina população, indicador de linha de base e critério de revisão para 1 iniciativa comunitária.",
    },
    tedCodes: ["TED-022", "TED-021", "TED-014"],
    evidenceCodes: ["B07", "PAA-01"],
    neuroNarrative: {
      curiosityTrigger:
        "O que diferencia orçamentos de bem-estar baseados em evidência (ex.: Nova Zelândia/OCDE) de campanhas simbólicas sem impacto?",
      activeRecallPrompt:
        "Cite 2 cuidados metodológicos indispensáveis ao avaliar uma política pública de bem-estar.",
      realWorldTransfer:
        "Formule 1 indicador observável e ético para acompanhar um projeto escolar ou municipal de bem-estar.",
    },
    paaModuleGuardrail:
      "Não importar pesos de rankings globais (WHR) para métricas locais sem validação psicométrica e controle de contexto.",
  },
  {
    moduleId: "m5-5",
    axisNumber: 5,
    moduleIndex: 4,
    moduleShortTitle: "Felicidade, Justiça Social e Equidade",
    primaryPillar: "R",
    secondaryPillars: ["M", "P"],
    featuredArticleId: "happiness-formula-nuance",
    articleBridgeReason:
      "Reforça que circunstâncias de equidade, confiança e proteção social formam o alicerce sem o qual intervenções individuais perdem tração.",
    permaLabBridge: {
      pillar: "R",
      protocolTitle: "Escuta Empática Além da Bolha",
      duration: "5 min",
      microAction: "Ouça com curiosidade genuína o ponto de vista de alguém com trajetória diferente da sua sem interromper.",
    },
    tedCodes: ["TED-024", "TED-031", "TED-019"],
    evidenceCodes: ["W03", "B07"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que sociedades mais desiguais apresentam menor confiança social — inclusive entre grupos de renda mais alta?",
      activeRecallPrompt:
        "Como empatia ativa (Jamil Zaki) e políticas de equidade atuam em sinergia para reduzir a 'lacuna da benevolência'?",
      realWorldTransfer:
        "Identifique 1 barreira de acesso no seu entorno (escola, trabalho ou bairro) e proponha 1 ação inclusiva concreta.",
    },
    paaModuleGuardrail:
      "A ciência da felicidade jamais deve legitimar 'positividade tóxica' diante de injustiças sociais ou violações de direitos.",
  },

  // ─── EIXO 6 · FELICIDADE NO TRABALHO, DRIVER & NR-1 ───────────────────────
  {
    moduleId: "m6-1",
    axisNumber: 6,
    moduleIndex: 0,
    moduleShortTitle: "A Epidemia do Burnout e a Resposta da Ciência",
    primaryPillar: "V",
    secondaryPillars: ["R"],
    featuredArticleId: "somatic-emotion-map",
    articleBridgeReason:
      "Ajuda a reconhecer sinais somáticos precoces de exaustão crônica e estresse ocupacional antes da cronificação.",
    permaLabBridge: {
      pillar: "V",
      protocolTitle: "Pausa de Recuperação & Redesenho de Carga",
      duration: "3 min",
      microAction: "Combine 1 pausa de regulação fisiológica com a identificação de 1 fator estrutural de sobrecarga.",
    },
    tedCodes: ["TED-017", "TED-018"],
    evidenceCodes: ["B03", "P04", "I01"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que a OMS (CID-11) define Burnout como fenômeno ocupacional — e por que apps individuais sozinhos não resolvem sobrecarga?",
      activeRecallPrompt:
        "Quais são as 3 dimensões do Burnout e o que Fleming (2024, N=46.336) demonstrou sobre intervenções individuais isoladas?",
      realWorldTransfer:
        "Mapeie 1 risco psicossocial concreto da rotina (ex.: excesso de reuniões ou metas ambíguas) para discutir em equipe.",
    },
    paaModuleGuardrail:
      "Trava PAA obrigatória (Fleming 2024 + NR-1): jamais oferecer 'bem-estar cosmético' individual no lugar de redesenho organizacional e gestão de riscos psicossociais.",
  },
  {
    moduleId: "m6-2",
    axisNumber: 6,
    moduleIndex: 1,
    moduleShortTitle: "Segurança Psicológica e Times de Alta Performance",
    primaryPillar: "R",
    secondaryPillars: ["E"],
    featuredArticleId: "christakis-social-contagion",
    articleBridgeReason:
      "Evidencia como comportamentos de respeito e vulnerabilidade calibrada da liderança se espalham por toda a rede da equipe.",
    permaLabBridge: {
      pillar: "R",
      protocolTitle: "Ritual de Feedback Seguro (ACR)",
      duration: "4 min",
      microAction: "Pratique Resposta Ativa e Construtiva celebrando 1 acerto ou aprendizado de um colega de equipe.",
    },
    tedCodes: ["TED-043", "TED-005", "TED-039"],
    evidenceCodes: ["B03", "I03"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que equipes psicologicamente seguras reportam MAIS erros inicialmente — e performam melhor no médio prazo?",
      activeRecallPrompt:
        "Como o domínio Relacionamentos (DRIVER) se conecta à Segurança Psicológica de Amy Edmondson?",
      realWorldTransfer:
        "Em sua próxima retrospectiva, separe 5 minutos para revisar 'o que aprendemos com o que não saiu como previsto'.",
    },
    paaModuleGuardrail:
      "Sínteses DRIVER seguem estritamente CC BY-NC-ND 4.0 (síntese autoral PT-BR + citação oficial Oxford/WWM 2025).",
  },
  {
    moduleId: "m6-3",
    axisNumber: 6,
    moduleIndex: 2,
    moduleShortTitle: "Flow no Trabalho e Engajamento Profundo",
    primaryPillar: "E",
    secondaryPillars: ["A"],
    featuredArticleId: "wandering-mind-attention",
    articleBridgeReason:
      "Quantifica o custo real da fragmentação digital e ensina higiene atencional coletiva para sustentar autonomia e Flow.",
    permaLabBridge: {
      pillar: "E",
      protocolTitle: "Acordo de Foco Assíncrono",
      duration: "5 min",
      microAction: "Combine janelas sem mensagens instantâneas para trabalho profundo com seu time ou grupo de estudo.",
    },
    tedCodes: ["TED-002", "TED-042", "TED-027"],
    evidenceCodes: ["B03", "P01/P02"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que autonomia, maestria e propósito (Dan Pink) geram mais engajamento criativo do que microgerenciamento?",
      activeRecallPrompt:
        "Cite 2 ajustes de organização do trabalho que protegem atenção profunda sem exigir horas extras.",
      realWorldTransfer:
        "Desative notificações não urgentes durante 2 blocos diários e meça a diferença na sua energia ao fim do dia.",
    },
    paaModuleGuardrail:
      "Semana de 4 dias e redesenho de tempo (Fan & Schor, 2025) exigem reorganização de processos, não compressão abusiva de carga.",
  },
  {
    moduleId: "m6-4",
    axisNumber: 6,
    moduleIndex: 3,
    moduleShortTitle: "Liderança Positiva e Capital Psicológico",
    primaryPillar: "A",
    secondaryPillars: ["R", "M"],
    featuredArticleId: "woop-if-then-architecture",
    articleBridgeReason:
      "Aplica metas claras com planos SE-ENTÃO para alinhar expectativas, clareza de papel e autonomia sem microgerenciamento.",
    permaLabBridge: {
      pillar: "A",
      protocolTitle: "Conversa de Clareza & Reconhecimento",
      duration: "5 min",
      microAction: "Ofereça 1 reconhecimento específico citando a ação concreta e o impacto gerado para a equipe.",
    },
    tedCodes: ["TED-041", "TED-023", "TED-045"],
    evidenceCodes: ["B03", "I04", "M07"],
    neuroNarrative: {
      curiosityTrigger:
        "Qual hábito simples de liderança explica por que 'doadores inteligentes' (Adam Grant) constroem times mais resilientes?",
      activeRecallPrompt:
        "Como o reconhecimento visível de progresso (Experimento dos Legos de Ariely) sustenta motivação intrínseca?",
      realWorldTransfer:
        "Pratique 1 reconhecimento específico baseado em evidência observada em vez de elogio genérico esta semana.",
    },
    paaModuleGuardrail:
      "Liderança positiva combina cuidado humano com clareza estrutural e limites saudáveis (sem auto-sacrifício crônico).",
  },
  {
    moduleId: "m6-5",
    axisNumber: 6,
    moduleIndex: 4,
    moduleShortTitle: "Cultura Organizacional Positiva e o Futuro do Trabalho",
    primaryPillar: "M",
    secondaryPillars: ["A", "V"],
    featuredArticleId: "harvard-85-years-life-sim",
    articleBridgeReason:
      "Conecta cultura organizacional saudável à longevidade, saúde mental e sustentabilidade humana no futuro do trabalho.",
    permaLabBridge: {
      pillar: "M",
      protocolTitle: "Matriz DRIVER × NR-1 (Diagnóstico Rápido)",
      duration: "6 min",
      microAction: "Escolha 1 dos 6 domínios DRIVER para testar 1 melhoria organizacional mensurável em 30 dias.",
    },
    tedCodes: ["TED-044", "TED-045", "TED-041"],
    evidenceCodes: ["B03", "PAA-01"],
    neuroNarrative: {
      curiosityTrigger:
        "Como traduzir cultura positiva em governança mensurável (NR-1 + DRIVER) sem cair em ações pontuais sem lastro?",
      activeRecallPrompt:
        "Resuma os 6 domínios DRIVER (síntese autoral) e explique a Escada Causal ao apresentar resultados para a diretoria.",
      realWorldTransfer:
        "Estruture 1 experimento de equipe usando as Ações A01–A08 com linha de base e revisão voluntária.",
    },
    paaModuleGuardrail:
      "Conformidade obrigatória CC BY-NC-ND 4.0 (síntese autoral DRIVER) e Escada Causal separando Execução, Mudança, Efeito e Simulação P&L.",
  },

  // ─── EIXO 7 · RELATÓRIO MUNDIAL DA FELICIDADE 2025 (WHR) ──────────────────
  {
    moduleId: "m7-1",
    axisNumber: 7,
    moduleIndex: 0,
    moduleShortTitle: "O Estado Global da Felicidade em 2025",
    primaryPillar: "R",
    secondaryPillars: ["M", "P"],
    featuredArticleId: "harvard-85-years-life-sim",
    articleBridgeReason:
      "Une os dados transversais de 147 países do WHR 2025 à evidência longitudinal de 85 anos de Harvard sobre o que realmente importa.",
    permaLabBridge: {
      pillar: "R",
      protocolTitle: "Escada de Cantril & Apoio Social",
      duration: "3 min",
      microAction: "Avalie sua semana na escala de 0 a 10 e liste 2 pessoas com quem você sabe que pode contar.",
    },
    tedCodes: ["TED-003", "TED-014"],
    evidenceCodes: ["W03", "B06"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que a 'lacuna da benevolência' mostra que as pessoas são muito mais honestas e solidárias do que imaginamos?",
      activeRecallPrompt:
        "Quais achados centrais do WHR 2025 (Caring & Sharing) explicam a força da confiança social nos países líderes?",
      realWorldTransfer:
        "Teste a hipótese da benevolência hoje iniciando um gesto cordial inesperado com um desconhecido ou vizinho.",
    },
    paaModuleGuardrail:
      "Modelos agregados entre 147 países (WHR 2025) não definem pesos causais para indivíduos ou índices internos de empresas.",
  },
  {
    moduleId: "m7-2",
    axisNumber: 7,
    moduleIndex: 1,
    moduleShortTitle: "Cuidado: O Pilar Invisível da Felicidade",
    primaryPillar: "R",
    secondaryPillars: ["M"],
    featuredArticleId: "christakis-social-contagion",
    articleBridgeReason:
      "Demonstra matematicamente como atos de cuidado e empatia reverberam para além de quem recebe, alcançando amigos de amigos.",
    permaLabBridge: {
      pillar: "R",
      protocolTitle: "Micro-Ato de Cuidado Visível",
      duration: "4 min",
      microAction: "Envie uma mensagem específica de cuidado ou ofereça ajuda concreta a alguém que enfrenta uma semana difícil.",
    },
    tedCodes: ["TED-024", "TED-025", "TED-005"],
    evidenceCodes: ["W03", "B07"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que cuidar de alguém com escolha autônoma beneficia tanto quem recebe quanto o bem-estar emocional de quem cuida?",
      activeRecallPrompt:
        "Quais são as 3 condições comprovadas por Aknin et al. (2020) para que atos pró-sociais elevem genuinamente o bem-estar?",
      realWorldTransfer:
        "Combine cuidado com limites saudáveis: pratique 1 gesto genuíno de apoio hoje sem esgotar sua própria vitalidade.",
    },
    paaModuleGuardrail:
      "Cuidado sustentável exige reciprocidade e suporte comunitário — nunca romantizar sobrecarga invisível de cuidadores.",
  },
  {
    moduleId: "m7-3",
    axisNumber: 7,
    moduleIndex: 2,
    moduleShortTitle: "Partilha: Generosidade e Capital Social",
    primaryPillar: "M",
    secondaryPillars: ["R", "P"],
    featuredArticleId: "hedonic-treadmill-savoring",
    articleBridgeReason:
      "Compara o retorno emocional rápido do gasto egoísta (Esteira Hedônica) com a durabilidade do gasto pró-social e da partilha.",
    permaLabBridge: {
      pillar: "P",
      protocolTitle: "Experiência de Partilha Consciente",
      duration: "5 min",
      microAction: "Compartilhe 1 refeição, conhecimento ou recurso com outra pessoa prestando atenção plena à conexão.",
    },
    tedCodes: ["TED-021", "TED-022", "TED-023"],
    evidenceCodes: ["W03", "B07"],
    neuroNarrative: {
      curiosityTrigger:
        "Por que compartilhar refeições aparece no WHR 2025 como um dos preditores mais fortes de avaliação de vida ao redor do mundo?",
      activeRecallPrompt:
        "Explique por que o 'como' ajudamos (conexão e impacto visível) importa tanto quanto o ato de doar (Elizabeth Dunn).",
      realWorldTransfer:
        "Planeje 1 refeição compartilhada sem celulares na mesa esta semana e observe a qualidade da conversa.",
    },
    paaModuleGuardrail:
      "Aknin et al. (2020 · N1) confirmam o efeito pró-social sob escolha voluntária; doação obrigatória reduz o benefício emocional.",
  },
  {
    moduleId: "m7-4",
    axisNumber: 7,
    moduleIndex: 3,
    moduleShortTitle: "Conexão: Laços Sociais como Vacina contra a Infelicidade",
    primaryPillar: "R",
    secondaryPillars: ["V"],
    featuredArticleId: "harvard-85-years-life-sim",
    articleBridgeReason:
      "Traz a simulação interativa do Estudo de Harvard (85 anos) lado a lado com a meta-análise de 3,4 milhões de pessoas sobre solidão.",
    permaLabBridge: {
      pillar: "R",
      protocolTitle: "Reconexão de 3 Minutos (Estudo de Harvard)",
      duration: "3 min",
      microAction: "Ligue ou envie um áudio genuíno para 1 pessoa querida com quem você perdeu contato nos últimos meses.",
    },
    tedCodes: ["TED-003", "TED-005", "TED-039"],
    evidenceCodes: ["B06", "W03"],
    neuroNarrative: {
      curiosityTrigger:
        "Como a qualidade das suas relações hoje prevê saúde cerebral e física décadas adiante com mais força do que o colesterol aos 50?",
      activeRecallPrompt:
        "Compare os achados de Holt-Lunstad et al. (2015 · N1) e Waldinger & Schulz (2023 · N2) sobre solidão e longevidade.",
      realWorldTransfer:
        "Agende um encontro presencial recorrente (caminhada, café ou grupo de estudo) para nutrir seus laços de confiança.",
    },
    paaModuleGuardrail:
      "Qualidade e segurança relacional importam mais que quantidade de contatos; dados longitudinais indicam risco populacional, não destino fixo.",
  },
  {
    moduleId: "m7-5",
    axisNumber: 7,
    moduleIndex: 4,
    moduleShortTitle: "O Futuro da Felicidade: Políticas, IA e Bem-estar Global",
    primaryPillar: "M",
    secondaryPillars: ["A", "E", "V"],
    featuredArticleId: "woop-if-then-architecture",
    articleBridgeReason:
      "Sintetiza toda a jornada dos 7 Eixos em um plano pessoal e coletivo de futuro usando metas WOOP + ética em IA para florescimento.",
    permaLabBridge: {
      pillar: "M",
      protocolTitle: "Pacto de Florescimento & IA Ética",
      duration: "6 min",
      microAction: "Defina 1 princípio pessoal de uso intencional da tecnologia para ampliar (e não substituir) vínculos reais.",
    },
    tedCodes: ["TED-028", "TED-041", "TED-034"],
    evidenceCodes: ["W03", "B01", "B02"],
    neuroNarrative: {
      curiosityTrigger:
        "Como garantir que a inteligência artificial e as políticas do século XXI sirvam ao florescimento humano em vez de fragmentar nossa atenção?",
      activeRecallPrompt:
        "Integre 1 lição de cada pilar (PERMA+V, Sustentabilidade e WHR 2025) no seu projeto de impacto pós-formação.",
      realWorldTransfer:
        "Escolha 1 desafio de 30 dias (Matt Cutts) conectado ao seu pilar PERMA+V prioritário e registre seu primeiro passo hoje.",
    },
    paaModuleGuardrail:
      "IA educacional apoia aprendizagem ativa e rigor científico, mas jamais substitui vínculos humanos, decisão ética ou cuidado clínico.",
  },
];

const MATRIX_BY_MODULE_ID = new Map(
  MODULE_INTERSECTION_MATRIX.map((entry) => [entry.moduleId, entry]),
);

const ARTICLE_BY_ID = new Map(INTERACTIVE_ARTICLES.map((a) => [a.id, a]));
const HUB_BY_PILLAR = new Map(PERMA_HUBS.map((h) => [h.pillar, h]));
const TED_MEDIA_BY_CODE = new Map(TED_PERMA_CATALOG.map((t) => [t.code, t]));
const CURATED_TED_BY_CODE = new Map(CURATED_TED_CATALOG.map((t) => [t.id, t]));
const EVIDENCE_BY_CODE = new Map(CANONICAL_EVIDENCE_RECORDS.map((e) => [e.code, e]));

export function getModuleIntersection(moduleId: string): ModuleIntersectionEntry | undefined {
  return MATRIX_BY_MODULE_ID.get(moduleId.trim().toLowerCase());
}

export function getModulesForAxis(axisNumber: number): readonly ModuleIntersectionEntry[] {
  return MODULE_INTERSECTION_MATRIX.filter((m) => m.axisNumber === axisNumber);
}

export function getModuleEnrichedBundle(moduleId: string): ModuleEnrichedBundle | undefined {
  const entry = getModuleIntersection(moduleId);
  if (!entry) return undefined;

  const article = ARTICLE_BY_ID.get(entry.featuredArticleId);
  const permaHub = HUB_BY_PILLAR.get(entry.primaryPillar);

  const tedTalks = entry.tedCodes
    .map((code) => {
      const talk = TED_MEDIA_BY_CODE.get(code);
      if (!talk) return null;
      const curated = CURATED_TED_BY_CODE.get(code);
      return {
        ...talk,
        titlePtBr: curated?.titlePtBr ?? talk.titlePt,
        embedUrlPtBr: curated?.embedUrlPtBr ?? talk.embedUrl,
        centralThesisPtBr: curated?.centralThesisPtBr ?? talk.thesis,
        paaCautionNote: curated?.paaCautionNote,
        reflectionPromptPtBr: curated?.reflectionPromptPtBr,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const evidences = entry.evidenceCodes
    .map((code) => EVIDENCE_BY_CODE.get(code))
    .filter((item): item is CanonicalEvidenceRecord => Boolean(item));

  const legalAnchors =
    entry.axisNumber === 5
      ? LEGAL_RIGHTS_ANCHORS.filter((l) => l.axisNumbers.includes(5))
      : [];

  return {
    entry,
    article,
    permaHub,
    tedTalks,
    evidences,
    legalAnchors,
  };
}

export function buildModuleAlegriaDeepPrompt(
  moduleId: string,
  moduleTitle?: string,
): string {
  const bundle = getModuleEnrichedBundle(moduleId);
  if (!bundle) {
    return `Estou estudando o módulo "${moduleTitle ?? moduleId}" na Formação em Ciência da Felicidade. Pode me explicar os principais achados científicos (com nível N1–N4 e limites metodológicos) e sugerir 1 aplicação prática hoje?`;
  }
  const { entry, article, tedTalks, evidences } = bundle;
  const evList = evidences.map((e) => `${e.code} (${e.authors.split(",")[0]}, ${e.year})`).join("; ");
  const tedList = tedTalks.map((t) => `${t.code} (${t.speaker})`).join(", ");
  return `Estou no módulo ${entry.moduleId.toUpperCase()} ("${moduleTitle ?? entry.moduleShortTitle}" · Eixo 0${entry.axisNumber}) da Formação em Ciência da Felicidade. Conecte com rigor PAA v3.0: o experimento interativo "${article?.title ?? entry.featuredArticleId}", as evidências [${evList}], as palestras [${tedList}] e a micro-prática PERMA+V "${entry.permaLabBridge.protocolTitle}" — respeitando a trava: ${entry.paaModuleGuardrail}`;
}
