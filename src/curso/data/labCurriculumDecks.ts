/**
 * Bancos Curriculares Auditados (PAA v2.0) para os Instrumentos Cognitivos do Laboratório:
 * 1. Jogo da Memória Científica — 8 baralhos (Eixos 1 a 7 + Mix Global)
 * 2. Mapa Mental Interativo — 8 mapas navegáveis (PERMA+V + Eixos 1 a 7) com Inspetor & Interrogação Elaborativa
 * 3. Lab de Hipóteses — 21 hipóteses falseáveis distribuídas pelos 7 Eixos
 */

export interface MemoryConceptPair {
  readonly id: string;
  readonly concept: string;
  readonly definition: string;
  readonly consolidationInsight: string;
  readonly reference: string;
}

export interface MemoryDeck {
  readonly id: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly axisNumber: number | null;
  readonly pairs: readonly MemoryConceptPair[];
}

export interface MindMapChildNode {
  readonly id: string;
  readonly label: string;
  readonly definition: string;
  readonly reference: string;
  readonly microAction: string;
  readonly elaborationQuestion: string;
}

export interface MindMapBranch {
  readonly id: string;
  readonly label: string;
  readonly color: string;
  readonly children: readonly MindMapChildNode[];
}

export interface MindMapCurriculum {
  readonly id: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly centerTitle: string;
  readonly centerSubtitle: string;
  readonly branches: readonly MindMapBranch[];
}

export interface HypothesisSuggestion {
  readonly id: string;
  readonly axisNumber: number;
  readonly axisLabel: string;
  readonly statement: string;
  readonly suggestedMetric: string;
  readonly recommendedDays: 7 | 14;
  readonly evidenceAnchor: string;
}

