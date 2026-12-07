import { FPT_LOGO_PETALS, type FptPetalPalette } from "./knowledgeTreeEngine";
import vitalosImg from "@/assets/images/projeto_vitalos_hollywood_1796273628104.jpg";
import gameFelicidadeImg from "@/assets/images/projeto_game_felicidade_hollywood_1796273630088.jpg";
import realizadosFptImg from "@/assets/images/projetos_realizados_fpt_hollywood_1796273629781.jpg";
import faixaProjetosImg from "@/assets/images/projetos_faixa_hollywood_1796273627952.jpg";

export type ProjectCategory = "destaque" | "realizado";

export type ProjectIconKey =
  | "shield"
  | "sparkles"
  | "globe"
  | "compass"
  | "graduation"
  | "barChart"
  | "layers"
  | "target";

export interface ProjectInstructionalStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectMetricProof {
  value: string;
  label: string;
  context: string;
}

export interface ShowcaseProjectItem {
  id: string;
  index: string;
  category: ProjectCategory;
  name: string;
  kicker: string;
  shortTagline: string;
  /** Neuromarketing card copy: Latent pain -> Scientific shift -> Concrete outcome */
  conversionLead: string;
  cardSummary: string;
  keyHighlights: readonly [string, string, string];
  imageSrc: string;
  imageAlt: string;
  petal: FptPetalPalette;
  iconKey: ProjectIconKey;
  externalUrl?: string;
  externalDomainLabel?: string;
  /** Learning Science Modal Content (4 structured information blocks) */
  modalHeadline: string;
  modalSubtitle: string;
  challengeTitle: string;
  challengeCopy: string;
  breakthroughTitle: string;
  breakthroughCopy: string;
  architectureSteps: readonly ProjectInstructionalStep[];
  proofMetrics: readonly ProjectMetricProof[];
  scientificAnchors: readonly string[];
  outcomes: readonly string[];
  alegriaPrompt: string;
  attendanceTopic: string;
}

export const PROJECTS_BANNER_IMAGE = {
  src: faixaProjetosImg,
  alt: "Educadores, pesquisadores e inovadores sociais brasileiros sorrindo em pavilhão envidraçado iluminado por luz solar de estúdio de Hollywood",
};

