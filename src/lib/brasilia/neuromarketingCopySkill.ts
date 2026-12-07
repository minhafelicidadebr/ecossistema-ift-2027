/**
 * Skill de Neuromarketing & Copywriting Ético de Alta Conversão
 * (Infoproduto Científico + GovTech Cívico · Padrão PAA v4.0)
 *
 * Arquitetura comportamental aplicada em TODAS as seções das landing pages
 * personalizadas por Setor (6 públicos-alvo) × Região Administrativa (35 RAs do DF):
 * 1. Atenção & Pattern Interrupt (gancho límbico real sem sensacionalismo)
 * 2. Equação de Valor (Resultado Desejado × Prova Real ÷ Tempo & Esforço)
 * 3. Neuroaprendizagem (3 Perguntas de Auto-Referência / Efeito Zeigarnik)
 * 4. Pontes Narrativas por Seção (Mensurar, Educar, Transformar, Evoluir, Banco, Marketplace)
 * 5. Quebra Pré-Empática de Objeções (3 maiores barreiras reais de cada público)
 * 6. Micro-Compromissos de Conversão (CTAs concretos orientados a resultado, zero jargão)
 */

import {
  getRaById,
  getSectorById,
  type BrasiliaSectorId,
  type CitizenAgeTrack,
  type FptMethodStageId,
} from "./brasiliaData";

export interface NeuroQuestion {
  question: string;
  insightAnswer: string;
  evidenceTag: string;
}

export interface ObjectionBuster {
  objection: string;
  reframe: string;
  proofAnchor: string;
}

export interface ValueEquationItem {
  label: string;
  value: string;
  detail: string;
}

export interface SectionNarrativeBridge {
  eyebrow: string;
  headline: string;
  subcopy: string;
  ctaLabel: string;
}

export interface SectorNeuromarketingNarrative {
  sectorId: BrasiliaSectorId;
  ageTrack: CitizenAgeTrack;
  raId: string;
  raDisplayLabel: string;
  neuroAngleName: string;
  heroKicker: string;
  heroHeadline: string;
  heroSubheadline: string;
  primaryCtaLabel: string;
  primaryCtaRoute: string;
  secondaryCtaLabel: string;
  secondaryCtaRoute: string;
  trustStripMicroProof: string;
  costOfInactionHook: string;
  valueEquation: ValueEquationItem[];
  neuroQuestions: [NeuroQuestion, NeuroQuestion, NeuroQuestion];
  methodBridges: Record<FptMethodStageId, SectionNarrativeBridge>;
  observatoryBridge: SectionNarrativeBridge;
  solutionBankBridge: SectionNarrativeBridge;
  marketplaceBridge: SectionNarrativeBridge;
  objectionBusters: [ObjectionBuster, ObjectionBuster, ObjectionBuster];
  closingConversionBanner: {
    headline: string;
    subcopy: string;
    primaryActionLabel: string;
    riskReversalNote: string;
  };
}

export type CopyCampaignChannel =
  | "landing"
  | "whatsapp-convite"
  | "oficio-executivo"
  | "campanha-interna";

export interface CustomNarrativeOverride {
  channel: CopyCampaignChannel;
  organizationName: string;
  heroHeadline: string;
  heroSubheadline: string;
  costOfInactionHook: string;
  primaryCtaLabel: string;
  sectionPitchSummary: string;
  campaignMessageReady: string;
  generatedByModel?: string;
}

/**
 * Gera a narrativa completa de neuromarketing e conversão ética para qualquer
 * combinação das 7 Personas (Cidadão Jovem, Cidadão Adulto/Família, Educação,
 * Empresas, Saúde, Governo, Sociedade Civil) × 35 RAs de Brasília-DF.
 */