export const MEMORY_DECKS: readonly MemoryDeck[] = [
  {
    id: "global",
    label: "Mix Global · Ciência da Felicidade",
    shortLabel: "Mix Global",
    axisNumber: null,
    pairs: [
      {
        id: "g1",
        concept: "Broaden-and-Build",
        definition: "Emoções positivas ampliam atenção e constroem recursos duradouros",
        consolidationInsight:
          "Fredrickson (2001): o valor das emoções positivas está em expandir o repertório cognitivo e social — sem exigir razão rígida 3:1 (Brown, Sokal & Friedman, 2013).",
        reference: "Fredrickson (2001) · American Psychologist",
      },
      {
        id: "g2",
        concept: "Estado de Flow",
        definition: "Absorção plena quando desafio e habilidade estão calibrados",
        consolidationInsight:
          "Csikszentmihalyi (1990): tédio surge quando a habilidade supera o desafio; ansiedade surge no oposto. Calibrar a tarefa ativa o Flow.",
        reference: "Csikszentmihalyi (1990)",
      },
      {
        id: "g3",
        concept: "Savoring",
        definition: "Saborear e prolongar intencionalmente uma experiência positiva",
        consolidationInsight:
          "Bryant & Veroff (2007): focar 60–90 segundos em detalhes sensoriais neutraliza a adaptação hedônica.",
        reference: "Bryant & Veroff (2007)",
      },
      {
        id: "g4",
        concept: "Testing Effect",
        definition: "Recuperar ativamente da memória fixa mais do que reler",
        consolidationInsight:
          "Roediger & Karpicke (2006): o esforço de lembrar fortalece as rotas neurais de recuperação em longo prazo.",
        reference: "Roediger & Karpicke (2006)",
      },
      {
        id: "g5",
        concept: "Suspiro Fisiológico",
        definition: "Dupla inspiração nasal seguida de expiração longa e lenta",
        consolidationInsight:
          "Balban, Huberman & Spiegel (2023 · Cell Reports Medicine N1): 5 min/dia reduziram ansiedade mais rapidamente que mindfulness passivo.",
        reference: "Balban et al. (2023) · N1",
      },
      {
        id: "g6",
        concept: "WOOP / Se-Então",
        definition: "Contraste mental combinado a planos de implementação de ação",
        consolidationInsight:
          "Oettingen (2014) e Gollwitzer (1999): antecipar obstáculos concretos dobra a chance de sustentar um hábito.",
        reference: "Oettingen (2014); Gollwitzer (1999)",
      },
    ],
  },
  {
    id: "eixo-1",
    label: "Eixo 1 · Fundamentos & Neurociência",
    shortLabel: "Eixo 1",
    axisNumber: 1,
    pairs: [
      {
        id: "e1-1",
        concept: "Hedonia",
        definition: "Bem-estar centrado em prazer, conforto e afeto positivo imediato",
        consolidationInsight:
          "Importante para restauração, mas isolada sofre rápida adaptação hedônica se não combinada à eudaimonia.",
        reference: "Ryan & Deci (2001)",
      },
      {
        id: "e1-2",
        concept: "Eudaimonia",
        definition: "Bem-estar centrado em sentido, virtude e realização de potencial",
        consolidationInsight:
          "Ryff (1989) e Seligman (2011): o florescimento integra emoção positiva, engajamento, vínculos, sentido e realização.",
        reference: "Ryff (1989); Seligman (2011)",
      },
      {
        id: "e1-3",
        concept: "Trava Kral/Davidson",
        definition: "Mindfulness gera ganhos funcionais, sem promessa estrutural em 8 semanas",
        consolidationInsight:
          "Kral, Davidson et al. (2022 · Science Advances): revisão rigorosa desfaz neuromitos de 'mudança anatômica garantida em 8 semanas'.",
        reference: "Kral, Davidson et al. (2022) · PAA",
      },
      {
        id: "e1-4",
        concept: "Heurística 50/40/10",
        definition: "Modelo populacional aproximado, não cálculo individual fixo",
        consolidationInsight:
          "Brown & Rohrer (2020): herdabilidade e circunstâncias interagem dinamicamente; use 50/40/10 como metáfora didática, não fórmula rígida.",
        reference: "Brown & Rohrer (2020) · PAA",
      },
      {
        id: "e1-5",
        concept: "Adaptação Hedônica",
        definition: "Tendência de retornar à linha de base emocional após ganhos materiais",
        consolidationInsight:
          "Brickman & Campbell (1971): variedade intencional, gratidão e experiências compartilhadas desaceleram a adaptação.",
        reference: "Brickman & Campbell (1971)",
      },
      {
        id: "e1-6",
        concept: "Estudo de Harvard",
        definition: "Qualidade dos vínculos prevê saúde e longevidade ao longo de 85+ anos",
        consolidationInsight:
          "Waldinger & Schulz (Harvard Study of Adult Development): relações seguras protegem o corpo e o cérebro no envelhecimento.",
        reference: "Harvard Adult Development Study",
      },
    ],
  },
  {
    id: "eixo-2",
    label: "Eixo 2 · Natureza, Ecologia & Clima",
    shortLabel: "Eixo 2",
    axisNumber: 2,
    pairs: [
      {
        id: "e2-1",
        concept: "Regra 120 min/semana",
        definition: "Associação populacional entre tempo em natureza e bem-estar",
        consolidationInsight:
          "White et al. (2019 · Scientific Reports): 120 min acumulados/semana associam-se a melhor saúde percebida (dado observacional N2/N3).",
        reference: "White et al. (2019)",
      },
      {
        id: "e2-2",
        concept: "Biofilia",
        definition: "Afinidade humana evolutiva com sistemas vivos e ambientes naturais",
        consolidationInsight:
          "Wilson (1984): ambientes com luz natural, vegetação e água favorecem restauração atencional.",
        reference: "Wilson (1984)",
      },
      {
        id: "e2-3",
        concept: "Restauração Atencional",
        definition: "Recuperação da fadiga mental via fascinação suave da natureza",
        consolidationInsight:
          "Kaplan & Kaplan (1989): pausas em áreas verdes aliviam a sobrecarga da atenção dirigida exigida por telas.",
        reference: "Kaplan & Kaplan (1989)",
      },
      {
        id: "e2-4",
        concept: "Ecoansiedade Ativa",
        definition: "Transformar preocupação climática em agência comunitária",
        consolidationInsight:
          "Ação coletiva local reduz impotência e conecta cuidado ambiental ao pilar Significado (M) e Relacionamentos (R).",
        reference: "ODS 13 & 15 · ONU",
      },
      {
        id: "e2-5",
        concept: "Awe (Encantamento)",
        definition: "Admiração diante da vastidão que reduz o foco egocêntrico",
        consolidationInsight:
          "Keltner (2023): microdoses de admiração na natureza ou arte ampliam comportamento prosocial.",
        reference: "Keltner (2023)",
      },
      {
        id: "e2-6",
        concept: "ODS 3 & 15",
        definition: "Integração entre saúde humana e proteção dos ecossistemas",
        consolidationInsight:
          "Saúde planetária e florescimento humano são interdependentes no desenho de cidades e escolas sustentáveis.",
        reference: "Agenda 2030 · ONU",
      },
    ],
  },
  {
    id: "eixo-3",
    label: "Eixo 3 · Economia do Bem-Estar & P&L",
    shortLabel: "Eixo 3",
    axisNumber: 3,
    pairs: [
      {
        id: "e3-1",
        concept: "PNAS 2023 (Renda)",
        definition: "Bem-estar continua subindo além de US$ 75 mil para a maioria",
        consolidationInsight:
          "Killingsworth, Kahneman & Mellers (2023 · PNAS): consenso adversarial que atualizou o antigo platô de 2010.",
        reference: "Killingsworth, Kahneman & Mellers (2023)",
      },
      {
        id: "e3-2",
        concept: "Escada Causal",
        definition: "Separar Execução, Mudança Observada, Efeito Atribuído e P&L",
        consolidationInsight:
          "Regra PAA v2.0: nunca confundir participação em workshop com impacto financeiro causal sem grupo de comparação.",
        reference: "Governança PAA v2.0",
      },
      {
        id: "e3-3",
        concept: "Gasto Prosocial",
        definition: "Investir em experiências e em outras pessoas gera retorno afetivo maior",
        consolidationInsight:
          "Dunn, Aknin & Norton (2008 · Science): gastar com outros ou em vivências compartilhadas supera compras materiais isoladas.",
        reference: "Dunn et al. (2008) · Science",
      },
      {
        id: "e3-4",
        concept: "Abundância de Tempo",
        definition: "Valorizar tempo de qualidade acima de renda marginal eleva bem-estar",
        consolidationInsight:
          "Whillans et al. (2017 · PNAS): economizar tempo em tarefas desgastantes associa-se a maior satisfação de vida.",
        reference: "Whillans et al. (2017) · PNAS",
      },
      {
        id: "e3-5",
        concept: "FIB (Butão)",
        definition: "Felicidade Interna Bruta mede 9 domínios além do PIB",
        consolidationInsight:
          "Complementa indicadores econômicos tradicionais com uso do tempo, ecologia, cultura, saúde e governança.",
        reference: "Centre for Bhutan Studies",
      },
      {
        id: "e3-6",
        concept: "Custo Oculto OMS",
        definition: "Depressão e ansiedade custam ~US$ 1 tri/ano em produtividade global",
        consolidationInsight:
          "OMS/OIT: prevenção psicossocial estruturada é imperativo ético e de sustentabilidade econômica.",
        reference: "OMS / OIT (2022)",
      },
    ],
  },
  {
    id: "eixo-4",
    label: "Eixo 4 · Educação Positiva & SEL",
    shortLabel: "Eixo 4",
    axisNumber: 4,
    pairs: [
      {
        id: "e4-1",
        concept: "Meta-análise SEL",
        definition: "Programas socioemocionais elevam clima escolar e desempenho",
        consolidationInsight:
          "Cipriano et al. (2023 · Child Development N1): síntese de 424 estudos confirma ganhos consistentes em aprendizagem e vínculo.",
        reference: "Cipriano et al. (2023) · N1",
      },
      {
        id: "e4-2",
        concept: "LGPD Art. 14",
        definition: "Proteção reforçada para dados pessoais de crianças e adolescentes",
        consolidationInsight:
          "Toda coleta escolar exige consentimento parental claro, finalidade pedagógica explícita e minimização de dados.",
        reference: "Lei 13.709/2018 · Art. 14",
      },
      {
        id: "e4-3",
        concept: "Efeito Protégé",
        definition: "Ensinar um conceito a colegas aprofunda o próprio domínio",
        consolidationInsight:
          "Nestojko et al. (2014): esperar ensinar organiza melhor o conhecimento do que estudar apenas para uma prova.",
        reference: "Nestojko et al. (2014)",
      },
      {
        id: "e4-4",
        concept: "Forças de Caráter",
        definition: "24 forças universais cultiváveis no cotidiano escolar",
        consolidationInsight:
          "Peterson & Seligman (2004): reconhecer forças em ação eleva engajamento sem rotular estudantes de forma fixa.",
        reference: "Peterson & Seligman (2004)",
      },
      {
        id: "e4-5",
        concept: "Segurança Psicológica",
        definition: "Ambiente onde errar e perguntar não gera humilhação",
        consolidationInsight:
          "Edmondson (1999): base para participação ativa tanto em salas de aula quanto em equipes de trabalho.",
        reference: "Edmondson (1999)",
      },
      {
        id: "e4-6",
        concept: "Codificação Dual",
        definition: "Combinar explicação verbal e organização visual fixa melhor",
        consolidationInsight:
          "Paivio (1990): diagramas, mapas mentais e exemplos concretos criam duas vias independentes de recuperação.",
        reference: "Paivio (1990)",
      },
    ],
  },
  {
    id: "eixo-5",
    label: "Eixo 5 · Direito, Ética & Políticas",
    shortLabel: "Eixo 5",
    axisNumber: 5,
    pairs: [
      {
        id: "e5-1",
        concept: "PEC 19/2010",
        definition: "Proposta brasileira arquivada em 2014 — nunca virou emenda",
        consolidationInsight:
          "Trava jurídica PAA v2.0: jamais afirmar que a 'PEC da Felicidade' foi aprovada na Constituição de 1988.",
        reference: "Senado Federal · D02 PAA",
      },
      {
        id: "e5-2",
        concept: "Res. ONU 65/309",
        definition: "Soft law de 2011 que reconhece felicidade como objetivo humano",
        consolidationInsight:
          "Aprovada por consenso na Assembleia Geral da ONU, orienta indicadores públicos sem criar obrigação judicial vinculante.",
        reference: "ONU (2011) · D01 PAA",
      },
      {
        id: "e5-3",
        concept: "CF/88 Art. 1º e 6º",
        definition: "Dignidade humana e direitos sociais como base do bem-estar",
        consolidationInsight:
          "Educação, saúde, trabalho, moradia e lazer constituem o alicerce jurídico real do florescimento no Brasil.",
        reference: "Constituição Federal (1988)",
      },
      {
        id: "e5-4",
        concept: "Escopo Não Clínico",
        definition: "Educação em bem-estar não substitui diagnóstico médico/psicológico",
        consolidationInsight:
          "Princípio ético central: em sinais de sofrimento agudo ou risco, acionar rede de cuidado profissional (CVV 188 / SUS).",
        reference: "Protocolo Ético PAA v2.0",
      },
      {
        id: "e5-5",
        concept: "Equidade Estrutural",
        definition: "Felicidade pública depende de justiça social, não só esforço individual",
        consolidationInsight:
          "Evita culpabilizar o indivíduo por condições precárias de renda, segurança ou acesso a direitos básicos.",
        reference: "WHR / OCDE Better Life",
      },
      {
        id: "e5-6",
        concept: "OCDE Better Life",
        definition: "Painel multidimensional comparando 11 dimensões de qualidade de vida",
        consolidationInsight:
          "Permite políticas públicas orientadas por evidências em habitação, educação, meio ambiente, trabalho e comunidade.",
        reference: "OCDE (2011–2025)",
      },
    ],
  },
  {
    id: "eixo-6",
    label: "Eixo 6 · Trabalho, DRIVER & NR-1",
    shortLabel: "Eixo 6",
    axisNumber: 6,
    pairs: [
      {
        id: "e6-1",
        concept: "Framework DRIVER",
        definition: "6 domínios organizacionais de bem-estar no trabalho (síntese autoral)",
        consolidationInsight:
          "Oxford / WWM (2025 · CC BY-NC-ND 4.0): integra propósito, relacionamentos, autonomia, saúde, liderança e reconhecimento.",
        reference: "Oxford / WWM (2025)",
      },
      {
        id: "e6-2",
        concept: "NR-1 Psicossocial",
        definition: "Inclusão de riscos psicossociais no Gerenciamento de Riscos (PGR)",
        consolidationInsight:
          "Exige identificar fatores organizacionais (sobrecarga, assédio, falta de clareza) com planos de ação rastreáveis.",
        reference: "MTE · Portaria NR-1",
      },
      {
        id: "e6-3",
        concept: "Trava Fleming (2024)",
        definition: "Apps individuais isolados têm efeito nulo sem redesenho do trabalho",
        consolidationInsight:
          "Fleming (2024 · Industrial Relations Journal): mudar metas, carga e autonomia supera ações cosméticas de bem-estar.",
        reference: "Fleming (2024) · PAA",
      },
      {
        id: "e6-4",
        concept: "Fan & Schor (2025)",
        definition: "Redesenho de jornada e foco eleva bem-estar sem perder entrega",
        consolidationInsight:
          "Estudos de reorganização de processos mostram que eliminar reuniões improdutivas protege energia e desempenho.",
        reference: "Fan & Schor (2025)",
      },
      {
        id: "e6-5",
        concept: "Demanda × Controle",
        definition: "Alta demanda com baixa autonomia eleva risco de exaustão",
        consolidationInsight:
          "Modelo Karasek: ampliar margem de decisão e suporte social da liderança protege contra burnout.",
        reference: "Karasek (1979)",
      },
      {
        id: "e6-6",
        concept: "Reconhecimento Claro",
        definition: "Feedback específico sobre contribuição fortalece pertencimento",
        consolidationInsight:
          "Diferente de elogio vago, o reconhecimento comportamental sinaliza justiça organizacional e propósito.",
        reference: "DRIVER · Domínio R2",
      },
    ],
  },
  {
    id: "eixo-7",
    label: "Eixo 7 · Florescimento & Comunidade",
    shortLabel: "Eixo 7",
    axisNumber: 7,
    pairs: [
      {
        id: "e7-1",
        concept: "WHR 2025 (Caring)",
        definition: "Confiança social e gestos de cuidado predizem felicidade coletiva",
        consolidationInsight:
          "World Happiness Report 2025: acreditar que vizinhos devolveriam uma carteira perdida prediz fortemente o bem-estar nacional.",
        reference: "WHR (2025) · N2",
      },
      {
        id: "e7-2",
        concept: "Capital Social",
        definition: "Redes de confiança, reciprocidade e cooperação em um território",
        consolidationInsight:
          "Comunidades com alto capital social absorvem melhor crises econômicas, climáticas e emocionais.",
        reference: "Putnam (2000); WHR (2025)",
      },
      {
        id: "e7-3",
        concept: "Refeições Compartilhadas",
        definition: "Comer acompanhado associa-se a maior satisfação de vida global",
        consolidationInsight:
          "Achado de destaque do WHR 2025: o ritual de compartilhar refeições é um forte marcador prático de conexão social.",
        reference: "WHR (2025)",
      },
      {
        id: "e7-4",
        concept: "Flourishing Index",
        definition: "Medida de 5 domínios de florescimento humano integral",
        consolidationInsight:
          "VanderWeele (2017 · PNAS): une felicidade, saúde física/mental, propósito, virtude e vínculos próximos.",
        reference: "VanderWeele (2017) · PNAS",
      },
      {
        id: "e7-5",
        concept: "Contágio Emocional",
        definition: "Estados de bem-estar propagam-se em redes sociais até 3 graus",
        consolidationInsight:
          "Fowler & Christakis (2008 · BMJ): cuidar do próprio florescimento gera externalidades positivas na comunidade.",
        reference: "Fowler & Christakis (2008)",
      },
      {
        id: "e7-6",
        concept: "Legado & Propósito",
        definition: "Contribuir para algo maior sustenta vitalidade nas transições da vida",
        consolidationInsight:
          "Frankl e Steger: propósito não é apenas encontrado, mas construído por meio de serviço concreto ao outro.",
        reference: "Steger (2009); Frankl",
      },
    ],
  },
];

