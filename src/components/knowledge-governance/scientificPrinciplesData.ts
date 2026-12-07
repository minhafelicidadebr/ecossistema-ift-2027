/**
 * Conteúdo instrucional gráfico para os gatilhos "i" (Princípios Científicos)
 * da Página de Governança Metodológica & Predição de Cenários.
 */

export type ScientificPrincipleId =
  | "scale_4_tiers"
  | "polarity_inversion"
  | "privacy_k_anonymity"
  | "scenario_prediction"
  | "federated_saas"
  | "nr1_hierarchy";

export interface ScientificPrincipleModalSpec {
  readonly id: ScientificPrincipleId;
  readonly kickerPtBr: string;
  readonly titlePtBr: string;
  readonly leadSummaryPtBr: string;
  readonly diagramType: ScientificPrincipleId;
  readonly pillars: readonly {
    readonly stepLabel: string;
    readonly headingPtBr: string;
    readonly bodyPtBr: string;
  }[];
  readonly operationalRuleTitle: string;
  readonly operationalRuleFormula: string;
  readonly operationalRuleNote: string;
  readonly evidenceCodes: readonly string[];
  readonly technicalFootnotePtBr: string;
}

export const SCIENTIFIC_PRINCIPLES: Record<ScientificPrincipleId, ScientificPrincipleModalSpec> = {
  scale_4_tiers: {
    id: "scale_4_tiers",
    kickerPtBr: "Princípio Científico 01 · Harmonização de Medidas",
    titlePtBr: "Como 6 instrumentos diferentes falam a mesma língua em 4 faixas",
    leadSummaryPtBr:
      "Cada pesquisa científica nasceu com uma régua própria (0–4, 1–5, tercis semáforo ou matriz 5×5). Em vez de forçar a equipe a interpretar seis escalas incompatíveis, convertemos cada leitura para uma régua transparente de 0 a 100 e 4 faixas de decisão, preservando sempre a classificação original do instrumento.",
    diagramType: "scale_4_tiers",
    pillars: [
      {
        stepLabel: "01",
        headingPtBr: "Leitura fiel à origem",
        bodyPtBr:
          "Cada resposta é calculada exatamente conforme a fórmula validada do instrumento (ex.: soma 4–20 no Mini PERMA+V ou média 0–4 na FIB-T).",
      },
      {
        stepLabel: "02",
        headingPtBr: "Conversão auditável (0–100)",
        bodyPtBr:
          "Uma transformação linear determinística posiciona todos os indicadores na mesma escala protetiva de 0 a 100 pontos, sem peso subjetivo.",
      },
      {
        stepLabel: "03",
        headingPtBr: "4 faixas orientadas à ação",
        bodyPtBr:
          "Fraco (0–39), Médio (40–64), Bom (65–84) e Muito Bom (85–100) definem claramente o ritmo e a prioridade da resposta prática.",
      },
    ],
    operationalRuleTitle: "Cortes da Régua Unificada",
    operationalRuleFormula: "Fraco: 0–39  |  Médio: 40–64  |  Bom: 65–84  |  Muito Bom: 85–100",
    operationalRuleNote:
      "A zona nativa de cada instrumento (como o semáforo 2,33 / 3,66 do COPSOQ II ou Atenção/Desenvolvimento/Força do PERMA+V) continua visível ao lado da régua unificada.",
    evidenceCodes: ["KERN2015", "SILV2011", "FURT2020"],
    technicalFootnotePtBr:
      "Fundamentado em Teoria Clássica dos Testes (CTT), harmonização linear (linear equating) e validação psicométrica das versões lusófonas (α = 0,95 na EFC/VIA; N = 4.162 na aferição COPSOQ II Portugal).",
  },
  polarity_inversion: {
    id: "polarity_inversion",
    kickerPtBr: "Princípio Científico 02 · Direção dos Indicadores",
    titlePtBr: "Por que riscos psicossociais invertem a régua na leitura",
    leadSummaryPtBr:
      "Em escalas como PERMA+V ou FIB-T, uma nota alta é ótima. Já em subescalas de exposição do COPSOQ II (Burnout, Estresse, Sobrecarga) ou na Matriz 5×5 da NR-1, uma nota alta indica perigo. O motor detecta e inverte automaticamente a polaridade para que 'quanto maior o índice 0–100, mais protegido está o grupo'.",
    diagramType: "polarity_inversion",
    pillars: [
      {
        stepLabel: "01",
        headingPtBr: "Fatores protetivos (diretos)",
        bodyPtBr:
          "Autonomia, Apoio Social, Significado, Vitalidade e Governança sobem o índice 0–100 conforme a média aumenta.",
      },
      {
        stepLabel: "02",
        headingPtBr: "Fatores de risco (invertidos)",
        bodyPtBr:
          "Exigências Excessivas, Burnout, Sono Ruim e Risco NR-1 são invertidos matematicamente: média 4,0/5 em Burnout vira 25/100 (Faixa Fraco / Crítico).",
      },
      {
        stepLabel: "03",
        headingPtBr: "Itens invertidos protegidos",
        bodyPtBr:
          "Na versão média do COPSOQ II, os itens 42 e 45 recebem inversão prévia obrigatória (6 − valor) antes do cálculo da subescala.",
      },
    ],
    operationalRuleTitle: "Fórmulas de Polaridade COPSOQ II & NR-1",
    operationalRuleFormula:
      "Risco COPSOQ: ((5 − média) / 4) × 100   ·   Protetivo COPSOQ: ((média − 1) / 4) × 100",
    operationalRuleNote:
      "No semáforo original de Portugal (tercis 2,33 e 3,66), um fator de risco ≥ 3,66 acende Vermelho; um fator protetivo ≤ 2,33 acende Vermelho.",
    evidenceCodes: ["KRIS2005", "SILV2011", "KARA1979"],
    technicalFootnotePtBr:
      "Alinhado ao Manual COPSOQ II Portugal (Silva et al., 2011) e ao modelo Job Demands-Resources (Bakker & Demerouti, 2017), distinguindo claramente demandas que drenam energia de recursos protetores.",
  },
  privacy_k_anonymity: {
    id: "privacy_k_anonymity",
    kickerPtBr: "Princípio Científico 03 · Ética, LGPD e Sigilo",
    titlePtBr: "Como o bloqueio k ≥ 5 protege pessoas sem perder visão coletiva",
    leadSummaryPtBr:
      "Respostas sinceras sobre estresse, liderança ou saúde emocional só acontecem quando há garantia real de sigilo. Por isso, qualquer turma escolar, diretoria ou recorte comunitário com menos de 5 respondentes tem suas notas ocultadas automaticamente no servidor.",
    diagramType: "privacy_k_anonymity",
    pillars: [
      {
        stepLabel: "01",
        headingPtBr: "Limiar mínimo no servidor",
        bodyPtBr:
          "Se um setor tem 3 ou 4 pessoas, o sistema bloqueia a exibição isolada daquele grupo (n < 5), impedindo qualquer dedução individual.",
      },
      {
        stepLabel: "02",
        headingPtBr: "Inclusão no agregado maior",
        bodyPtBr:
          "Essas vozes não são descartadas: continuam contribuindo para o retrato geral da empresa, escola ou território de forma anônima.",
      },
      {
        stepLabel: "03",
        headingPtBr: "Fronteira clínica e LGPD Art. 14",
        bodyPtBr:
          "Estudantes menores de idade e trabalhadores nunca têm dados emocionais individuais expostos à gestão; triagens educativas jamais substituem avaliação clínica.",
      },
    ],
    operationalRuleTitle: "Regra de Supressão de Privacidade",
    operationalRuleFormula: "Se n < 5 → suprimir subgrupo (exibir apenas em agregado institucional ≥ 5)",
    operationalRuleNote:
      "Em cenários reais de banco de dados, também se aplica supressão complementar para impedir inferência por subtração entre o total e os demais grupos.",
    evidenceCodes: ["MTE2026", "FURT2020", "FIBC2024"],
    technicalFootnotePtBr:
      "Implementa k-anonimato (Sweeney, 2002), conformidade estrita com a LGPD (Lei nº 13.709/2018, Art. 14 para crianças e adolescentes) e arquitetura Privacy Vault para dados ocupacionais NR-1.",
  },
  scenario_prediction: {
    id: "scenario_prediction",
    kickerPtBr: "Princípio Científico 04 · Modelagem de Cenários",
    titlePtBr: "Como estimamos trajetórias de 12 semanas sem prometer milagres",
    leadSummaryPtBr:
      "Os gráficos de evolução de 12 semanas comparam dois cenários plausíveis: manter a rotina atual sem ajustes (linha de inércia) versus aplicar de forma consistente o plano combinado de ações coletivas e micro-práticas diárias.",
    diagramType: "scenario_prediction",
    pillars: [
      {
        stepLabel: "01",
        headingPtBr: "Ancoragem em evidência empírica",
        bodyPtBr:
          "As magnitudes de variação inspiram-se em ensaios controlados reais (como o programa STAR de flexibilidade e intervenções de clima organizacional).",
      },
      {
        stepLabel: "02",
        headingPtBr: "Curva realista com desaceleração",
        bodyPtBr:
          "Grupos em faixa Fraca respondem mais rápido quando sobrecargas óbvias são removidas; grupos já em Muito Bom evoluem de modo suave para sustentabilidade.",
      },
      {
        stepLabel: "03",
        headingPtBr: "Transparência causal",
        bodyPtBr:
          "Separamos sempre o que é projeção de simulação (planejamento) do que é mudança observada após uma nova medição real.",
      },
    ],
    operationalRuleTitle: "Escada de Rigor Causal",
    operationalRuleFormula:
      "Execução da Ação  →  Mudança Observada (nova medição)  →  Efeito Atribuído (estudo comparado)",
    operationalRuleNote:
      "Nenhuma curva simulada representa garantia médica ou retorno financeiro automático; serve como bússola de priorização para gestores e educadores.",
    evidenceCodes: ["KELL2014", "ALAN2023", "REGI2025", "SEL2005"],
    technicalFootnotePtBr:
      "Curva exponencial assintótica calibrada ao ponto de partida normalizado, respeitando a separação causal recomendada pelo Oxford Work Wellbeing Playbook 2.0 (2025).",
  },
  federated_saas: {
    id: "federated_saas",
    kickerPtBr: "Princípio Científico 05 · Arquitetura Multi-Aplicativos",
    titlePtBr: "Como atividades compartilhadas pontuam em 3 SaaS sem conflito",
    leadSummaryPtBr:
      "PERMA Lab, Artigos Científicos Interativos e TED Talks funcionam como recursos complementares vivos. Quando uma pessoa conclui uma prática, um único registro imutável informa apenas os aplicativos em que ela está ativa, e cada aplicativo calcula sua própria pontuação localmente.",
    diagramType: "federated_saas",
    pillars: [
      {
        stepLabel: "01",
        headingPtBr: "Evento único sem duplicação",
        bodyPtBr:
          "Cada conclusão gera uma chave idempotente única, evitando que o mesmo exercício seja contado duas vezes por erro de rede ou sincronização.",
      },
      {
        stepLabel: "02",
        headingPtBr: "Autonomia total de cada SaaS",
        bodyPtBr:
          "APP-01 (Escolas/Jovens), APP-02 (Formação 7 Eixos) e APP-03 (NR-1 Corporativo) aplicam regras próprias de XP, horas complementares ou adesão PGR.",
      },
      {
        stepLabel: "03",
        headingPtBr: "Combo unificado sem misturar bancos",
        bodyPtBr:
          "Quem assina dois ou três apps vê seu progresso consolidado no passaporte pessoal, enquanto gestores escolares e corporativos mantêm dados 100% isolados.",
      },
    ],
    operationalRuleTitle: "Fluxo Federado de Aprendizagem",
    operationalRuleFormula:
      "1 Atividade Complementar  →  Registro Único (xAPI)  →  Regras Locais (APP-01 | APP-02 | APP-03)",
    operationalRuleNote:
      "Esse desenho elimina conflitos de versão, preserva contratos de privacidade distintos e permite adicionar novos formulários como plugins.",
    evidenceCodes: ["DECI2000", "MTE2026"],
    technicalFootnotePtBr:
      "Baseado no padrão de registro educacional xAPI (Experience API), arquitetura orientada a eventos com chaves de idempotência e isolamento multi-tenant.",
  },
  nr1_hierarchy: {
    id: "nr1_hierarchy",
    kickerPtBr: "Princípio Científico 06 · NR-1 MTE 2026 & DRIVER",
    titlePtBr: "Por que corrigir o ambiente vem antes de pedir esforço individual",
    leadSummaryPtBr:
      "Tanto o Manual Oficial da NR-1 (MTE 2026) quanto a ciência ocupacional (Karasek e Oxford DRIVER) convergem em uma regra de ouro: quando um grupo está sobrecarregado ou sem clareza de papel, a prioridade é eliminar a causa na organização do trabalho — e não culpar o indivíduo.",
    diagramType: "nr1_hierarchy",
    pillars: [
      {
        stepLabel: "01",
        headingPtBr: "Hierarquia legal de prevenção",
        bodyPtBr:
          "1º Evitar/Eliminar o perigo → 2º Proteção Coletiva → 3º Organização do Trabalho (NR-17) → 4º Apoio e micro-hábitos individuais.",
      },
      {
        stepLabel: "02",
        headingPtBr: "Prazos proporcionais ao risco",
        bodyPtBr:
          "Risco Muito Alto exige ação imediata; Alto (< 3 meses); Médio (< 9 meses); Baixo entra em monitoramento contínuo de até 12 meses.",
      },
      {
        stepLabel: "03",
        headingPtBr: "Participação real dos trabalhadores",
        bodyPtBr:
          "CIPA, lideranças e equipes participam da leitura dos resultados e da verificação trimestral (ciclo PDCA) para confirmar se o plano funcionou.",
      },
    ],
    operationalRuleTitle: "Matriz Legal 5×5 (Severidade × Probabilidade)",
    operationalRuleFormula:
      "1–4 Baixo (≤ 12m)  ·  5–9 Médio (< 9m)  ·  10–15 Alto (< 3m)  ·  16–25 Muito Alto (Imediato)",
    operationalRuleNote:
      "A plataforma organiza evidências e sugestões técnicas baseadas em ciência; a aprovação formal do PGR pertence sempre à equipe de SST e à empresa.",
    evidenceCodes: ["MTE2026", "ISO45002", "KARA1979", "BAKK2017", "REGI2025"],
    technicalFootnotePtBr:
      "Conforme Portaria MTE nº 1.419/2024 (vigência 26/05/2026 via Portaria nº 765/2025), integração ergonômica NR-17 (AEP/AET) e diretrizes ABNT NBR ISO 45002:2023.",
  },
};