export function buildSectorNeuromarketingNarrative(
  sectorId: BrasiliaSectorId,
  raId: string,
  ageTrack: CitizenAgeTrack = "adulto",
): SectorNeuromarketingNarrative {
  const sector = getSectorById(sectorId);
  const ra = getRaById(raId);
  const raDisplayLabel = `${ra.name} (${ra.romanCode})`;

  switch (sector.id) {
    case "cidadao":
      if (ageTrack === "jovem") {
        return {
          sectorId: "cidadao",
          ageTrack: "jovem",
          raId: ra.id,
          raDisplayLabel,
          neuroAngleName: "Clareza Emocional + Forças Pessoais + Ciência Real (Base Yale)",
          heroKicker: `Trilha Jovem (12–19 anos) · Psicologia Positiva & Ciência das Emoções · Brasília-DF`,
          heroHeadline:
            "Entenda suas emoções, descubra suas 24 forças pessoais e ganhe mais calma e foco na semana.",
          heroSubheadline:
            "Sem sermão nem teoria complicada: comece pelo curso Ciência do Bem-Estar para Jovens (5 módulos · base Yale) ou faça seu retrato gratuito de bem-estar em 4 minutos.",
          primaryCtaLabel: "Começar Curso para Jovens (Gratuito)",
          primaryCtaRoute: "/ciencia-do-bem-estar",
          secondaryCtaLabel: "Descobrir Minhas 24 Forças (5 min)",
          secondaryCtaRoute: "/strengths",
          trustStripMicroProof:
            "Base científica de Yale, Harvard e Stanford · 100% gratuito para jovens e estudantes de Brasília-DF · Sem jargão técnico",
          costOfInactionHook:
            "Carregar ansiedade de provas, excesso de telas e autocobrança sozinho rouba sono, concentração e o prazer de viver sua fase atual.",
          valueEquation: [
            {
              label: "Curso primário",
              value: "5 Módulos · Base Yale",
              detail: "Ciência do Bem-Estar para Jovens sobre foco, sono, redes sociais e amizades",
            },
            {
              label: "Autoconhecimento",
              value: "Bem-Estar + 24 Forças",
              detail: "Descubra como você está hoje e quais são seus talentos naturais de caráter",
            },
            {
              label: "Tempo por dia",
              value: "3 a 10 min no celular",
              detail: "Práticas rápidas antes de estudar, dormir ou conversar com amigos",
            },
            {
              label: "Acesso livre",
              value: "100% gratuito e privado",
              detail: "Sem cadastro obrigatório e com linguagem acolhedora",
            },
          ],
          neuroQuestions: [
            {
              question: "Por que a mente parece não desligar à noite mesmo quando o corpo está exausto?",
              insightAnswer:
                "Estímulos constantes de redes sociais e pressão por desempenho mantêm o sistema nervoso em alerta. Uma técnica simples de respiração de 2 minutos (validada em Stanford) reduz essa ativação rapidamente.",
              evidenceTag: "Balban et al., 2023 (Stanford)",
            },
            {
              question: "Qual a diferença entre psicologia positiva e 'positividade tóxica'?",
              insightAnswer:
                "Psicologia positiva nunca pede para você fingir que está tudo bem. Ela ensina como lidar com emoções difíceis com clareza e como usar suas 24 forças pessoais para construir dias mais leves.",
              evidenceTag: "Ciência do Bem-Estar · Base Yale",
            },
            {
              question: `Como sua região (${ra.name}) entra nessa jornada?`,
              insightAnswer: `Sua trilha foca primeiro em você. Além disso, ${ra.name} participa da mobilização territorial de bem-estar de Brasília-DF — você pode aproveitar parques locais e somar sua voz anônima quando quiser.`,
              evidenceTag: `Ecossistema Brasília-DF · ${ra.name}`,
            },
          ],
          methodBridges: {
            mensurar: {
              eyebrow: "01. Mensurar · 2 ferramentas simples para você se conhecer melhor",
              headline: "Veja como está seu bem-estar hoje e descubra suas 24 forças pessoais",
              subcopy:
                "Duas ferramentas rápidas e gratuitas, ancoradas em psicologia positiva e ciência das emoções — sem siglas difíceis nem julgamentos.",
              ctaLabel: "Fazer meu retrato em 4 min",
            },
            educar: {
              eyebrow: "02. Educar · Ciência do Bem-Estar para Jovens (5 Módulos)",
              headline: "Aprenda como seu cérebro e suas emoções funcionam em aulas de 10 minutos",
              subcopy:
                "Baseado no curso mais procurado da história de Yale, combinado com laboratório prático e apoio educativo 24h da Mentora AlegrIA.",
              ctaLabel: "Abrir Curso para Jovens",
            },
            transformar: {
              eyebrow: "03. Transformar · Micro-hábitos reais e Game da Felicidade",
              headline: "Troque a teoria por pequenos experimentos de 3 minutos na sua rotina",
              subcopy:
                "Combine pausas de respiração, rotina de sono mais leve e desafios positivos com amigos e família.",
              ctaLabel: "Testar prática de 2 min",
            },
            evoluir: {
              eyebrow: "04. Evoluir · Seu ritmo + Pulso de Brasília-DF",
              headline: `Acompanhe sua evolução pessoal e descubra atividades jovens em ${ra.name}`,
              subcopy:
                "Veja o que melhora na sua semana e conecte-se a parques, leituras rápidas e experiências gratuitas no DF.",
              ctaLabel: "Ver pulso da minha região",
            },
          },
          observatoryBridge: {
            eyebrow: "Sua Jornada Pessoal + Pulso Local no DF",
            headline: "Psicologia positiva na prática e o movimento de bem-estar na sua região",
            subcopy: `Primeiro você cuida da sua mente e das suas forças; ao mesmo tempo, acompanha como ${ra.name} se mobiliza pela felicidade em Brasília-DF.`,
            ctaLabel: "Ver minha trilha pessoal",
          },
          solutionBankBridge: {
            eyebrow: "Leituras Rápidas & Guias de Ciência das Emoções",
            headline: "Conteúdos curtos de 3 a 5 minutos sobre foco, amizades, sono e natureza",
            subcopy:
              "Filtrados automaticamente para o seu momento — sem burocracia corporativa, direto ao que funciona no dia a dia.",
            ctaLabel: "Explorar guias rápidos",
          },
          marketplaceBridge: {
            eyebrow: "Experiências & Programas Gratuitos em Brasília-DF",
            headline: "Cursos, desafios e círculos ao ar livre para jovens e famílias no DF",
            subcopy:
              "Atividades verificadas pelo Instituto Felicidade para Todos para você participar online ou nos parques de Brasília.",
            ctaLabel: "Ver atividades no DF",
          },
          objectionBusters: [
            {
              objection: "“Vai parecer aula chata ou sermão de adulto?”",
              reframe:
                "De jeito nenhum. Os 5 módulos foram desenhados no formato de experimentos práticos sobre redes sociais, sono, ansiedade e amizades — com linguagem direta e respeito à sua inteligência.",
              proofAnchor: "Base Yale · Linguagem contemporânea",
            },
            {
              objection: "“Não tenho tempo sobrando entre escola, cursinho e rotina.”",
              reframe:
                "Cada diagnóstico leva 4 minutos e as práticas duram de 2 a 10 minutos no celular. É justamente para devolver foco e tempo mental para os seus estudos.",
              proofAnchor: "Micro-blocos de 2 a 10 minutos",
            },
            {
              objection: "“Alguém vai ver o que eu respondi?”",
              reframe:
                "Você pode explorar os testes e módulos gratuitamente sem expor seus dados. Tudo é pensado para privacidade e respeito total.",
              proofAnchor: "Privacidade por design · LGPD",
            },
          ],
          closingConversionBanner: {
            headline: "Dê seu primeiro passo em 4 minutos — gratuito e no seu ritmo.",
            subcopy: `Receba seu roteiro de 30, 60 e 90 dias ou receba avisos dos círculos gratuitos e da mobilização de bem-estar em ${ra.name}.`,
            primaryActionLabel: "Receber Meu Roteiro Gratuito",
            riskReversalNote: "100% gratuito · Sem spam · Ciência das emoções sem complicação",
          },
        };
      }

      return {
        sectorId: "cidadao",
        ageTrack: "adulto",
        raId: ra.id,
        raDisplayLabel,
        neuroAngleName: "Autoconhecimento Científico + Módulo 1 de Introdução + Micro-Hábitos",
        heroKicker: `Cidadão, Família & 60+ · Psicologia Positiva & Ciência das Emoções · Brasília-DF`,
        heroHeadline:
          "Cuide do seu bem-estar com ciência real: descubra seu momento atual, suas 24 forças e comece pelo Módulo 1.",
        heroSubheadline:
          "Ancorado em psicologia positiva e ciência das emoções — sem siglas técnicas complicadas. Conheça o plano pedagógico no Módulo 1 livre e responda à pesquisa científica de bem-estar (3 min) para desbloquear todos os 7 eixos gratuitamente.",
        primaryCtaLabel: "Ver Plano & Começar Módulo 1 (Grátis)",
        primaryCtaRoute: "/ciencia-da-felicidade/curso",
        secondaryCtaLabel: "Descobrir Minhas 24 Forças (5 min)",
        secondaryCtaRoute: "/strengths",
        trustStripMicroProof:
          "Instituto Felicidade para Todos · 110.000+ pessoas pesquisadas · 100% gratuito para cidadãos começarem",
        costOfInactionHook:
          "Adiar o cuidado emocional na correria da semana cobra o preço em sono leve, impaciência com quem você ama e perda de sentido nas pequenas vitórias.",
        valueEquation: [
          {
            label: "Autoconhecimento",
            value: "Bem-Estar + 24 Forças",
            detail: "2 ferramentas gratuitas em linguagem humana para clareza imediata",
          },
          {
            label: "Curso primário",
            value: "Módulo 1 · Introdução",
            detail: "Aprenda psicologia positiva e ciência das emoções passo a passo",
          },
          {
            label: "Tempo necessário",
            value: "3 a 10 min por dia",
            detail: "Práticas de respiração, gratidão e vínculos que cabem na rotina real",
          },
          {
            label: "Sem barreiras",
            value: "Gratuito e sem cadastro",
            detail: "Experimente agora e sinta alívio concreto já no primeiro exercício",
          },
        ],
        neuroQuestions: [
          {
            question: "Por que tanta gente sente cansaço emocional mesmo quando o dia de trabalho termina?",
            insightAnswer:
              "Porque o cérebro permanece em estado de alerta contínuo. Micro-pausas fisiológicas de 2 minutos (como o Suspiro Fisiológico validado em Stanford) desaceleram esse alarme muito mais rápido do que rolar telas.",
            evidenceTag: "Balban et al., 2023 (Stanford)",
          },
          {
            question: "Por que começar pelo diagnóstico pessoal e pelas 24 forças antes da teoria?",
            insightAnswer:
              "A neuroaprendizagem mostra que aprendemos muito melhor quando conectamos a ciência à nossa própria vida. No Módulo 1 de Introdução à Ciência da Felicidade, você entende toda a base científica por trás do seu resultado.",
            evidenceTag: "Psicologia Positiva · Módulo 1 FPT",
          },
          {
            question: `Como a minha região (${ra.name}) participa do ecossistema Cidade Feliz?`,
            insightAnswer: `${ra.name} integra a mobilização territorial de Brasília-DF: além de cuidar da sua rotina pessoal, você pode participar anonimamente da pesquisa territorial FIB e conhecer escolas, empresas e parques promovendo bem-estar na sua região.`,
            evidenceTag: `Ecossistema Brasília-DF · ${ra.name}`,
          },
        ],
        methodBridges: {
          mensurar: {
            eyebrow: "01. Mensurar · Clareza em 4 minutos sem jargão técnico",
            headline: "Dois instrumentos simples para entender seu bem-estar e suas 24 forças pessoais",
            subcopy:
              "Em vez de tentar mudar tudo de uma vez, descubra exatamente onde um pequeno ajuste traz mais alívio — e quais forças naturais já jogam a seu favor.",
            ctaLabel: "Fazer meu Diagnóstico Agora",
          },
          educar: {
            eyebrow: "02. Educar · Módulo 1 de Introdução à Ciência da Felicidade",
            headline: "A psicologia positiva explicada com clareza para a sua vida e sua família",
            subcopy:
              "Comece pelo Módulo 1 de Introdução, explore 9 micro-práticas no Laboratório Científico e conte com a Mentora AlegrIA 24h.",
            ctaLabel: "Começar pelo Módulo 1",
          },
          transformar: {
            eyebrow: "03. Transformar · Micro-hábitos reais em 30, 60 e 90 dias",
            headline: "Do conhecimento à rotina leve em casa, na família e nos parques de Brasília",
            subcopy:
              "Una práticas de 3 minutos por dia, caminhadas na natureza e desafios leves do Game da Felicidade.",
            ctaLabel: "Abrir Laboratório Científico",
          },
          evoluir: {
            eyebrow: "04. Evoluir · Sua evolução contínua + Pulso da sua região",
            headline: `Acompanhe seus ganhos pessoais e conecte-se ao movimento de bem-estar em ${ra.name}`,
            subcopy:
              "Refaça seu retrato trimestralmente e descubra encontros nos parques, leituras curtas e iniciativas locais no DF.",
            ctaLabel: "Ver pulso da minha região",
          },
        },
        observatoryBridge: {
          eyebrow: "Sua Jornada Pessoal + Pulso Local no DF",
          headline: "Um passo a passo claro em psicologia positiva — conectado ao movimento da sua região",
          subcopy: `Primeiro você cuida da sua saúde emocional e das suas forças; ao lado, acompanha a mobilização de bem-estar e a pesquisa territorial em ${ra.name}.`,
          ctaLabel: "Explorar minha jornada",
        },
        solutionBankBridge: {
          eyebrow: "Guias Práticos de Psicologia Positiva & Bem-Estar",
          headline: "Leituras curtas e protocolos científicos para aplicar hoje em casa ou em família",
          subcopy:
            "Curadoria filtrada para cidadãos e famílias — sem jargão corporativo, direto ao que funciona na prática.",
          ctaLabel: "Ver guias práticos",
        },
        marketplaceBridge: {
          eyebrow: "Experiências & Formações para Cidadãos · Brasília-DF",
          headline: "Cursos, ferramentas gratuitas e círculos presenciais nos parques de Brasília-DF",
          subcopy:
            "Programas e encontros selecionados para o seu perfil pelo ecossistema do Instituto Felicidade para Todos.",
          ctaLabel: "Explorar experiências no DF",
        },
        objectionBusters: [
          {
            objection: "“Não tenho tempo na rotina corrida para fazer um curso longo.”",
            reframe:
              "Tudo foi desenhado para micro-vitórias de 3 a 10 minutos — o tempo de um café — gerando sensação real de alívio já na primeira semana.",
            proofAnchor: "Micro-práticas de 2 a 10 min · Acesso pelo celular",
          },
          {
            objection: "“Isso é mais um conteúdo genérico de autoajuda?”",
            reframe:
              "Não. Cada exercício nasce da psicologia positiva e da ciência das emoções (Yale, Harvard, Stanford) e respeita limites claros entre educação preventiva e atendimento clínico.",
            proofAnchor: "Base científica PAA v4.0",
          },
          {
            objection: "“Meus dados pessoais vão ficar expostos?”",
            reframe:
              "Você pode fazer o diagnóstico, mapear suas 24 forças e iniciar o Módulo 1 sem cadastro obrigatório, com proteção integral pela LGPD.",
            proofAnchor: "Privacidade por design · LGPD",
          },
        ],
        closingConversionBanner: {
          headline: "Comece hoje sua jornada pessoal de bem-estar em menos de 4 minutos.",
          subcopy: `Receba seu roteiro de 30, 60 e 90 dias e fique sabendo da pesquisa territorial e dos encontros gratuitos de bem-estar em ${ra.name}.`,
          primaryActionLabel: "Receber Meu Roteiro e Avisos da Minha RA",
          riskReversalNote: "100% gratuito para cidadãos · Sem cartão · Sem jargão técnico",
        },
      };

    case "educacao":
      return {
        sectorId: "educacao",
        ageTrack: "adulto",
        raId: ra.id,
        raDisplayLabel,
        neuroAngleName: "Alívio Docente + Desempenho Acadêmico Comprovado (+11pp CASEL)",
        heroKicker: `Educação & Escolas · ${raDisplayLabel} · Alinhado às 10 Competências BNCC`,
        heroHeadline: `Reduza a ansiedade escolar e eleve o engajamento das turmas em ${ra.name} com 10 minutos por semana.`,
        heroSubheadline:
          "Trilha validada em Yale (5 módulos), Estúdio Educador IA com 40 módulos prontos para aula e conformidade integral com a BNCC e LGPD Art. 14 — sem sobrecarregar o professor.",
        primaryCtaLabel: "Explorar Trilha Escolar + Estúdio IA",
        primaryCtaRoute: "/estudio-educador-ia",
        secondaryCtaLabel: "Ver Plano Piloto 30/60/90 Dias",
        secondaryCtaRoute: "#transformar-guia",
        trustStripMicroProof:
          "Meta-análise CASEL (424 estudos): +11 pontos percentis em desempenho · Proteção LGPD Art. 14 · Proponente: FPT",
        costOfInactionHook:
          "1 em cada 7 adolescentes convive com transtornos emocionais (OMS) — ignorar o clima socioemocional cobra o preço em indisciplina, evasão e exaustão docente.",
        valueEquation: [
          { label: "Ganho pedagógico", value: "+11 pontos percentis (CASEL)", detail: "Evidência em 424 estudos de aprendizagem socioemocional (Cipriano 2023)" },
          { label: "Alívio ao docente", value: "40 módulos prontos no Estúdio IA", detail: "Roteiros de 15 slides e dinâmicas prontas sem horas extras de preparo" },
          { label: "Encaixe na grade", value: "10 minutos por semana", detail: "Integra-se ao projeto de vida, tutoria ou abertura de aula" },
          { label: "Segurança jurídica", value: "BNCC + LGPD Art. 14", detail: "Fluxo próprio de consentimento parental e escopo educacional rigoroso" },
        ],
        neuroQuestions: [
          {
            question: `Por que alunos em ${ra.name} perdem foco e motivação mesmo com boa estrutura curricular?`,
            insightAnswer:
              "A neurociência da aprendizagem mostra que estresse crônico e insegurança emocional bloqueiam a memória de trabalho. Regular emoções e fortalecer pertencimento libera capacidade cognitiva para aprender mais.",
            evidenceTag: "Cipriano et al., 2023 · CASEL",
          },
          {
            question: "Como implementar educação socioemocional sem dar ainda mais trabalho aos professores?",
            insightAnswer:
              "O Estúdio Educador IA entrega 40 módulos já validados cientificamente com dinâmicas de 10 minutos, perguntas norteadoras e materiais prontos para envolver as famílias.",
            evidenceTag: "Estúdio Educador IA · 40 Módulos RAG",
          },
          {
            question: "O programa atende oficialmente às exigências da BNCC e da proteção de menores?",
            insightAnswer:
              "Sim. Cada trilha mapeia diretamente as Competências 8, 9 e 10 da BNCC e separa experimentação pedagógica aberta de dados protegidos pelo Art. 14 da LGPD.",
            evidenceTag: "BNCC MEC · LGPD Art. 14",
          },
        ],
        methodBridges: {
          mensurar: {
            eyebrow: "01. Mensurar · Clima escolar sem achismo",
            headline: `Mapeie o bem-estar de professores e turmas em ${ra.name} com segurança`,
            subcopy: "Crie uma linha de base clara antes de iniciar o piloto e acompanhe o progresso socioemocional ao longo do semestre.",
            ctaLabel: "Ver ferramentas de diagnóstico escolar",
          },
          educar: {
            eyebrow: "02. Educar · Ciência do Bem-Estar (Yale) + 40 Módulos",
            headline: "Aulas envolventes que adolescentes respeitam — zero discurso moralista",
            subcopy: "Os estudantes testam experimentos reais sobre atenção, redes sociais, sono, propósito e amizades com linguagem contemporânea.",
            ctaLabel: "Conhecer Ciência do Bem-Estar para Jovens",
          },
          transformar: {
            eyebrow: "03. Transformar · Implantação sem atrito em 30/60/90 dias",
            headline: `Roteiro pronto para rodar o piloto escolar em ${ra.name}`,
            subcopy: "Da sensibilização docente à culminância com famílias via Game da Felicidade — tudo organizado passo a passo.",
            ctaLabel: "Abrir Guia Escolar 30/60/90",
          },
          evoluir: {
            eyebrow: "04. Evoluir · Evidência BNCC e ODS 4 para a gestão da rede",
            headline: "Documente ganhos reais de clima escolar para direção, famílias e secretaria",
            subcopy: "Conecte sua escola ao Observatório Brasília-DF e receba relatórios claros de impacto educacional.",
            ctaLabel: "Ver matriz BNCC & ODS 4",
          },
        },
        observatoryBridge: {
          eyebrow: "Observatório Educacional & Territorial · DF",
          headline: `Como escolas de ${ra.name} fortalecem os indicadores de educação e juventude no DF`,
          subcopy: "Alinhamento direto entre clima escolar, BNCC, ODS 4 e os 9 domínios da Felicidade Interna Bruta.",
          ctaLabel: "Ver alinhamento BNCC & ISO",
        },
        solutionBankBridge: {
          eyebrow: "Banco de Soluções para Educadores",
          headline: "Roteiros de 10 minutos, evidências CASEL e materiais prontos para sala de aula",
          subcopy: "Recursos validados para apresentar ao conselho pedagógico, engajar pais e proteger a saúde emocional dos docentes.",
          ctaLabel: "Filtrar conteúdos de educação",
        },
        marketplaceBridge: {
          eyebrow: "Marketplace Educacional · Brasília-DF",
          headline: "Formação docente, piloto gratuito e gamificação escolar em Brasília-DF",
          subcopy: "Ative programas prontos para escolas públicas, particulares e instituições de ensino superior do Distrito Federal.",
          ctaLabel: "Ver programas para escolas",
        },
        objectionBusters: [
          {
            objection: "“Nossa grade curricular já está lotada, não cabe mais uma disciplina.”",
            reframe: "O método foi criado para micro-intervenções de 10 minutos integradas a aulas existentes, Projeto de Vida ou tutoria — aumentando o rendimento das demais matérias.",
            proofAnchor: "CASEL (+11pp acadêmicos) · Micro-blocos de 10 min",
          },
          {
            objection: "“Os professores já estão sobrecarregados para criar material novo.”",
            reframe: "O Estúdio Educador IA já traz 40 módulos prontos, slides estruturados e dinâmicas testadas. Além disso, começa cuidando primeiro do bem-estar do próprio docente.",
            proofAnchor: "Estúdio Educador IA · 40 Módulos Prontos",
          },
          {
            objection: "“Como lidar com a privacidade de estudantes menores de idade?”",
            reframe: "A plataforma respeita rigorosamente o Art. 14 da LGPD, permitindo uso pedagógico demonstrativo sem coleta de PII e consentimento estruturado de responsáveis.",
            proofAnchor: "Conformidade LGPD Art. 14",
          },
        ],
        closingConversionBanner: {
          headline: `Leve um piloto gratuito de Ciência do Bem-Estar para sua escola em ${ra.name}.`,
          subcopy: "Comece com 2 turmas em 30 dias, apoie seus docentes e documente resultados reais alinhados à BNCC.",
          primaryActionLabel: "Ativar Piloto Escolar em Brasília-DF",
          riskReversalNote: "Piloto inicial sem custo · Alinhado à BNCC e LGPD Art. 14",
        },
      };

    case "empresas":
      return {
        sectorId: "empresas",
        ageTrack: "adulto",
        raId: ra.id,
        raDisplayLabel,
        neuroAngleName: "Blindagem Legal NR-1 + Redução de Absenteísmo & ROI de Vitalidade",
        heroKicker: `Empresas & NR-1 · ${raDisplayLabel} · Portaria MTE nº 1.419/2024 + ISO 45003`,
        heroHeadline: `Transforme a obrigação da NR\u20111 psicossocial em vantagem competitiva e produtividade real em ${ra.name}.`,
        heroSubheadline:
          "Integre COPSOQ-II / VitalOS™, pesquisa FIB-T (32 perguntas + FIBia) e plano de ação auditável no GRO/PGR — reduzindo afastamentos e fortalecendo a cultura com a sua própria marca.",
        primaryCtaLabel: "Abrir Hub NR-1 & VitalOS™ Agora",
        primaryCtaRoute: "/playbook-nr1",
        secondaryCtaLabel: "Ver Roadmap NR-1 · 30/60/90 Dias",
        secondaryCtaRoute: "#transformar-guia",
        trustStripMicroProof:
          "700+ organizações já confiaram no Instituto FPT · 472 mil+ afastamentos mentais no Brasil (MPS/INSS 2024) · Conformidade NR-1 & ISO 45003",
        costOfInactionHook:
          "Cada afastamento por ansiedade ou burnout custa rotatividade, perda de produtividade, passivo trabalhista e autuação no PGR — agir de forma reativa custa muito mais caro.",
        valueEquation: [
          { label: "Segurança jurídica", value: "Inventário NR-1 + ISO 45003", detail: "Documentação auditável pronta para compor o GRO/PGR da empresa" },
          { label: "Retorno operacional", value: "US$ 4 para cada US$ 1 (OMS)", detail: "Evidência global + aumento de até 13% em produtividade de campo (Bellet 2024)" },
          { label: "Velocidade de entrega", value: "Diagnóstico pronto em 30 dias", detail: "Aplicação k-anônima via COPSOQ-II / VitalOS™ + FIB-T com FIBia" },
          { label: "Marca & ESG local", value: "Portal com a Sua Marca + ISO 26000", detail: "Sua logomarca nos PDFs e impacto social direto nas escolas do DF" },
        ],
        neuroQuestions: [
          {
            question: `Sua operação em ${ra.name} já possui evidência documentada de gestão psicossocial no PGR?`,
            insightAnswer:
              "Com a atualização da NR-1 (Portaria MTE nº 1.419/2024), riscos psicossociais deixaram de ser opcionais. O VitalOS™ e o Playbook NR-1 estruturam coleta k-anônima, matriz de severidade e plano de ação rastreável.",
            evidenceTag: "Portaria MTE 1.419/2024 · NR-1",
          },
          {
            question: "Por que palestras isoladas de bem-estar não reduzem turnover nem burnout?",
            insightAnswer:
              "O estudo de Fleming (2024, Oxford) mostrou que ações puramente individuais falham quando a organização do trabalho permanece estressora. Nossa metodologia une diagnóstico estrutural (FIB-T + COPSOQ-II) e capacitação de lideranças.",
            evidenceTag: "Fleming, 2024 (Oxford) · ISO 45003",
          },
          {
            question: "Como usar o investimento obrigatório em NR-1 para gerar reputação ESG em Brasília-DF?",
            insightAnswer:
              "Ao estender gratuitamente o acesso das trilhas educativas às famílias dos colaboradores ou apadrinhar escolas da sua RA, sua empresa cumpre a NR-1 e demonstra impacto social real (ISO 26000 / ODS 3 e 8).",
            evidenceTag: "ISO 26000 · ODS 3 & 8",
          },
        ],
        methodBridges: {
          mensurar: {
            eyebrow: "01. Mensurar · Auditoria Psicossocial k-Anônima",
            headline: `Identifique riscos psicossociais ocultos na sua operação em ${ra.name} antes que virem afastamento`,
            subcopy: "Combine COPSOQ-II / VitalOS™ com FIB-T (32 perguntas + FIBia) para ter visão legal e cultural em um único ciclo.",
            ctaLabel: "Abrir diagnóstico NR-1 / VitalOS™",
          },
          educar: {
            eyebrow: "02. Educar · Liderança Saudável & Segurança Psicológica",
            headline: "Prepare gestores para reduzir sobrecarga e elevar engajamento sem perder ritmo",
            subcopy: "Eixo 6 da Formação em Ciência da Felicidade + micro-práticas de 5 minutos para equipes e lideranças.",
            ctaLabel: "Explorar Eixo 6 · Trabalho & NR-1",
          },
          transformar: {
            eyebrow: "03. Transformar · Plano de Ação PGR em 30/60/90 dias",
            headline: `Cronograma executivo para deixar sua empresa em ${ra.name} 100% em dia com a NR-1`,
            subcopy: "Ações concretas de governança, PGR, Portal com a Sua Marca e engajamento de equipes sem travar a operação.",
            ctaLabel: "Ver plano corporativo 30/60/90",
          },
          evoluir: {
            eyebrow: "04. Evoluir · Governança Contínua & Selo ESG Brasília-DF",
            headline: "Acompanhe indicadores trimestrais de vitalidade e posicione sua marca como referência",
            subcopy: "Relatórios contínuos de eficácia para diretoria, auditorias trabalhistas e prestação de contas ESG.",
            ctaLabel: "Ver normas ISO 45003 & 26000",
          },
        },
        observatoryBridge: {
          eyebrow: "Governança Corporativa & Territorial · DF",
          headline: `Alinhamento completo entre NR-1, ISO 45003, ISO 26000 e o ecossistema produtivo de ${ra.name}`,
          subcopy: "Transforme conformidade regulatória em indicador estratégico de diretoria e responsabilidade social territorial.",
          ctaLabel: "Consultar matriz de conformidade",
        },
        solutionBankBridge: {
          eyebrow: "Banco de Soluções Corporativas & Tendências",
          headline: "Playbooks NR-1, pesquisas Oxford/OMS e guias práticos para RH e SST",
          subcopy: "Argumentos técnicos e evidências prontas para apresentar ao board, jurídico e SESMT.",
          ctaLabel: "Filtrar materiais NR-1 & RH",
        },
        marketplaceBridge: {
          eyebrow: "Marketplace Corporativo · Brasília-DF",
          headline: "VitalOS™, FIB-T, Portal com a Sua Marca e oficinas in-company para empresas do DF",
          subcopy: "Contrate módulos sob medida com o time oficial do Instituto Felicidade para Todos em Brasília.",
          ctaLabel: "Solicitar proposta corporativa",
        },
        objectionBusters: [
          {
            objection: "“Já temos clínica de medicina do trabalho — por que precisamos do VitalOS™ / FIB-T?”",
            reframe: "Exames ocupacionais detectam o adoecimento depois que ele ocorre. A NR-1 exige prevenção primária dos fatores psicossociais na organização do trabalho — exatamente o que o COPSOQ-II + FIB-T entregam.",
            proofAnchor: "NR-1 GRO/PGR · Prevenção Primária",
          },
          {
            objection: "“Os colaboradores terão medo de responder com sinceridade.”",
            reframe: "O protocolo utiliza anonimato k-anônimo (agregação mínima por grupo) e experiência acolhedora com a FIBia, elevando drasticamente a confiança e a taxa de resposta.",
            proofAnchor: "Sigilo k-anônimo · LGPD",
          },
          {
            objection: "“Implantar isso vai exigir meses e parar a operação.”",
            reframe: "O levantamento leva 7 minutos por pessoa e em 30 dias sua empresa já possui o inventário inicial estruturado e o plano de ação pronto para o PGR.",
            proofAnchor: "Entrega de linha de base em 30 dias",
          },
        ],
        closingConversionBanner: {
          headline: `Coloque sua empresa em ${ra.name} na vanguarda da NR-1 e da vitalidade organizacional.`,
          subcopy: "Agende uma conversa direta com a equipe em Brasília-DF ou teste agora mesmo o Playbook NR-1 e o Portal com a Sua Marca.",
          primaryActionLabel: "Solicitar Diagnóstico NR-1 / VitalOS™",
          riskReversalNote: "Demonstração executiva gratuita · Equipe presencial em Brasília-DF",
        },
      };

    case "saude":
      return {
        sectorId: "saude",
        ageTrack: "adulto",
        raId: ra.id,
        raDisplayLabel,
        neuroAngleName: "Cuidado com Quem Cuida + Prevenção Primária Baseada em Evidência",
        heroKicker: `Saúde & Hospitais · ${raDisplayLabel} · ISO 45003 + Prevenção Primária`,
        heroHeadline: `Proteja quem cuida da saúde em ${ra.name} com protocolos curtos de prevenção ao burnout.`,
        heroSubheadline:
          "Combine diagnóstico k-anônimo de carga psicossocial (VitalOS™ / COPSOQ-II), práticas de regulação fisiológica de 2 minutos entre plantões e educação preventiva com rigor científico.",
        primaryCtaLabel: "Explorar Protocolos para Saúde",
        primaryCtaRoute: "/ciencia-da-felicidade/lab/respiracao",
        secondaryCtaLabel: "Ver Plano Hospitalar 30/60/90 Dias",
        secondaryCtaRoute: "#transformar-guia",
        trustStripMicroProof:
          "Retorno de US$ 4 para US$ 1 em saúde mental preventiva (OMS) · Escopo educacional separado do atendimento clínico (CVV 188 / RAPS)",
        costOfInactionHook:
          "Equipes assistenciais exaustas aumentam afastamentos, rotatividade de enfermagem e sobrecarga em prontos-socorros — cuidar da equipe é segurança do paciente.",
        valueEquation: [
          { label: "Proteção da equipe", value: "Mapeamento k-anônimo por setor", detail: "Identifica sobrecarga assistencial antes de virar afastamento longo" },
          { label: "Uso entre plantões", value: "Protocolos de 2 minutos", detail: "Suspiro Fisiológico (Balban 2023) e rotulagem emocional 2D" },
          { label: "Rigor científico", value: "Evidência N1/N2 · Zero neuromitos", detail: "Respeito absoluto à fronteira entre educação em bem-estar e clínica" },
          { label: "Conformidade NR-1", value: "GRO/PGR + ISO 45003", detail: "Atende às novas exigências para hospitais, clínicas e redes de saúde" },
        ],
        neuroQuestions: [
          {
            question: `Como reduzir o esgotamento de profissionais em ${ra.name} sem tirar a equipe da assistência?`,
            insightAnswer:
              "Intervenções breves de 2 minutos com validação clínica (como respiração cíclica prolongada) aliadas ao redesenho de gargalos detectados no diagnóstico k-anônimo protegem a equipe no próprio turno.",
            evidenceTag: "Balban et al., 2023 · ISO 45003",
          },
          {
            question: "A plataforma substitui psicoterapia, psiquiatria ou a rede RAPS/CAPS?",
            insightAnswer:
              "Jamais. Nossa arquitetura aplica um guardrail rigoroso (PAA v4.0): atua exclusivamente em educação preventiva e clima organizacional, direcionando qualquer sinal de crise imediatamente para CVV 188, SAMU 192 e RAPS.",
            evidenceTag: "Guardrail Clínico PAA v4.0",
          },
          {
            question: "Como engajar pacientes e famílias na prevenção primária fora do consultório?",
            insightAnswer:
              "Unidades de saúde podem compartilhar o acesso gratuito ao Diagnóstico de Bem-Estar e às práticas de sono, biofilia e vínculos sociais como complemento educativo à promoção da saúde.",
            evidenceTag: "OMS · ODS 3 Saúde e Bem-Estar",
          },
        ],
        methodBridges: {
          mensurar: {
            eyebrow: "01. Mensurar · Diagnóstico de Carga Psicossocial",
            headline: `Visualize os pontos de pressão das equipes de saúde em ${ra.name} com sigilo total`,
            subcopy: "COPSOQ-II / VitalOS™ e FIB-T permitem agir de forma cirúrgica por ala, turno ou unidade.",
            ctaLabel: "Conhecer diagnóstico para saúde",
          },
          educar: {
            eyebrow: "02. Educar · Ciência Real Sem Neuromitos",
            headline: "Ferramentas de regulação fisiológica de 2 minutos e formação baseada em evidências",
            subcopy: "Conteúdo revisado com precisão científica que conquista o respeito de médicos, enfermeiros e psicólogos.",
            ctaLabel: "Testar Respiração Consciente (2 min)",
          },
          transformar: {
            eyebrow: "03. Transformar · Cultura de Cuidado em 30/60/90 dias",
            headline: `Implantação progressiva de bem-estar assistencial em ${ra.name}`,
            subcopy: "Da linha de base k-anônima às rodas de segurança psicológica e conformidade NR-1 / ISO 45003.",
            ctaLabel: "Ver plano 30/60/90 para saúde",
          },
          evoluir: {
            eyebrow: "04. Evoluir · Indicadores de Retenção e Prevenção",
            headline: "Acompanhe a evolução da vitalidade das equipes e a redução de afastamentos evitáveis",
            subcopy: "Relatórios periódicos integráveis à gestão hospitalar e ao Observatório de Bem-Estar do DF.",
            ctaLabel: "Ver padrões ISO 45003 & ODS 3",
          },
        },
        observatoryBridge: {
          eyebrow: "Observatório de Saúde & Bem-Estar · DF",
          headline: `Integrando prevenção primária de ${ra.name} aos indicadores de qualidade de vida do DF`,
          subcopy: "Conexão transparente entre saúde emocional, biofilia urbana e gestão psicossocial nas unidades de atendimento.",
          ctaLabel: "Ver matriz ODS 3 & ISO 45003",
        },
        solutionBankBridge: {
          eyebrow: "Banco de Protocolos & Evidências em Saúde",
          headline: "Estudos revisados por pares, respiração fisiológica e prevenção de burnout",
          subcopy: "Curadoria objetiva para gestores clínicos, núcleos de qualidade e equipes multiprofissionais.",
          ctaLabel: "Explorar protocolos de saúde",
        },
        marketplaceBridge: {
          eyebrow: "Marketplace de Bem-Estar · Saúde DF",
          headline: "VitalOS™ hospitalar, oficinas de segurança psicológica e círculos preventivos no DF",
          subcopy: "Soluções prontas para clínicas, hospitais privados, operadoras e unidades públicas do Distrito Federal.",
          ctaLabel: "Ver soluções para unidades de saúde",
        },
        objectionBusters: [
          {
            objection: "“Profissionais de saúde são céticos quanto a plataformas de felicidade.”",
            reframe: "Por isso eliminamos qualquer chavão motivacional: toda recomendação explicita nível de evidência, autor, ano e limitações metodológicas (PAA v4.0).",
            proofAnchor: "Base N1/N2 · Sem neuromitos",
          },
          {
            objection: "“Não podemos misturar educação em bem-estar com acolhimento de crise.”",
            reframe: "A separação é estrutural: a plataforma educa e previne, mantendo encaminhamento prioritário e visível para RAPS, CAPS, SAMU 192 e CVV 188.",
            proofAnchor: "Protocolo de Segurança Clínica",
          },
          {
            objection: "“A rotina de plantões inviabiliza treinamentos presenciais longos.”",
            reframe: "As micro-práticas duram 2 a 5 minutos pelo celular e o diagnóstico k-anônimo leva apenas 7 minutos, adaptando-se a qualquer escala.",
            proofAnchor: "Micro-intervenções assíncronas",
          },
        ],
        closingConversionBanner: {
          headline: `Fortaleça a vitalidade da sua equipe de saúde em ${ra.name} com evidência real.`,
          subcopy: "Estruture a prevenção psicossocial NR-1/ISO 45003 e entregue ferramentas práticas para quem cuida da população todos os dias.",
          primaryActionLabel: "Solicitar Piloto para Unidade de Saúde",
          riskReversalNote: "Rigor científico PAA v4.0 · Sigilo k-anônimo · Equipe em Brasília-DF",
        },
      };

    case "governo":
      return {
        sectorId: "governo",
        ageTrack: "adulto",
        raId: ra.id,
        raDisplayLabel,
        neuroAngleName: "Governança por Evidência (ISO 37120/37122/37123) + Legado Cívico Mensurável",
        heroKicker: `Governo & Gestão Pública · ${raDisplayLabel} · ISO 37120 · 37122 · 37123 + FIB-DF`,
        heroHeadline: `Transforme ${ra.name} em referência de gestão pública baseada em evidências de bem-estar no DF.`,
        heroSubheadline:
          "Plataforma GovTech no padrão global (OpenGov, Zencity e GoVocal) com a metodologia do Recorde Mundial FIB (219+ municípios): meça os 9 domínios por RA, capacite servidores e escolas e preste contas com transparência.",
        primaryCtaLabel: "Personalizar Portal com a Sua Marca",
        primaryCtaRoute: "/cidade-feliz-studio",
        secondaryCtaLabel: "Ver Plano de Governo 30/60/90 Dias",
        secondaryCtaRoute: "#transformar-guia",
        trustStripMicroProof:
          "Recorde Mundial FIB: 110.000+ pessoas pesquisadas · 219+ municípios mapeados · Sede no Impact HUB Brasília",
        costOfInactionHook:
          "Políticas públicas desenhadas sem escuta territorial contínua desperdiçam orçamento em ações isoladas enquanto a demanda por saúde mental e evasão escolar cresce silenciosamente.",
        valueEquation: [
          { label: "Decisão baseada em dados", value: "9 Domínios FIB por RA", detail: "Leitura territorial transparente inspirada na 1ª Pesquisa FIB do DF" },
          { label: "Reconhecimento global", value: "ISO 37120 / 37122 / 37123", detail: "Alinhamento direto a normas de cidades sustentáveis, inteligentes e resilientes" },
          { label: "Implantação sem burocracia", value: "Portal com a Sua Marca em dias", detail: "Personalização imediata com brasão/cores oficiais e dossiês PDF" },
          { label: "Sustentabilidade fiscal", value: "Parceria escola + empresas NR-1", detail: "Ecossistema multiplicador que engaja iniciativa privada via ESG local" },
        ],
        neuroQuestions: [
          {
            question: `Como saber quais investimentos públicos realmente elevam a qualidade de vida em ${ra.name}?`,
            insightAnswer:
              "Cruzar a Pesquisa FIB-Cidades DF (9 domínios) com indicadores das normas ISO 37120/37122/37123 permite priorizar saúde, educação, mobilidade e convivência com base na percepção real da população.",
            evidenceTag: "ISO 37120 · 1ª Pesquisa FIB-DF",
          },
          {
            question: "Como ativar resultados visíveis para o cidadão já nos primeiros 90 dias de gestão?",
            insightAnswer:
              "Nos primeiros 30 dias inicia-se a escuta territorial e o portal com identidade oficial; em 60 dias escolas e servidores já estão em formação; em 90 dias publica-se o Relatório Territorial de Bem-Estar.",
            evidenceTag: "Método FPT · 30/60/90 Dias",
          },
          {
            question: "Qual a solidez jurídica e institucional desta metodologia para órgãos públicos?",
            insightAnswer:
              "O Instituto Felicidade para Todos detém o Recorde Mundial de aplicação FIB (219+ municípios e 110.000+ pesquisados), opera em total conformidade com a LGPD e fundamenta suas políticas na CF/88 e na Resolução ONU 65/309.",
            evidenceTag: "CF/88 · ONU 65/309 · Recorde FIB",
          },
        ],
        methodBridges: {
          mensurar: {
            eyebrow: "01. Mensurar · Inteligência Territorial por RA",
            headline: `Escuta científica contínua em ${ra.name} nos 9 Domínios FIB e indicadores ISO`,
            subcopy: "Integre diagnóstico cidadão (FIB-Cidades DF) com saúde organizacional dos servidores públicos (FIB-T e NR-1).",
            ctaLabel: "Explorar as 4 ferramentas de mensuração",
          },
          educar: {
            eyebrow: "02. Educar · Rede Escolar e Servidores Públicos",
            headline: "Capacitação em escala com 35 módulos científicos e Estúdio Educador IA",
            subcopy: "Apoie professores da rede pública, gestores de UBS e servidores de atendimento com micro-formação aplicável.",
            ctaLabel: "Ver Eixo 5 · Políticas Públicas",
          },
          transformar: {
            eyebrow: "03. Transformar · Execução Intersetorial 30/60/90 Dias",
            headline: `Plano operacional pronto para a Administração Regional e Secretarias em ${ra.name}`,
            subcopy: "Articule educação, saúde, esporte e setor produtivo local em um único painel com identidade oficial.",
            ctaLabel: "Abrir Guia Público 30/60/90",
          },
          evoluir: {
            eyebrow: "04. Evoluir · Observatório Público & Prestação de Contas",
            headline: "Transparência territorial contínua para orientar o PPA, a LDO e certificações",
            subcopy: "Acompanhe a evolução de cada RA ao longo dos ciclos e compartilhe resultados reais com a sociedade.",
            ctaLabel: "Abrir Observatório Brasília-DF",
          },
        },
        observatoryBridge: {
          eyebrow: "Observatório Territorial · Padrão OpenGov / Zencity / ISO",
          headline: `Painel de Governança e Certificações Sociais para ${ra.name} e as 35 RAs do DF`,
          subcopy: "Estrutura pronta para consolidar a 1ª Pesquisa FIB do DF, metas ODS e indicadores ISO 37120, 37122 e 37123.",
          ctaLabel: "Inspecionar Matriz de Normas",
        },
        solutionBankBridge: {
          eyebrow: "Banco de Soluções & Benchmarks GovTech",
          headline: "Políticas públicas de bem-estar, Wellbeing Budget e metodologias validadas",
          subcopy: "Notas técnicas e referências internacionais prontas para embasar projetos, termos de cooperação e editais.",
          ctaLabel: "Acessar notas técnicas",
        },
        marketplaceBridge: {
          eyebrow: "Marketplace Institucional · Brasília-DF",
          headline: "Implantação FIB-DF, Portal com a Sua Marca e formação de redes públicas",
          subcopy: "Soluções técnicas modulares ofertadas diretamente a partir do Impact HUB Brasília.",
          ctaLabel: "Solicitar apresentação ao gabinete",
        },
        objectionBusters: [
          {
            objection: "“Como justificar tecnicamente uma política de bem-estar diante de órgãos de controle?”",
            reframe: "O programa ancora-se em indicadores objetivos (ISO 37120/37122/37123, BNCC, NR-1 e 17 ODS) e na experiência comprovada em mais de 219 municípios brasileiros.",
            proofAnchor: "ISO 37120/37122/37123 · 219+ Municípios",
          },
          {
            objection: "“O orçamento público está apertado para grandes contratos de tecnologia.”",
            reframe: "A arquitetura permite iniciar por uma RA ou secretaria piloto e alavancar correalização com empresas locais interessadas em contrapartidas ESG e NR-1.",
            proofAnchor: "Modelo escalável por piloto + ESG",
          },
          {
            objection: "“Os dados precisam respeitar rigorosamente a LGPD e não inventar índices.”",
            reframe: "Todos os painéis operam com dados agregados anonimizados e Protocolo Anti-Alucinação (PAA v4.0), distinguindo claramente o que já é público do que entra na Fase 1.",
            proofAnchor: "PAA v4.0 + LGPD",
          },
        ],
        closingConversionBanner: {
          headline: `Agende uma demonstração executiva do Portal Cidade Feliz para ${ra.name} e o DF.`,
          subcopy: "Converse diretamente com a diretoria do Instituto Felicidade para Todos em Brasília e receba o dossiê técnico completo.",
          primaryActionLabel: "Falar com a Diretoria FPT em Brasília",
          riskReversalNote: "Atendimento presencial no Impact HUB Brasília ou videoconferência · Dossiê PDF incluído",
        },
      };

    case "sociedade-civil":
      return {
        sectorId: "sociedade-civil",
        ageTrack: "adulto",
        raId: ra.id,
        raDisplayLabel,
        neuroAngleName: "Impacto Social Auditável (17 ODS + FIB) para Multiplicar Captação e Mobilização",
        heroKicker: `Sociedade Civil & ONGs · ${raDisplayLabel} · 17 ODS + ISO 26000 + FIB`,
        heroHeadline: `Transforme o trabalho comunitário em ${ra.name} em impacto social mensurável e pronto para editais.`,
        heroSubheadline:
          "Meça a evolução do bem-estar da sua comunidade antes e depois de cada projeto, capacite voluntários gratuitamente e conecte sua organização a empresas patrocinadoras pelo Marketplace de Brasília-DF.",
        primaryCtaLabel: "Ver Guia de Impacto 30/60/90 Dias",
        primaryCtaRoute: "#transformar-guia",
        secondaryCtaLabel: "Explorar Formação ODS & FIB",
        secondaryCtaRoute: "/ciencia-da-felicidade/eixo-2",
        trustStripMicroProof:
          "1.300+ projetos ODS apoiados pelo Instituto FPT · Metodologia FIB reconhecida · Conexão direta com rede ESG do DF",
        costOfInactionHook:
          "Projetos sociais transformadores perdem editais, emendas e patrocínios privados quando não conseguem apresentar indicadores científicos de evolução comunitária.",
        valueEquation: [
          { label: "Força em editais", value: "Relatório Antes × Depois (ODS/FIB)", detail: "Evidência estruturada que eleva a credibilidade junto a financiadores" },
          { label: "Mobilização local", value: "Game da Felicidade + Missões", detail: "Engaja jovens, famílias e voluntários em desafios positivos no bairro" },
          { label: "Formação gratuita", value: "35 módulos em 7 Eixos", detail: "Qualificação contínua de lideranças comunitárias sem custo inicial" },
          { label: "Conexão de rede", value: "Vitrine no Marketplace DF", detail: "Ponte direta entre OSCs locais e empresas buscando impacto ISO 26000" },
        ],
        neuroQuestions: [
          {
            question: `Como comprovar o impacto emocional e social do seu projeto em ${ra.name} para parceiros?`,
            insightAnswer:
              "Aplicando o Diagnóstico Científico de Bem-Estar no dia 1 e após 90 dias, sua organização gera um comparativo transparente vinculado aos ODS 3, 4, 11 e 17 e aos 9 domínios FIB.",
            evidenceTag: "17 ODS · ISO 26000 · FIB",
          },
          {
            question: "Como manter voluntários e moradores engajados depois do primeiro evento?",
            insightAnswer:
              "O Game da Felicidade e as Missões do Bem criam micro-compromissos semanais colaborativos, transformando participantes pontuais em multiplicadores ativos do território.",
            evidenceTag: "Game da Felicidade · WHR 2025",
          },
          {
            question: "Pequenos coletivos e associações de bairro também podem aderir?",
            insightAnswer:
              "Sim. O ecossistema foi criado para democratizar a ciência da felicidade desde pequenos coletivos comunitários até grandes fundações atuantes no Distrito Federal.",
            evidenceTag: "Acesso Democrático FPT",
          },
        ],
        methodBridges: {
          mensurar: {
            eyebrow: "01. Mensurar · Linha de Base Comunitária",
            headline: `Documente o ponto de partida das famílias e jovens atendidos em ${ra.name}`,
            subcopy: "Use ferramentas simples pelo celular para criar indicadores confiáveis de bem-estar comunitário.",
            ctaLabel: "Conhecer ferramentas de mensuração",
          },
          educar: {
            eyebrow: "02. Educar · Lideranças & Multiplicadores",
            headline: "Forme voluntários e educadores sociais na Ciência da Felicidade e ODS",
            subcopy: "Acesso aberto aos 7 Eixos, práticas de escuta ativa e kits de facilitação comunitária.",
            ctaLabel: "Explorar Eixo 2 · ODS & FIB",
          },
          transformar: {
            eyebrow: "03. Transformar · Mobilização Viva em 30/60/90 Dias",
            headline: `Roteiro prático para multiplicar impacto social em ${ra.name}`,
            subcopy: "Ative encontros presenciais, desafios do Game da Felicidade e relatórios claros para sua comunidade.",
            ctaLabel: "Abrir Guia Social 30/60/90",
          },
          evoluir: {
            eyebrow: "04. Evoluir · Visibilidade & Parcerias Sustentáveis",
            headline: "Conecte sua organização ao Observatório DF e ao Marketplace de Bem-Estar",
            subcopy: "Mostre resultados reais para empresas ESG, fundações e políticas públicas do Distrito Federal.",
            ctaLabel: "Cadastrar iniciativa parceira",
          },
        },
        observatoryBridge: {
          eyebrow: "Observatório Social & Territorial · DF",
          headline: `Como o terceiro setor em ${ra.name} acelera os 17 ODS e a vitalidade comunitária`,
          subcopy: "Mapeamento claro das normas sociais e métricas que fortalecem a prestação de contas da sociedade civil.",
          ctaLabel: "Ver alinhamento ODS & ISO 26000",
        },
        solutionBankBridge: {
          eyebrow: "Banco de Soluções para Projetos Sociais",
          headline: "Metodologias FIB, gamificação cívica e referências para captação de recursos",
          subcopy: "Conteúdos prontos para qualificar projetos, oficinas comunitárias e propostas em editais.",
          ctaLabel: "Explorar soluções sociais",
        },
        marketplaceBridge: {
          eyebrow: "Marketplace Social · Brasília-DF",
          headline: "Conecte sua organização à rede de bem-estar individual e social do DF",
          subcopy: "Participe como parceiro credenciado ou integre oficinas e trilhas gratuitas às ações da sua OSC.",
          ctaLabel: "Quero ser parceiro do Marketplace",
        },
        objectionBusters: [
          {
            objection: "“Nossa equipe é enxuta e não temos analistas de dados.”",
            reframe: "O diagnóstico já entrega leitura automática por dimensão e um roteiro simples de 30/60/90 dias pensado para organizações com equipe reduzida.",
            proofAnchor: "Automação simples + Guia pronto",
          },
          {
            objection: "“Não temos verba para pagar licenças caras de software.”",
            reframe: "As trilhas de experimentação, o laboratório de práticas e o diagnóstico inicial são abertos, e a rede permite parcerias patrocinadas por empresas locais.",
            proofAnchor: "Acesso aberto + Ponte ESG",
          },
          {
            objection: "“Nosso público tem perfis diversos e pouca familiaridade com termos técnicos.”",
            reframe: "A linguagem é acolhedora, acessível pelo celular e traduzida em práticas concretas de convivência, gratidão, natureza e apoio mútuo.",
            proofAnchor: "Linguagem cidadã sem jargão",
          },
        ],
        closingConversionBanner: {
          headline: `Cadastre sua organização de ${ra.name} na Rede Cidade Feliz · Brasília-DF.`,
          subcopy: "Comece com o diagnóstico gratuito de impacto, capacite sua equipe e conecte-se ao ecossistema de parceiros do Instituto FPT.",
          primaryActionLabel: "Aderir como Organização Parceira",
          riskReversalNote: "Sem taxa de adesão inicial · Apoio técnico do Instituto FPT em Brasília",
        },
      };
  }
}

export const CAMPAIGN_CHANNEL_OPTIONS: readonly {
  id: CopyCampaignChannel;
  label: string;
  description: string;
}[] = [
  {
    id: "landing",
    label: "Landing Page de Adesão",
    description: "Headlines, ganchos e CTA para aplicar ao vivo nesta página",
  },
  {
    id: "whatsapp-convite",
    label: "Convite WhatsApp / Famílias",
    description: "Mensagem curta de alta abertura para grupos e listas da RA",
  },
  {
    id: "oficio-executivo",
    label: "Ofício / Apresentação Executiva",
    description: "Argumento técnico-persuasivo para diretores, secretários e CEOs",
  },
  {
    id: "campanha-interna",
    label: "Campanha Interna de Engajamento",
    description: "Texto pronto para mural, e-mail interno ou TV corporativa/escolar",
  },
] as const;