export const MINDMAP_CURRICULA: readonly MindMapCurriculum[] = [
  {
    id: "perma-v",
    label: "PERMA+V Integral",
    shortLabel: "PERMA+V",
    centerTitle: "PERMA+V",
    centerSubtitle: "Florescimento",
    branches: [
      {
        id: "p",
        label: "Emoções Positivas",
        color: "#D97706",
        children: [
          {
            id: "p-gratidao",
            label: "Gratidão",
            definition: "Reconhecimento específico de benefícios recebidos e de suas causas.",
            reference: "Seligman et al. (2005); Emmons (2003)",
            microAction: "Registre hoje 1 fato bom e explique em 1 frase por que ele aconteceu.",
            elaborationQuestion: "Qual detalhe do seu dia hoje mereceria um obrigado específico?",
          },
          {
            id: "p-savoring",
            label: "Savoring",
            definition: "Capacidade de notar, saborear e prolongar experiências positivas presentes.",
            reference: "Bryant & Veroff (2007)",
            microAction: "Desacelere por 90 segundos em um café, música ou paisagem sem olhar telas.",
            elaborationQuestion: "Qual momento rotineiro você costuma atravessar no piloto automático?",
          },
          {
            id: "p-serenidade",
            label: "Serenidade",
            definition: "Estado de afeto positivo de baixa ativação associado à recuperação autônoma.",
            reference: "Fredrickson (2001); Russell (1980)",
            microAction: "Pratique 3 ciclos de Suspiro Fisiológico antes da próxima transição de tarefa.",
            elaborationQuestion: "O que muda na sua qualidade de decisão quando você parte da serenidade?",
          },
        ],
      },
      {
        id: "e",
        label: "Engajamento",
        color: "#EA580C",
        children: [
          {
            id: "e-flow",
            label: "Estado de Flow",
            definition: "Imersão profunda quando o desafio está calibrado à sua habilidade.",
            reference: "Csikszentmihalyi (1990)",
            microAction: "Proteja um bloco de 25 minutos sem notificações para uma tarefa desafiadora.",
            elaborationQuestion: "Qual distração mais interrompe seus blocos de concentração profunda?",
          },
          {
            id: "e-forcas",
            label: "Forças VIA",
            definition: "Uso intencional das suas principais forças de caráter em atividades diárias.",
            reference: "Peterson & Seligman (2004)",
            microAction: "Escolha 1 força (curiosidade, justiça, criatividade) e aplique-a numa tarefa hoje.",
            elaborationQuestion: "Em qual atividade você perde a noção do tempo usando uma força sua?",
          },
          {
            id: "e-atencao",
            label: "Atenção Plena",
            definition: "Treino funcional de foco no presente sem julgamento excessivo.",
            reference: "Kral, Davidson et al. (2022 · PAA)",
            microAction: "Faça uma pausa de 2 minutos observando apenas o ritmo natural da respiração.",
            elaborationQuestion: "Quando sua mente mais divaga — e qual âncora a traz de volta?",
          },
        ],
      },
      {
        id: "r",
        label: "Relacionamentos",
        color: "#DB2777",
        children: [
          {
            id: "r-escuta",
            label: "Escuta Ativa",
            definition: "Responder de forma ativa e construtiva às boas notícias do outro (ACR).",
            reference: "Gable et al. (2004)",
            microAction: "Na próxima boa notícia que ouvir, faça 2 perguntas curiosas antes de mudar de assunto.",
            elaborationQuestion: "Quem na sua rede gostaria de ser ouvido com atenção plena hoje?",
          },
          {
            id: "r-bondade",
            label: "Prosocialidade",
            definition: "Atos voluntários de cuidado que fortalecem confiança e vínculo.",
            reference: "WHR (2025); Curry et al. (2018)",
            microAction: "Envie uma mensagem curta reconhecendo um gesto concreto de alguém.",
            elaborationQuestion: "Que pequeno gesto de cuidado teria alto impacto na sua semana?",
          },
          {
            id: "r-pertencimento",
            label: "Pertencimento",
            definition: "Sensação segura de ser valorizado em uma família, escola ou equipe.",
            reference: "Waldinger & Schulz (Harvard Study)",
            microAction: "Compartilhe uma refeição ou café sem celular com alguém importante.",
            elaborationQuestion: "Qual espaço comunitário hoje nutre mais o seu pertencimento?",
          },
        ],
      },
      {
        id: "m",
        label: "Significado",
        color: "#7C3AED",
        children: [
          {
            id: "m-proposito",
            label: "Propósito",
            definition: "Direção de vida conectada a uma contribuição que transcende o ego.",
            reference: "Steger (2009); VanderWeele (2017)",
            microAction: "Escreva em 1 frase quem se beneficia diretamente do trabalho ou estudo que você faz.",
            elaborationQuestion: "Que problema real do mundo faz seu esforço valer a pena?",
          },
          {
            id: "m-valores",
            label: "Valores Vivos",
            definition: "Coerência entre o que você declara importante e como usa seu tempo.",
            reference: "Schwartz; ACT / Psicologia Positiva",
            microAction: "Compare sua agenda desta semana com seus 3 valores principais.",
            elaborationQuestion: "Onde existe hoje o maior desalinhamento entre seus valores e sua rotina?",
          },
          {
            id: "m-legado",
            label: "Serviço",
            definition: "Transformar habilidades pessoais em impacto mensurável na comunidade.",
            reference: "Thoits & Hewitt (2001)",
            microAction: "Compartilhe um aprendizado útil desta formação com 1 colega ou familiar.",
            elaborationQuestion: "Como seu conhecimento atual pode aliviar uma dor concreta de alguém?",
          },
        ],
      },
      {
        id: "a",
        label: "Realização",
        color: "#0284C7",
        children: [
          {
            id: "a-woop",
            label: "Método WOOP",
            definition: "Desejo, Resultado, Obstáculo interno e Plano Se-Então.",
            reference: "Oettingen (2014)",
            microAction: "Escreva um plano 'Se [obstáculo] acontecer, então vou [micro-ação]'.",
            elaborationQuestion: "Qual obstáculo interno mais sabota sua meta principal desta semana?",
          },
          {
            id: "a-habito",
            label: "Consistência",
            definition: "Repetição contextual que automatiza hábitos ao longo de ~66 dias em média.",
            reference: "Lally et al. (2010 · PAA)",
            microAction: "Ancore uma micro-prática de 2 min logo após um hábito já consolidado.",
            elaborationQuestion: "A qual gatilho fixo do seu dia você pode acoplar um novo hábito?",
          },
          {
            id: "a-maestria",
            label: "Autoeficácia",
            definition: "Confiança construída por pequenas vitórias verificáveis e feedback real.",
            reference: "Bandura (1997)",
            microAction: "Divida uma meta grande em um primeiro passo concluível em 10 minutos.",
            elaborationQuestion: "Qual pequena vitória recente prova que você consegue avançar?",
          },
        ],
      },
      {
        id: "v",
        label: "Vitalidade",
        color: "#0F766E",
        children: [
          {
            id: "v-sono",
            label: "Higiene do Sono",
            definition: "Regularidade de horário e luz matinal sustentam regulação emocional.",
            reference: "Walker (2017); Caderno Vitalidade",
            microAction: "Exponha-se a 10 minutos de luz natural pela manhã e reduza telas 30 min antes de dormir.",
            elaborationQuestion: "Como a qualidade do seu sono de ontem afetou seu humor hoje?",
          },
          {
            id: "v-movimento",
            label: "Movimento",
            definition: "Atividade física regular atua como modulador potente de humor e energia.",
            reference: "Schuch et al. (2018); OMS",
            microAction: "Faça uma caminhada de 15 minutos em passo confortável ainda hoje.",
            elaborationQuestion: "Qual forma de movimento lhe dá energia sem parecer punição?",
          },
          {
            id: "v-respiracao",
            label: "Autorregulação",
            definition: "Respiração com expiração prolongada aciona o freio vagal parassimpático.",
            reference: "Balban et al. (2023); Zaccaro (2018)",
            microAction: "Execute 5 ciclos de respiração 4-2-8 ao sentir tensão física acumulada.",
            elaborationQuestion: "Em qual parte do corpo você nota primeiro os sinais de sobrecarga?",
          },
        ],
      },
    ],
  },
  {
    id: "eixo-1",
    label: "Eixo 1 · Fundamentos & Neurociência",
    shortLabel: "Eixo 1",
    centerTitle: "Eixo 01",
    centerSubtitle: "Neurociência",
    branches: [
      {
        id: "e1-b1",
        label: "Psicologia Positiva",
        color: "#D97706",
        children: [
          {
            id: "e1-c1",
            label: "Seligman (PERMA)",
            definition: "Expande a psicologia do reparo de déficits para o cultivo do florescimento.",
            reference: "Seligman (2011)",
            microAction: "Identifique qual letra do PERMA+V esteve mais forte na sua semana.",
            elaborationQuestion: "Por que ausência de doença não equivale automaticamente a florescimento?",
          },
          {
            id: "e1-c2",
            label: "Broaden-and-Build",
            definition: "Emoções positivas abrem o campo atencional e constroem resiliência futura.",
            reference: "Fredrickson (2001) · sem razão 3:1",
            microAction: "Observe uma emoção positiva sutil (curiosidade ou alívio) ao longo do dia.",
            elaborationQuestion: "Como a curiosidade muda sua reação diante de um erro?",
          },
        ],
      },
      {
        id: "e1-b2",
        label: "Neurociência Real",
        color: "#0F766E",
        children: [
          {
            id: "e1-c3",
            label: "Kral/Davidson 2022",
            definition: "Treino mental melhora função e regulação sem promessas anatômicas mágicas.",
            reference: "Kral, Davidson et al. (2022)",
            microAction: "Substitua promessas rápidas por 5 min diários de treino atencional consistente.",
            elaborationQuestion: "Por que diferenciar ganho funcional de mudança estrutural protege a ciência?",
          },
          {
            id: "e1-c4",
            label: "Granularidade",
            definition: "Nomear emoções com precisão reduz a reatividade impulsiva.",
            reference: "Barrett (2017); Lieberman (2007)",
            microAction: "Troque 'estou estressado' por um rótulo mais exato (ex.: sobrecarregado, apreensivo).",
            elaborationQuestion: "Qual emoção você costuma confundir com cansaço ou irritação?",
          },
        ],
      },
      {
        id: "e1-b3",
        label: "Economia & Escolhas",
        color: "#0284C7",
        children: [
          {
            id: "e1-c5",
            label: "Eu Experiencial",
            definition: "Diferença entre a felicidade vivida no momento e a avaliada na memória.",
            reference: "Kahneman (2011)",
            microAction: "Registre como você se sentiu em 2 momentos reais do dia de hoje.",
            elaborationQuestion: "Suas escolhas recentes agradaram mais ao eu que vive ou ao eu que lembra?",
          },
          {
            id: "e1-c6",
            label: "Heurística 50/40/10",
            definition: "Referência didática populacional, nunca fórmula matemática determinista.",
            reference: "Brown & Rohrer (2020 · PAA)",
            microAction: "Foque no espaço de agência intencional sem ignorar contexto e saúde.",
            elaborationQuestion: "Quais fatores do seu ambiente você pode redesenhar esta semana?",
          },
        ],
      },
      {
        id: "e1-b4",
        label: "Vínculos & Saúde",
        color: "#DB2777",
        children: [
          {
            id: "e1-c7",
            label: "Estudo Harvard",
            definition: "85+ anos demonstram que relações calorosas protegem saúde física e mental.",
            reference: "Waldinger & Schulz",
            microAction: "Reserve 10 minutos hoje para conversar com alguém querido sem telas.",
            elaborationQuestion: "Qual vínculo importante está precisando de manutenção ativa?",
          },
          {
            id: "e1-c8",
            label: "Vias de Regulação",
            definition: "Corpo (sono, movimento, respiração) sustenta a estabilidade afetiva.",
            reference: "Balban et al. (2023)",
            microAction: "Faça um check-in rápido de sede, postura e respiração no meio da tarde.",
            elaborationQuestion: "Qual sinal físico avisa que sua bateria emocional está baixa?",
          },
        ],
      },
      {
        id: "e1-b5",
        label: "Atenção & Flow",
        color: "#EA580C",
        children: [
          {
            id: "e1-c9",
            label: "Canal do Flow",
            definition: "Equilíbrio dinâmico entre desafio claro e competência disponível.",
            reference: "Csikszentmihalyi (1990)",
            microAction: "Defina 1 meta clara antes de iniciar sua próxima sessão de estudo.",
            elaborationQuestion: "Como você pode tornar uma tarefa entediante 15% mais desafiadora?",
          },
          {
            id: "e1-c10",
            label: "Savoring",
            definition: "Antídoto intencional contra a pressa e a adaptação hedônica.",
            reference: "Bryant & Veroff (2007)",
            microAction: "Compartilhe hoje uma lembrança boa em voz alta com alguém.",
            elaborationQuestion: "Qual pequeno prazer cotidiano você pode prolongar por 1 minuto hoje?",
          },
        ],
      },
      {
        id: "e1-b6",
        label: "Método Científico",
        color: "#7C3AED",
        children: [
          {
            id: "e1-c11",
            label: "Níveis N1–N4",
            definition: "Hierarquia que distingue meta-análises/RCTs (N1) de palestras TED (N4).",
            reference: "Registro Canônico PAA v2.0",
            microAction: "Ao ler uma notícia sobre felicidade, pergunte qual foi o desenho do estudo.",
            elaborationQuestion: "Por que uma palestra inspiradora (N4) não substitui um ensaio controlado (N1)?",
          },
          {
            id: "e1-c12",
            label: "Anti-Neuromito",
            definition: "Rejeição a receitas simplistas como 'lado esquerdo vs direito do cérebro'.",
            reference: "PAA v2.0 · TED-006",
            microAction: "Verifique a fonte primária antes de compartilhar estatísticas virais.",
            elaborationQuestion: "Qual mito popular sobre o cérebro ou felicidade você já revisou?",
          },
        ],
      },
    ],
  },
  {
    id: "eixo-6",
    label: "Eixo 6 · Trabalho, DRIVER & NR-1",
    shortLabel: "Eixo 6 · NR-1",
    centerTitle: "DRIVER",
    centerSubtitle: "Trabalho & NR-1",
    branches: [
      {
        id: "d-dir",
        label: "D · Direção",
        color: "#0284C7",
        children: [
          {
            id: "d-c1",
            label: "Clareza de Papel",
            definition: "Expectativas transparentes reduzem estresse de ambiguidade na NR-1.",
            reference: "Oxford / WWM (2025 · CC BY-NC-ND)",
            microAction: "Alinhe com sua equipe as 3 prioridades reais desta semana.",
            elaborationQuestion: "Onde a falta de clareza hoje gera retrabalho ou desgaste evitável?",
          },
          {
            id: "d-c2",
            label: "Propósito Real",
            definition: "Conectar tarefas operacionais ao impacto entregue ao beneficiário final.",
            reference: "DRIVER · Síntese Autoral",
            microAction: "Abra a próxima reunião citando 1 impacto concreto gerado pelo time.",
            elaborationQuestion: "Como cada pessoa do time enxerga o sentido do próprio trabalho?",
          },
        ],
      },
      {
        id: "d-rel",
        label: "R · Relações",
        color: "#DB2777",
        children: [
          {
            id: "d-c3",
            label: "Segurança Psicológica",
            definition: "Clima que permite reportar riscos e erros sem retaliação.",
            reference: "Edmondson (1999); NR-1",
            microAction: "Agradeça publicamente quem trouxer um risco antes que vire crise.",
            elaborationQuestion: "As pessoas se sentem seguras para discordar respeitosamente na sua equipe?",
          },
          {
            id: "d-c4",
            label: "Prevenção de Assédio",
            definition: "Canais de escuta confiáveis e protocolos ativos de respeito.",
            reference: "NR-1 · Gestão Psicossocial",
            microAction: "Revise os acordos explícitos de comunicação e respeito do grupo.",
            elaborationQuestion: "Quais comportamentos invisíveis corroem a confiança coletiva?",
          },
        ],
      },
      {
        id: "d-imp",
        label: "I · Inclusão",
        color: "#7C3AED",
        children: [
          {
            id: "d-c5",
            label: "Justiça Processual",
            definition: "Critérios transparentes em avaliações, cargas e oportunidades.",
            reference: "DRIVER · Síntese Autoral",
            microAction: "Documente critérios de decisão antes de distribuir demandas críticas.",
            elaborationQuestion: "Como garantir voz equitativa para quem fala menos em reuniões?",
          },
          {
            id: "d-c6",
            label: "Pertencimento",
            definition: "Valorização da diversidade de perfis e trajetórias sem discriminação.",
            reference: "ODS 8 · Trabalho Decente",
            microAction: "Faça um check-in humano de 2 minutos no início de reuniões semanais.",
            elaborationQuestion: "Quem na equipe pode estar se sentindo isolado no modelo híbrido/remoto?",
          },
        ],
      },
      {
        id: "d-vit",
        label: "V · Vitalidade",
        color: "#0F766E",
        children: [
          {
            id: "d-c7",
            label: "Carga Sustentável",
            definition: "Dimensionar entregas ao tempo real para prevenir burnout.",
            reference: "Fleming (2024); Fan & Schor (2025)",
            microAction: "Elimine ou encurte 1 reunião recorrente sem pauta decisória.",
            elaborationQuestion: "Qual demanda atual deveria ser pausada para proteger a qualidade?",
          },
          {
            id: "d-c8",
            label: "Direito à Desconexão",
            definition: "Limites claros fora do expediente protegem recuperação cognitiva.",
            reference: "NR-1 · Fatores Organizacionais",
            microAction: "Agende mensagens noturnas para o início do próximo expediente.",
            elaborationQuestion: "Os líderes modelam desconexão real ou enviam alertas à noite?",
          },
        ],
      },
      {
        id: "d-eng",
        label: "E · Engajamento",
        color: "#EA580C",
        children: [
          {
            id: "d-c9",
            label: "Autonomia",
            definition: "Margem de decisão sobre como executar o trabalho com responsabilidade.",
            reference: "Karasek (1979); Ryan & Deci",
            microAction: "Delegue o resultado esperado em vez de microgerenciar cada passo.",
            elaborationQuestion: "Onde o microgerenciamento está drenando a iniciativa do time?",
          },
          {
            id: "d-c10",
            label: "Desenvolvimento",
            definition: "Rotas reais de aprendizagem contínua e uso de forças.",
            reference: "DRIVER · Síntese Autoral",
            microAction: "Reserve 1h/semana protegida para aprendizado aplicado no time.",
            elaborationQuestion: "Qual competência nova destravaria o próximo nível da sua equipe?",
          },
        ],
      },
      {
        id: "d-rec",
        label: "R · Reconhecimento",
        color: "#D97706",
        children: [
          {
            id: "d-c11",
            label: "Feedback Específico",
            definition: "Reconhecer comportamentos observáveis e impacto concreto.",
            reference: "DRIVER · Síntese Autoral",
            microAction: "Dê 1 reconhecimento específico citando ação + impacto ainda hoje.",
            elaborationQuestion: "Qual esforço silencioso da sua equipe passou sem reconhecimento?",
          },
          {
            id: "d-c12",
            label: "Escada Causal P&L",
            definition: "Medir execução, mudança observada e efeito sem inflar promessas.",
            reference: "Governança PAA v2.0",
            microAction: "Defina 1 indicador líder (clima/carga) junto ao indicador de entrega.",
            elaborationQuestion: "Quais evidências reais provariam que uma política de bem-estar funcionou?",
          },
        ],
      },
    ],
  },
  {
    id: "eixos-2-3-4-5-7",
    label: "Mapa Integrado · Eixos 2, 3, 4, 5 e 7",
    shortLabel: "Eixos 2–5 & 7",
    centerTitle: "7 Eixos",
    centerSubtitle: "Ecossistema",
    branches: [
      {
        id: "ax-2",
        label: "Eixo 2 · Natureza",
        color: "#0F766E",
        children: [
          {
            id: "ax2-1",
            label: "120 min/semana",
            definition: "Tempo acumulado em ambientes naturais associado a maior bem-estar.",
            reference: "White et al. (2019 · N2/N3)",
            microAction: "Caminhe 20 minutos em uma praça ou rua arborizada nesta semana.",
            elaborationQuestion: "Qual espaço verde próximo de você pode virar pausa semanal?",
          },
          {
            id: "ax2-2",
            label: "Biofilia & ODS",
            definition: "Saúde humana conectada à regeneração ecológica (ODS 13 e 15).",
            reference: "Wilson (1984); Agenda 2030",
            microAction: "Traga luz natural e uma planta para o seu campo de visão no trabalho.",
            elaborationQuestion: "Como sua rotina local pode contribuir para um ambiente mais saudável?",
          },
        ],
      },
      {
        id: "ax-3",
        label: "Eixo 3 · Economia",
        color: "#D97706",
        children: [
          {
            id: "ax3-1",
            label: "PNAS 2023",
            definition: "Renda segue associada a bem-estar além de US$ 75 mil para a maioria.",
            reference: "Killingsworth, Kahneman & Mellers (2023)",
            microAction: "Alinhe 1 gasto deste mês a uma experiência compartilhada ou economia de tempo.",
            elaborationQuestion: "Qual gasto recente realmente aumentou sua tranquilidade diária?",
          },
          {
            id: "ax3-2",
            label: "FIB & P&L",
            definition: "Avaliar prosperidade integrando bem-estar e rigor causal.",
            reference: "Butão FIB · Escada Causal PAA",
            microAction: "Diferencie resultados de curto prazo de sustentabilidade humana.",
            elaborationQuestion: "O que um indicador apenas financeiro deixa de enxergar?",
          },
        ],
      },
      {
        id: "ax-4",
        label: "Eixo 4 · Educação",
        color: "#7C3AED",
        children: [
          {
            id: "ax4-1",
            label: "SEL (N1)",
            definition: "Aprendizagem socioemocional melhora clima e rendimento acadêmico.",
            reference: "Cipriano et al. (2023 · 424 estudos)",
            microAction: "Inicie uma aula ou encontro com 1 minuto de check-in emocional.",
            elaborationQuestion: "Como o clima emocional influencia a memória e a atenção na aprendizagem?",
          },
          {
            id: "ax4-2",
            label: "LGPD Art. 14",
            definition: "Ética rigorosa na proteção de dados de estudantes menores de idade.",
            reference: "LGPD · Lei 13.709/2018",
            microAction: "Nunca exponha pontuações emocionais individuais de alunos em público.",
            elaborationQuestion: "Como equilibrar acompanhamento pedagógico e privacidade estudantil?",
          },
        ],
      },
      {
        id: "ax-5",
        label: "Eixo 5 · Direito",
        color: "#0284C7",
        children: [
          {
            id: "ax5-1",
            label: "PEC 19 Arquivada",
            definition: "Arquivada em 2014; bem-estar ancora-se na dignidade e direitos sociais da CF/88.",
            reference: "Senado Federal · Trava D02 PAA",
            microAction: "Cite a CF/88 (Art. 1º, III e Art. 6º) e a ONU 65/309 com precisão jurídica.",
            elaborationQuestion: "Por que precisão jurídica fortalece projetos de políticas públicas?",
          },
          {
            id: "ax5-2",
            label: "ONU 65/309",
            definition: "Resolução de soft law (2011) que inspira métricas públicas de bem-estar.",
            reference: "Assembleia Geral ONU · D01",
            microAction: "Explore indicadores locais de qualidade de vida do seu município.",
            elaborationQuestion: "Que indicador público além do PIB faria diferença na sua cidade?",
          },
        ],
      },
      {
        id: "ax-7",
        label: "Eixo 7 · Comunidade",
        color: "#DB2777",
        children: [
          {
            id: "ax7-1",
            label: "WHR 2025 Caring",
            definition: "Cuidado mútuo, confiança e refeições compartilhadas elevam felicidade social.",
            reference: "World Happiness Report (2025)",
            microAction: "Convide alguém para um café ou refeição sem pressa esta semana.",
            elaborationQuestion: "Qual gesto simples aumenta a confiança mútua no seu bairro ou equipe?",
          },
          {
            id: "ax7-2",
            label: "Flourishing",
            definition: "Integração de saúde, virtude, propósito e vínculos sustentáveis.",
            reference: "VanderWeele (2017 · PNAS)",
            microAction: "Escolha 1 missão social prática para multiplicar o aprendizado do curso.",
            elaborationQuestion: "Como você pode deixar sua comunidade um pouco mais confiável este mês?",
          },
        ],
      },
      {
        id: "ax-int",
        label: "Síntese Aplicada",
        color: "#EA580C",
        children: [
          {
            id: "axint-1",
            label: "Protocolo 7 Dias",
            definition: "Ciclo comportamental focado no pilar prioritário do seu diagnóstico.",
            reference: "Motor PERMA+V · PAA v2.0",
            microAction: "Execute 1 micro-ação diária do seu protocolo por 7 dias seguidos.",
            elaborationQuestion: "Qual micro-hábito gera o maior efeito cascata nas outras áreas?",
          },
          {
            id: "axint-2",
            label: "Mentoria AlegrIA",
            definition: "Apoio reflexivo baseado exclusivamente no acervo auditado PAA.",
            reference: "RAG Híbrida · 6 Skills",
            microAction: "Peça à AlegrIA um plano adaptado à sua rotina real de estudo ou trabalho.",
            elaborationQuestion: "Qual dúvida prática sobre este mapa você quer explorar agora?",
          },
        ],
      },
    ],
  },
];