export const FEATURED_PROJECTS: readonly ShowcaseProjectItem[] = [
  {
    id: "vitalos",
    index: "01",
    category: "destaque",
    name: "VitalOS",
    kicker: "Projeto em Destaque · Vitalidade Organizacional & NR-1",
    shortTagline: "Sistema Operacional da Vitalidade Organizacional",
    conversionLead:
      "Transforme a exigência legal da NR-1 em vantagem competitiva de saúde mental, retenção e florescimento mensurável.",
    cardSummary:
      "Conecta a gestão obrigatória de riscos psicossociais no GRO/PGR à ciência da felicidade aplicada — combatendo os custos invisíveis de absenteísmo, turnover e burnout com privacidade por k-anonimato e governança ESG/ODS.",
    keyHighlights: [
      "Adequação NR-1 & GRO/PGR",
      "Privacidade por k-anonimato",
      "Evidências ESG & 17 ODS",
    ],
    imageSrc: vitalosImg,
    imageAlt:
      "Lideranças empresariais brasileiras sorrindo em sala de reuniões biofílica iluminada por luz solar cinematográfica de estúdio",
    petal: FPT_LOGO_PETALS.cyan,
    iconKey: "shield",
    externalUrl: "https://vitalos.com.br/",
    externalDomainLabel: "vitalos.com.br",
    modalHeadline: "VitalOS — Sistema Operacional da Vitalidade Organizacional",
    modalSubtitle:
      "Onde compliance regulatório (NR-1), privacidade ética e ciência da felicidade convergem em decisões executivas mensuráveis.",
    challengeTitle: "O custo invisível de gerir a NR-1 apenas como burocracia",
    challengeCopy:
      "Com mais de 472 mil afastamentos por saúde mental no Brasil em 2024 e a fiscalização vigente dos riscos psicossociais na NR-1, planilhas estáticas não protegem pessoas nem blindam empresas contra passivos trabalhistas, rotatividade e esgotamento silencioso.",
    breakthroughTitle: "Da conformidade obrigatória ao florescimento sustentável",
    breakthroughCopy:
      "O VitalOS opera como uma camada viva de inteligência organizacional: mede fatores psicossociais sem expor indivíduos (k-anonimato), traduz dados em planos de ação por área e gera trilhas de evidências prontas para auditorias NR-1, Lei 14.831/2024, relatórios ESG e Agenda 2030.",
    architectureSteps: [
      {
        step: "01",
        title: "Diagnóstico Psicossocial Seguro",
        detail:
          "Coleta estruturada de fatores de estresse, carga, liderança e clima com proteção matemática por k-anonimato.",
      },
      {
        step: "02",
        title: "Matriz de Riscos GRO / PGR",
        detail:
          "Mapeamento objetivo de prioridades por diretoria e função, gerando documentação auditável para conformidade NR-1.",
      },
      {
        step: "03",
        title: "Planos de Ação Baseados em Evidências",
        detail:
          "Intervenções estruturais ancoradas em psicologia organizacional, segurança psicológica e ciência da felicidade.",
      },
      {
        step: "04",
        title: "Governança Contínua, ESG & ODS",
        detail:
          "Acompanhamento longitudinal de indicadores de vitalidade para conselhos, RH, SST e certificações institucionais.",
      },
    ],
    proofMetrics: [
      {
        value: "NR-1 · GRO",
        label: "Conformidade Estruturada",
        context: "Gestão contínua de riscos psicossociais com evidências",
      },
      {
        value: "k-anonimato",
        label: "Segurança Psicológica Real",
        context: "Métricas agregadas que preservam a identidade das equipes",
      },
      {
        value: "ROI 4:1",
        label: "Retorno em Saúde Mental",
        context: "Referência OMS / The Lancet Psychiatry em prevenção estruturada",
      },
    ],
    scientificAnchors: [
      "Portaria MTE nº 1.419/2024 (NR-1 · Riscos Psicossociais no GRO/PGR)",
      "Lei 14.831/2024 — Certificado Empresa Promotora de Saúde Mental",
      "Ciência da Felicidade Aplicada, Segurança Psicológica e Indicadores ESG / 17 ODS",
    ],
    outcomes: [
      "Redução consistente dos custos invisíveis de absenteísmo, presenteísmo e turnover",
      "Documentação técnica clara para auditorias trabalhistas e governança corporativa",
      "Lideranças equipadas com inteligência de bem-estar para agir antes do burnout",
    ],
    alegriaPrompt:
      "Quero entender em detalhes como o VitalOS (vitalos.com.br) apoia empresas na adequação à NR-1, gestão de riscos psicossociais e retorno em saúde mental.",
    attendanceTopic: "VitalOS · NR-1",
  },
  {
    id: "game-da-felicidade",
    index: "02",
    category: "destaque",
    name: "Game da Felicidade",
    kicker: "Projeto em Destaque · Gamificação Científica & Hábitos",
    shortTagline: "Jornada Gamificada de Aprendizagem e Bem-Estar Compartilhado",
    conversionLead:
      "Vença o esquecimento de palestras pontuais transformando a Ciência da Felicidade em missões diárias que engajam de verdade.",
    cardSummary:
      "Traduz os pilares científicos do florescimento humano (PERMA+V e Forças de Caráter) em desafios interativos, trilhas narrativas, conquistas e premiações — ativando mudança comportamental real em escolas, famílias, empresas e comunidades.",
    keyHighlights: [
      "Missões diárias em 5 minutos",
      "Base PERMA+V & Forças VIA",
      "Escolas, famílias e empresas",
    ],
    imageSrc: gameFelicidadeImg,
    imageAlt:
      "Jovens brasileiros e educadora sorrindo e celebrando descobertas juntos em estúdio luminoso com luz solar natural",
    petal: FPT_LOGO_PETALS.amber,
    iconKey: "sparkles",
    externalUrl: "https://gamedafelicidade.com.br/",
    externalDomainLabel: "gamedafelicidade.com.br",
    modalHeadline: "Game da Felicidade — Ciência do Bem-Estar em Movimento",
    modalSubtitle:
      "Neuroaprendizagem ativa e gamificação ética desenhadas para converter conhecimento científico em hábitos duradouros.",
    challengeTitle: "Por que saber o que faz bem não muda hábitos sozinho",
    challengeCopy:
      "A ciência chama isso de Falácia de G.I. Joe: compreender um conceito em uma aula ou palestra raramente sustenta mudança de comportamento no cotidiano. Sem ritmo, feedback positivo e pertencimento social, a adesão cai nas primeiras semanas.",
    breakthroughTitle: "Gamificação ética ancorada em neurociência e autodeterminação",
    breakthroughCopy:
      "O Game da Felicidade estrutura a aprendizagem como uma jornada viva de micro-desafios práticos, reconhecimento por evolução e conexão entre pares — unindo rigor da Psicologia Positiva com a leveza e o encantamento do jogo bem desenhado.",
    architectureSteps: [
      {
        step: "01",
        title: "Diagnóstico & Perfil de Entrada",
        detail:
          "Cada participante inicia com clareza do seu momento atual e recebe desafios calibrados ao seu contexto.",
      },
      {
        step: "02",
        title: "Missões Práticas de Baixa Fricção",
        detail:
          "Micro-práticas de 2 a 10 minutos sobre gratidão, foco, vínculos, vitalidade e propósito que cabem na rotina real.",
      },
      {
        step: "03",
        title: "Conquistas, Ligas & Reconhecimento",
        detail:
          "Progressão visível, medalhas significativas e celebração coletiva inspiradas na Teoria da Autodeterminação (SDT).",
      },
      {
        step: "04",
        title: "Cultura Compartilhada de Impacto",
        detail:
          "Multiplicação do bem-estar em turmas escolares, equipes corporativas, famílias e territórios comunitários.",
      },
    ],
    proofMetrics: [
      {
        value: "PERMA+V",
        label: "6 Pilares Científicos",
        context: "Emoções, Engajamento, Relações, Significado, Realização e Vitalidade",
      },
      {
        value: "+11 pts",
        label: "Ganho Socioemocional",
        context: "Referência de meta-análises internacionais em educação positiva (CASEL)",
      },
      {
        value: "5 min/dia",
        label: "Ritmo Sustentável",
        context: "Desenhado para alta retenção e hábito contínuo sem sobrecarga",
      },
    ],
    scientificAnchors: [
      "Modelo PERMA+V (Martin Seligman; Butler & Kern) & 24 Forças de Caráter VIA",
      "Teoria da Autodeterminação — SDT (Deci & Ryan): autonomia, competência e vínculo",
      "Formação de Hábitos, Efeito de Contágio Social (Fowler & Christakis) e Aprendizagem Ativa",
    ],
    outcomes: [
      "Adesão significativamente superior em jornadas educacionais, familiares e corporativas",
      "Fortalecimento de vínculos saudáveis, empatia e clima positivo em grupos e turmas",
      "Experiência memorável que transforma teoria científica em cultura cotidiana",
    ],
    alegriaPrompt:
      "Como funciona o Game da Felicidade (gamedafelicidade.com.br) e como podemos aplicá-lo em escolas, famílias, empresas ou comunidades?",
    attendanceTopic: "Game da Felicidade",
  },
];

export const COMPLETED_PROJECTS: readonly ShowcaseProjectItem[] = [
  {
    id: "selo-ods-conferencia",
    index: "01",
    category: "realizado",
    name: "Selo ODS & 1ª Conferência Internacional Felicidade para Todos",
    kicker: "Projeto Realizado · Reconhecimento Internacional & Agenda 2030",
    shortTagline: "Articulação internacional unindo ciência, educação e os 17 ODS da ONU",
    conversionLead:
      "Unimos lideranças públicas, pesquisadores internacionais, educadores e sociedade civil em torno de um compromisso concreto com os 17 Objetivos de Desenvolvimento Sustentável.",
    cardSummary:
      "Marco histórico de institucionalização da Ciência da Felicidade no Brasil: certificação conectada ao Selo ODS e realização da 1ª Conferência Internacional Felicidade para Todos em Brasília, consolidando pontes globais de bem-estar socioambiental.",
    keyHighlights: [
      "Conexão aos 17 ODS da ONU",
      "1ª Conferência Internacional FPT",
      "Ecossistema socioambiental",
    ],
    imageSrc: realizadosFptImg,
    imageAlt:
      "Auditório luminoso em arquitetura moderna de Brasília durante conferência internacional sobre felicidade e sustentabilidade",
    petal: FPT_LOGO_PETALS.magenta,
    iconKey: "globe",
    modalHeadline: "Selo ODS & 1ª Conferência Internacional Felicidade para Todos",
    modalSubtitle:
      "O marco que conectou a agenda brasileira de felicidade e florescimento humano aos 17 Objetivos de Desenvolvimento Sustentável.",
    challengeTitle: "Tirar a Agenda 2030 do papel e aproximá-la da vida cotidiana",
    challengeCopy:
      "Sustentabilidade sem bem-estar humano permanece abstrata. Era preciso criar um palco de diálogo internacional capaz de unir academia, gestão pública, escolas, empresas e terceiro setor em compromissos mensuráveis.",
    breakthroughTitle: "Certificação de impacto socioambiental e coalizão internacional",
    breakthroughCopy:
      "Por meio do Selo ODS e da 1ª Conferência Internacional Felicidade para Todos, o Instituto articulou painéis de Educação para a Felicidade, governança sustentável e redes de pesquisa que se desdobraram em mais de 1.300 projetos conectados aos ODS.",
    architectureSteps: [
      {
        step: "01",
        title: "Curadoria Científica & Agenda 2030",
        detail:
          "Integração direta entre os pilares da Psicologia Positiva, Felicidade Interna Bruta e os 17 ODS da ONU.",
      },
      {
        step: "02",
        title: "1ª Conferência Internacional em Brasília",
        detail:
          "Encontro histórico reunindo palestrantes internacionais, gestores públicos, escolas e organizações de impacto.",
      },
      {
        step: "03",
        title: "Reconhecimento & Selo ODS",
        detail:
          "Valorização de iniciativas concretas de ensino, pesquisa, extensão e transformação territorial alinhadas aos ODS.",
      },
      {
        step: "04",
        title: "Multiplicação em Rede",
        detail:
          "Consolidação de parcerias institucionais e mais de 1.300 projetos conectados ao desenvolvimento humano sustentável.",
      },
    ],
    proofMetrics: [
      {
        value: "17 ODS",
        label: "Agenda 2030 Integrada",
        context: "Alinhamento direto entre bem-estar humano e sustentabilidade",
      },
      {
        value: "1.300+",
        label: "Projetos Conectados",
        context: "Iniciativas mapeadas e articuladas no ecossistema FPT",
      },
      {
        value: "1ª Edição",
        label: "Conferência Internacional",
        context: "Marco pioneiro de diálogo global realizado em Brasília",
      },
    ],
    scientificAnchors: [
      "Agenda 2030 da ONU — 17 Objetivos de Desenvolvimento Sustentável",
      "Resolução ONU A/RES/65/309 — Felicidade como abordagem holística ao desenvolvimento",
      "Rede de Pesquisa Científica da Felicidade (RPCF) · Instituto Felicidade para Todos",
    ],
    outcomes: [
      "Posicionamento do Brasil e de Brasília no mapa internacional da Ciência da Felicidade",
      "Fortalecimento da rede de instituições educacionais e públicas engajadas nos ODS",
      "Base metodológica para conferências, fóruns e certificações de bem-estar",
    ],
    alegriaPrompt:
      "Conte mais sobre o Selo ODS e a 1ª Conferência Internacional Felicidade para Todos realizada pelo Instituto.",
    attendanceTopic: "Cidades · FIB & ODS",
  },
  {
    id: "primeira-pesquisa-fib-brasilia",
    index: "02",
    category: "realizado",
    name: "1ª Pesquisa de Felicidade Interna Bruta (FIB) de Brasília",
    kicker: "Projeto Realizado · Governança Territorial & Políticas Públicas",
    shortTagline: "Diagnóstico pioneiro dos 9 domínios do FIB na capital federal",
    conversionLead:
      "Inauguramos em Brasília a medição científica que vai além do PIB, ouvindo a população nos 9 domínios da Felicidade Interna Bruta.",
    cardSummary:
      "Levantamento pioneiro no Distrito Federal aplicando a metodologia internacional de Felicidade Interna Bruta (FIB) para orientar políticas públicas, planejamento urbano, vitalidade comunitária e o I Relatório de Felicidade do Distrito Federal.",
    keyHighlights: [
      "9 domínios científicos do FIB",
      "Referência do Distrito Federal",
      "Dados para políticas públicas",
    ],
    imageSrc: faixaProjetosImg,
    imageAlt:
      "Pesquisadores e lideranças colaborando em ambiente arquitetônico luminoso para o diagnóstico territorial de felicidade de Brasília",
    petal: FPT_LOGO_PETALS.green,
    iconKey: "compass",
    modalHeadline: "1ª Pesquisa de Felicidade Interna Bruta (FIB) de Brasília",
    modalSubtitle:
      "Transformando a escuta multidimensional dos cidadãos em evidências para decisões públicas e desenvolvimento territorial feliz.",
    challengeTitle: "Indicadores econômicos isolados não revelam como a cidade realmente vive",
    challengeCopy:
      "Cidades que medem apenas receita e obra física deixam de enxergar saúde mental, uso do tempo, pertencimento comunitário, educação e qualidade ambiental — dimensões decisivas para a prosperidade real.",
    breakthroughTitle: "Os 9 domínios do FIB aplicados à realidade brasileira",
    breakthroughCopy:
      "A 1ª Pesquisa FIB de Brasília trouxe rigor psicométrico e escuta territorial para mapear bem-estar psicológico, saúde, educação, cultura, uso do tempo, boa governança, vitalidade comunitária, meio ambiente e padrão de vida na capital federal.",
    architectureSteps: [
      {
        step: "01",
        title: "Adaptação Metodológica (9 Domínios FIB)",
        detail:
          "Estruturação científica inspirada na referência internacional do Butão adaptada à realidade urbana do DF.",
      },
      {
        step: "02",
        title: "Escuta Territorial Multidimensional",
        detail:
          "Levantamento representativo com cidadãos para diagnosticar forças e vulnerabilidades por região.",
      },
      {
        step: "03",
        title: "I Relatório de Felicidade do DF",
        detail:
          "Síntese executiva com leitura clara para gestores públicos, conselhos, universidades e sociedade civil.",
      },
      {
        step: "04",
        title: "Ponte para Cidades Felizes Sustentáveis",
        detail:
          "Evolução do legado para o Programa de Desenvolvimento Feliz Cidades Sustentável (FIB + 17 ODS + ISO 37120).",
      },
    ],
    proofMetrics: [
      {
        value: "9 Domínios",
        label: "Matriz FIB Completa",
        context: "Leitura integral além dos indicadores puramente econômicos",
      },
      {
        value: "219+",
        label: "Municípios Mapeados",
        context: "Expansão territorial do legado metodológico pelo Brasil",
      },
      {
        value: "ISO 37120",
        label: "Padrão Internacional",
        context: "Integração de indicadores de qualidade de vida urbana e ODS",
      },
    ],
    scientificAnchors: [
      "Metodologia Internacional de Felicidade Interna Bruta (FIB · 9 Domínios)",
      "Movimento Beyond GDP (OCDE / World Happiness Report) & ISO 37120",
      "Programa de Desenvolvimento Feliz Cidades Sustentável · Instituto FPT",
    ],
    outcomes: [
      "Referência pioneira de dados de bem-estar territorial para a capital federal",
      "Subsdídio qualificado para políticas públicas preventivas em saúde, educação e urbanismo",
      "Modelo replicável para prefeituras e governos estaduais em todo o Brasil",
    ],
    alegriaPrompt:
      "Explique como foi realizada a 1ª Pesquisa de Felicidade Interna Bruta (FIB) de Brasília e como levar o diagnóstico FIB para outro município.",
    attendanceTopic: "Cidades · FIB & ODS",
  },
  {
    id: "maior-pesquisa-educacional-mundo",
    index: "03",
    category: "realizado",
    name: "Maior Pesquisa de Felicidade Educacional do Mundo",
    kicker: "Projeto Realizado · Recorde Mundial & Evidência Educacional",
    shortTagline: "A maior base empírica de bem-estar educacional e FIB do ecossistema FPT",
    conversionLead:
      "Mais de 110 mil pessoas pesquisadas em 219+ municípios e 700+ organizações — ciência brasileira em escala mundial a serviço da educação.",
    cardSummary:
      "Marco histórico liderado pelo Instituto Felicidade para Todos que consolidou o recorde mundial na aplicação de pesquisas de felicidade e bem-estar educacional, fundamentando políticas escolares, formação docente e aplicativos gratuitos para toda a sociedade.",
    keyHighlights: [
      "+110.000 pessoas pesquisadas",
      "+219 municípios mapeados",
      "+700 organizações atendidas",
    ],
    imageSrc: gameFelicidadeImg,
    imageAlt:
      "Estudantes e educadores brasileiros sorrindo em ambiente educacional iluminado simbolizando a maior pesquisa de felicidade educacional",
    petal: FPT_LOGO_PETALS.sun,
    iconKey: "graduation",
    modalHeadline: "Maior Pesquisa de Felicidade Educacional do Mundo",
    modalSubtitle:
      "Evidências empíricas em escala histórica que sustentam a transformação de escolas, redes públicas e organizações no Brasil.",
    challengeTitle: "Transformar a educação exige dados reais sobre quem ensina e quem aprende",
    challengeCopy:
      "Redes de ensino frequentemente enfrentam ansiedade juvenil, sobrecarga docente e queda de engajamento sem dispor de um diagnóstico científico abrangente que escute toda a comunidade escolar com rigor e respeito ético.",
    breakthroughTitle: "Ciência de dados humanos em escala recorde na América Latina",
    breakthroughCopy:
      "A pesquisa conduzida pelo Instituto Felicidade para Todos reuniu uma escala inédita de participantes, gerando benchmarks educacionais e territoriais que hoje alimentam o Estúdio Educador com IA, os 7 Eixos e nossas soluções gratuitas.",
    architectureSteps: [
      {
        step: "01",
        title: "Escala Recorde de Coleta Científica",
        detail:
          "Mais de 110.000 respondentes em pesquisas FIB e bem-estar envolvendo estudantes, educadores, famílias e instituições.",
      },
      {
        step: "02",
        title: "Abrangência Nacional em 219+ Municípios",
        detail:
          "Retrato plural da realidade brasileira conectando mais de 700 organizações públicas, privadas e escolares.",
      },
      {
        step: "03",
        title: "Validação & Benchmarking Institucional",
        detail:
          "Análises multidimensionais pela equipe de P&D e parceiros acadêmicos para orientar intervenções de alto impacto.",
      },
      {
        step: "04",
        title: "Devolutiva em Soluções Gratuitas à Sociedade",
        detail:
          "Conversão dos achados em plataformas abertas, formações para professores e trilhas acessíveis a todo cidadão.",
      },
    ],
    proofMetrics: [
      {
        value: "110.000+",
        label: "Pessoas Pesquisadas",
        context: "Recorde mundial na aplicação da Pesquisa FIB",
      },
      {
        value: "219+",
        label: "Municípios Mapeados",
        context: "Diagnóstico territorial e educacional no Brasil",
      },
      {
        value: "700+",
        label: "Organizações Atendidas",
        context: "Escolas, empresas e instituições públicas",
      },
    ],
    scientificAnchors: [
      "Banco de Dados de Bem-Estar & Pesquisa FIB — Instituto Felicidade para Todos",
      "Educação Positiva, Competências Socioemocionais CASEL e Proteção LGPD Art. 14",
      "Rede de Pesquisa Científica da Felicidade (RPCF) & Parcerias Universitárias",
    ],
    outcomes: [
      "Evidências concretas para direcionar formação docente e clima escolar acolhedor",
      "Credibilidade científica internacional que sustenta todo o ecossistema gratuito FPT",
      "Base viva para novos estudos customizados de redes de ensino e governos",
    ],
    alegriaPrompt:
      "Conte em detalhes os números e o impacto da Maior Pesquisa de Felicidade Educacional do Mundo realizada pelo Instituto Felicidade para Todos.",
    attendanceTopic: "Escolas & Educação",
  },
];