export const HYPOTHESIS_SUGGESTIONS_BY_AXIS: readonly HypothesisSuggestion[] = [
  {
    id: "hyp-e1-1",
    axisNumber: 1,
    axisLabel: "Eixo 1 · Neurociência",
    statement:
      "Se eu fizer 5 minutos de Suspiro Fisiológico ao final da tarde por 7 dias, então meu nível percebido de tensão à noite cairá pelo menos 2 pontos (escala 1–10).",
    suggestedMetric: "Escala de tensão 1–10 registrada às 20h durante 7 dias",
    recommendedDays: 7,
    evidenceAnchor: "Balban, Huberman & Spiegel (2023 · N1)",
  },
  {
    id: "hyp-e1-2",
    axisNumber: 1,
    axisLabel: "Eixo 1 · Neurociência",
    statement:
      "Se eu anotar 3 coisas boas com seu porquê causal antes de dormir por 14 dias, então perceberei maior tranquilidade ao acordar.",
    suggestedMetric: "Nota diária de serenidade matinal (1–10)",
    recommendedDays: 14,
    evidenceAnchor: "Seligman et al. (2005)",
  },
  {
    id: "hyp-e2-1",
    axisNumber: 2,
    axisLabel: "Eixo 2 · Natureza",
    statement:
      "Se eu acumular 120 minutos em áreas arborizadas nesta semana (ex.: 4×30 min), então minha clareza mental pós-almoço aumentará.",
    suggestedMetric: "Clareza mental (1–10) às 15h nos dias com vs sem natureza",
    recommendedDays: 7,
    evidenceAnchor: "White et al. (2019 · Scientific Reports)",
  },
  {
    id: "hyp-e3-1",
    axisNumber: 3,
    axisLabel: "Eixo 3 · Economia",
    statement:
      "Se eu direcionar um pequeno valor semanal para uma vivência compartilhada em vez de compra por impulso, então minha satisfação no domingo será maior.",
    suggestedMetric: "Satisfação semanal (1–10) e arrependimento de compra (Sim/Não)",
    recommendedDays: 14,
    evidenceAnchor: "Dunn et al. (2008); Van Boven (2005)",
  },
  {
    id: "hyp-e4-1",
    axisNumber: 4,
    axisLabel: "Eixo 4 · Educação",
    statement:
      "Se eu revisar um conceito explicando-o em voz alta por 3 minutos (Efeito Protégé) em vez de apenas reler, então lembrarei mais detalhes após 7 dias.",
    suggestedMetric: "Número de conceitos lembrados sem consulta no dia 7",
    recommendedDays: 7,
    evidenceAnchor: "Roediger & Karpicke (2006); Nestojko et al. (2014)",
  },
  {
    id: "hyp-e5-1",
    axisNumber: 5,
    axisLabel: "Eixo 5 · Ética & Cidadania",
    statement:
      "Se eu reduzir em 40% o consumo de notícias alarmistas à noite por 7 dias, mantendo 1 leitura qualificada pela manhã, então meu nível de apreensão cairá sem perda de informação.",
    suggestedMetric: "Escala de apreensão noturna (1–10) + tempo de tela",
    recommendedDays: 7,
    evidenceAnchor: "Hunt et al. (2018); Higiene Informacional",
  },
  {
    id: "hyp-e6-1",
    axisNumber: 6,
    axisLabel: "Eixo 6 · Trabalho & NR-1",
    statement:
      "Se eu proteger 1 bloco diário de 45 min sem notificações pela manhã por 7 dias úteis, então terminarei minha tarefa mais importante com menos exaustão.",
    suggestedMetric: "Conclusão da prioridade #1 (Sim/Não) + cansaço às 18h (1–10)",
    recommendedDays: 7,
    evidenceAnchor: "Csikszentmihalyi (1990); Fan & Schor (2025)",
  },
  {
    id: "hyp-e7-1",
    axisNumber: 7,
    axisLabel: "Eixo 7 · Comunidade",
    statement:
      "Se eu fizer 3 refeições ou cafés acompanhados e sem celular nesta semana, então minha sensação de pertencimento subirá pelo menos 1,5 ponto.",
    suggestedMetric: "Sensação de pertencimento (1–10) no início e no fim da semana",
    recommendedDays: 7,
    evidenceAnchor: "World Happiness Report (2025 · Caring & Sharing)",
  },
];
