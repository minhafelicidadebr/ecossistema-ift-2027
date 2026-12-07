/**
 * Repertório Canônico de 30 Super Prompts Campeões (Estúdio IA 6.0)
 * Instituto Felicidade para Todos · Ecossistema Minha Felicidade
 *
 * Síntese competitiva de engenharia de prompts (OpenAI System Role + Claude XML Grounding +
 * Manus Task Decomposition + NotebookLM/Nano Banana Visual Art Direction + Grok Anti-Clichê)
 * ancorada em Neuroaprendizagem (Sweller, Paivio, Mayer) e Protocolo Anti-Alucinação PAA v4.0.
 */

import type { InfographicVisualStyleId } from "./infographicStylePresets.ts";

export type StudioMediaFormatId =
  | "infographic"
  | "slides_15"
  | "podcast_2vozes"
  | "mind_map_plan"
  | "family_campaign";

export interface StudioMediaFormatMeta {
  readonly id: StudioMediaFormatId;
  readonly label: string;
  readonly shortLabel: string;
  readonly count: number;
  readonly targetTab: "artifacts" | "slides" | "podcast";
}

export interface ChampionSuperPrompt {
  readonly id: string;
  readonly format: StudioMediaFormatId;
  readonly targetTab: "artifacts" | "slides" | "podcast";
  readonly targetArtifactType?: "infographic" | "mind_map" | "study_guide" | "faq_briefing";
  readonly recommendedVisualStyle?: InfographicVisualStyleId;
  readonly title: string;
  readonly pedagogicalSummary: string;
  readonly neuroPrinciple: string;
  readonly promptTemplate: string;
}

export const STUDIO_MEDIA_FORMATS: readonly StudioMediaFormatMeta[] = [
  {
    id: "infographic",
    label: "Infográficos Visuais",
    shortLabel: "Infográficos (6)",
    count: 6,
    targetTab: "artifacts",
  },
  {
    id: "slides_15",
    label: "Aulas de 15 Slides",
    shortLabel: "15 Slides (6)",
    count: 6,
    targetTab: "slides",
  },
  {
    id: "podcast_2vozes",
    label: "Podcast-Aula 2 Vozes",
    shortLabel: "Podcast (6)",
    count: 6,
    targetTab: "podcast",
  },
  {
    id: "mind_map_plan",
    label: "Mapas & Planos 50 min",
    shortLabel: "Mapas & Planos (6)",
    count: 6,
    targetTab: "artifacts",
  },
  {
    id: "family_campaign",
    label: "Famílias & Campanhas",
    shortLabel: "Famílias & NR-1 (6)",
    count: 6,
    targetTab: "artifacts",
  },
];

export const CHAMPION_SUPER_PROMPTS_30: readonly ChampionSuperPrompt[] = [
  // ── 1. INFOGRÁFICOS VISUAIS (6) ──────────────────────────────────────────────
  {
    id: "inf-01-mito-ciencia",
    format: "infographic",
    targetTab: "artifacts",
    targetArtifactType: "infographic",
    recommendedVisualStyle: "revista_cientifica",
    title: "Mito vs. Ciência em 1 Olhar",
    pedagogicalSummary:
      "Desmonta 1 crença popular sobre felicidade e apresenta o mecanismo cerebral real em 4 blocos visuais rápidos.",
    neuroPrinciple: "Contraste Cognitivo · Baixa Carga (Sweller)",
    promptTemplate:
      "Crie um infográfico luminoso de alto impacto sobre {{MODULE}} para {{AUDIENCE}} usando contraste direto 'O que o senso comum diz × O que a ciência comprovou'. Use frases de no máximo 14 palavras, 1 dado monumental real da fonte oficial e feche com 1 experimento de 60 segundos.",
  },
  {
    id: "inf-02-cerebro-acao",
    format: "infographic",
    targetTab: "artifacts",
    targetArtifactType: "infographic",
    recommendedVisualStyle: "argila_3d",
    title: "Mapa do Cérebro em Ação",
    pedagogicalSummary:
      "Explica em linguagem tátil e alegre como o hábito da aula transforma atenção, emoções e neuroplasticidade.",
    neuroPrinciple: "Dupla Codificação (Paivio) · Memória Visual",
    promptTemplate:
      "Monte um pôster educativo colorido e acolhedor sobre {{MODULE}} explicando para {{AUDIENCE}} o que acontece no cérebro passo a passo (Sinal → Reação → Virada Consciente → Benefício Real). Linguagem concreta, zero jargão clínico e convite prático imediato.",
  },
  {
    id: "inf-03-ciclo-habito",
    format: "infographic",
    targetTab: "artifacts",
    targetArtifactType: "infographic",
    recommendedVisualStyle: "minimalista",
    title: "Jornada em 4 Passos Práticos",
    pedagogicalSummary:
      "Transforma a teoria do módulo em um roteiro visual numerado (Passo 1 a 4) pronto para o mural da sala.",
    neuroPrinciple: "Sinalização Sequencial (Mayer) · Leitura F-Pattern",
    promptTemplate:
      "Estruture um infográfico sequencial em 4 etapas progressivas sobre {{MODULE}} para {{AUDIENCE}}, com verbos de ação no início de cada tópico e um desafio coletivo de 7 dias fácil de acompanhar no mural da sala.",
  },
  {
    id: "inf-04-antes-depois",
    format: "infographic",
    targetTab: "artifacts",
    targetArtifactType: "infographic",
    recommendedVisualStyle: "caderno_esboco",
    title: "Comparativo: Piloto Automático × Consciência",
    pedagogicalSummary:
      "Compara cenas reais do cotidiano escolar no piloto automático versus com a ferramenta científica aplicada.",
    neuroPrinciple: "Ancoragem Situacional · Transferência Real",
    promptTemplate:
      "Crie um infográfico estilo caderno visual sobre {{MODULE}} para {{AUDIENCE}} contrastando 'No Piloto Automático' versus 'Com Ciência do Bem-Estar' em situações reais do dia a dia escolar, com exemplos vivos e 1 micro-pausa de 60 segundos.",
  },
  {
    id: "inf-05-bolso-60s",
    format: "infographic",
    targetTab: "artifacts",
    targetArtifactType: "infographic",
    recommendedVisualStyle: "aquarela",
    title: "Guia de Bolso: Prática de 60 Segundos",
    pedagogicalSummary:
      "Pôster leve e poético com 1 técnica rápida de regulação, foco ou gratidão para usar antes de provas ou reuniões.",
    neuroPrinciple: "Micro-Aprendizagem · Regulação Autonômica",
    promptTemplate:
      "Crie um pôster leve, acolhedor e luminoso sobre {{MODULE}} para {{AUDIENCE}} focado em uma rotina aplicável em 60 segundos na sala de aula ou em casa, destacando o porquê científico, o passo a passo exato e como perceber a mudança no corpo.",
  },
  {
    id: "inf-06-campanha-mural",
    format: "infographic",
    targetTab: "artifacts",
    targetArtifactType: "infographic",
    recommendedVisualStyle: "isometrico",
    title: "Cartaz de Campanha da Escola",
    pedagogicalSummary:
      "Arte de corredor e WhatsApp escolar convidando estudantes e famílias para viver o tema na semana.",
    neuroPrinciple: "Contágio Social Positivo · Pertencimento",
    promptTemplate:
      "Produza um cartaz visual vibrante de campanha escolar sobre {{MODULE}} falando com {{AUDIENCE}}, abrindo com uma pergunta irresistível, trazendo 3 compromissos simples para a semana e conectando à Provinha da Alegria e ao Mural de Gentilezas.",
  },

  // ── 2. AULAS DE 15 SLIDES (6) ────────────────────────────────────────────────
  {
    id: "sld-01-aula-investigativa",
    format: "slides_15",
    targetTab: "slides",
    title: "Aula Investigativa (Mistério Científico)",
    pedagogicalSummary:
      "15 slides que abrem com um paradoxo intrigante e conduzem a turma como jovens cientistas até a descoberta.",
    neuroPrinciple: "Curiosidade Epistêmica · Aprendizagem Ativa",
    promptTemplate:
      "Construa 15 slides cinematográficos em formato de investigação científica sobre {{MODULE}} para {{AUDIENCE}}: abra com um dilema real, revele os dados verificados gradualmente, inclua 2 pausas de votação em sala e feche com experimento prático.",
  },
  {
    id: "sld-02-storytelling",
    format: "slides_15",
    targetTab: "slides",
    title: "Storytelling Cinematográfico de Sala",
    pedagogicalSummary:
      "Narrativa envolvente com cenas cotidianas, virada emocional e fala do professor pronta para projetar.",
    neuroPrinciple: "Arco Narrativo · Retenção Episódica",
    promptTemplate:
      "Monte 15 slides leves e visualmente limpos sobre {{MODULE}} para {{AUDIENCE}} guiados por uma história cotidiana realista que conecta emoção, descoberta científica auditada e aplicação imediata em sala.",
  },
  {
    id: "sld-03-debate-socratico",
    format: "slides_15",
    targetTab: "slides",
    title: "Roda de Debate Socrático & Escuta",
    pedagogicalSummary:
      "Apresentação pensada para fazer a turma falar, argumentar com empatia e construir combinados coletivos.",
    neuroPrinciple: "Elaboração Dialógica · Segurança Psicológica",
    promptTemplate:
      "Crie 15 slides sobre {{MODULE}} para {{AUDIENCE}} estruturados em torno de 4 grandes perguntas abertas para debate respeitoso em sala, combinando evidências reais da base científica com escuta ativa.",
  },
  {
    id: "sld-04-oficina-woop",
    format: "slides_15",
    targetTab: "slides",
    title: "Oficina Mão na Massa (WOOP / PERMA)",
    pedagogicalSummary:
      "Slides de oficina prática onde cada estudante sai com um plano pessoal 'Se–Então' pronto no caderno.",
    neuroPrinciple: "Intenção de Implementação · Autoeficácia",
    promptTemplate:
      "Estruture 15 slides de oficina prática sobre {{MODULE}} para {{AUDIENCE}}, alternando explicações de 3 minutos com exercícios guiados cronometrados para construir um plano concreto da semana.",
  },
  {
    id: "sld-05-reuniao-docente-nr1",
    format: "slides_15",
    targetTab: "slides",
    title: "Reunião Pedagógica & Proteção Docente (NR-1)",
    pedagogicalSummary:
      "Apresentação acolhedora para equipe escolar priorizando organização saudável do trabalho antes de hábitos individuais.",
    neuroPrinciple: "Hierarquia NR-1 · Ambiente Primeiro",
    promptTemplate:
      "Elabore 15 slides respeitosos e práticos sobre {{MODULE}} para {{AUDIENCE}} em reunião docente, destacando proteção do tempo pedagógico, prevenção de sobrecarga sem culpabilização individual e combinados coletivos sustentáveis.",
  },
  {
    id: "sld-06-encontro-familias",
    format: "slides_15",
    targetTab: "slides",
    title: "Encontro Escola–Família (Sem Culpa, Com Vínculo)",
    pedagogicalSummary:
      "Slides calorosos para reunião de pais conectando a ciência da sala de aula a hábitos simples em casa.",
    neuroPrinciple: "Aliança Família–Escola · Empatia Prática",
    promptTemplate:
      "Crie 15 slides acolhedores sobre {{MODULE}} para {{AUDIENCE}} em encontro de famílias, evitando qualquer tom de cobrança, celebrando a parceria casa–escola e entregando 3 gestos simples para experimentar ainda hoje.",
  },

  // ── 3. PODCAST-AULA 2 VOZES (6) ──────────────────────────────────────────────
  {
    id: "pod-01-entrevista-curiosa",
    format: "podcast_2vozes",
    targetTab: "podcast",
    title: "Bate-Papo Curioso de Abertura de Aula",
    pedagogicalSummary:
      "Conversa viva entre Clara e Lucas para dar o play nos primeiros 2 minutos da aula e prender a turma inteira.",
    neuroPrinciple: "Atenção Auditiva · Engajamento Social",
    promptTemplate:
      "Crie um Podcast-Aula vibrante sobre {{MODULE}} para {{AUDIENCE}} no formato de bate-papo curioso que começa com uma cena engraçada ou surpreendente da rotina escolar e desperta vontade imediata de debater o tema.",
  },
  {
    id: "pod-02-desafio-recreio",
    format: "podcast_2vozes",
    targetTab: "podcast",
    title: "Missão Relâmpago para Testar Hoje",
    pedagogicalSummary:
      "Áudio enérgico lançando um mini-experimento científico que os alunos podem testar já no intervalo.",
    neuroPrinciple: "Experimentação Imediata · Recompensa Intrínseca",
    promptTemplate:
      "Produza um roteiro de Podcast-Aula sobre {{MODULE}} para {{AUDIENCE}} focado em lançar um desafio positivo simples de 2 minutos que pode ser testado ainda hoje na escola e comentado na próxima aula.",
  },
  {
    id: "pod-03-mesa-familia",
    format: "podcast_2vozes",
    targetTab: "podcast",
    title: "Áudio de Carro / Mesa para Enviar às Famílias",
    pedagogicalSummary:
      "Episódio curto e carinhoso pensado para os pais ouvirem no trânsito ou no jantar com os filhos.",
    neuroPrinciple: "Ponte Afetiva · Conversa Significativa",
    promptTemplate:
      "Crie um Podcast-Aula acolhedor sobre {{MODULE}} voltado a {{AUDIENCE}}, perfeito para enviar no grupo da escola, traduzindo a ciência da aula em 1 boa pergunta para puxar conversa à mesa em família.",
  },
  {
    id: "pod-04-desvendando-mitos",
    format: "podcast_2vozes",
    targetTab: "podcast",
    title: "Caçadores de Mitos da Felicidade",
    pedagogicalSummary:
      "Episódio leve em formato 'Verdade ou Mito?' que quebra ilusões sobre redes sociais, notas e sucesso.",
    neuroPrinciple: "Refutação Ativa · Memória Semântica",
    promptTemplate:
      "Faça um Podcast-Aula ágil no estilo 'Caçadores de Mitos' sobre {{MODULE}} para {{AUDIENCE}}, colocando 1 mito popular à prova com humor saudável e revelando a descoberta científica oficial do módulo.",
  },
  {
    id: "pod-05-pausa-docente",
    format: "podcast_2vozes",
    targetTab: "podcast",
    title: "Pausa Respirar: Café com Educadores",
    pedagogicalSummary:
      "Conversa empática entre dois colegas de escola trazendo alívio, reconhecimento e 1 prática restauradora.",
    neuroPrinciple: "Autocompaixão Docente · Co-Regulação",
    promptTemplate:
      "Crie um Podcast-Aula caloroso de colega para colega sobre {{MODULE}} voltado a {{AUDIENCE}}, valorizando a rotina real de quem ensina, trazendo ciência sem peso e conduzindo uma micro-pausa de alívio.",
  },
  {
    id: "pod-06-revisao-provinha",
    format: "podcast_2vozes",
    targetTab: "podcast",
    title: "Esquenta Rápido Pré-Provinha da Alegria",
    pedagogicalSummary:
      "Revisão leve e memorável dos conceitos-chave do módulo para a turma mandar bem na Provinha e ganhar o Diplominha.",
    neuroPrinciple: "Prática de Recuperação · Consolidação",
    promptTemplate:
      "Crie um Podcast-Aula de revisão alegre e objetiva sobre {{MODULE}} para {{AUDIENCE}}, recapitulando os 3 conceitos essenciais do módulo e convidando a turma para fazer a Provinha da Alegria e girar a Roleta 3D.",
  },

  // ── 4. MAPAS VISUAIS & PLANOS DE 50 MINUTOS (6) ──────────────────────────────
  {
    id: "map-01-plano-bncc",
    format: "mind_map_plan",
    targetTab: "artifacts",
    targetArtifactType: "study_guide",
    recommendedVisualStyle: "minimalista",
    title: "Plano Cronometrado 50 min (Alinhado à BNCC)",
    pedagogicalSummary:
      "Roteiro completo minuto a minuto (00–10 / 10–25 / 25–40 / 40–50) com perguntas prontas e competências BNCC.",
    neuroPrinciple: "Ritmo de Atenção (Blocos 10–15 min)",
    promptTemplate:
      "Monte um plano de aula de 50 minutos super prático sobre {{MODULE}} para {{AUDIENCE}}, dividido em 4 blocos cronometrados com abertura envolvente, micro-explicação, dinâmica participativa, conexão BNCC e fechamento memorável.",
  },
  {
    id: "map-02-mapa-4-ramos",
    format: "mind_map_plan",
    targetTab: "artifacts",
    targetArtifactType: "mind_map",
    recommendedVisualStyle: "isometrico",
    title: "Mapa Visual em 4 Ramos Conectados",
    pedagogicalSummary:
      "Organiza todo o módulo em 4 eixos visuais claros (Conceito · Ciência · Escola · Prática) exportável em PNG.",
    neuroPrinciple: "Organização Hierárquica · Esquemas Mentais",
    promptTemplate:
      "Construa um Mapa Visual em 4 ramos interdependentes sobre {{MODULE}} para {{AUDIENCE}}, conectando fundamento científico, armadilha comum, ferramenta prática e evidência observável na rotina.",
  },
  {
    id: "map-03-estacoes-rotacao",
    format: "mind_map_plan",
    targetTab: "artifacts",
    targetArtifactType: "study_guide",
    recommendedVisualStyle: "caderno_esboco",
    title: "Aula por Estações de Rotação (4 Grupos)",
    pedagogicalSummary:
      "Divide a turma em 4 estações criativas de 10 minutos cada para máximo protagonismo estudantil.",
    neuroPrinciple: "Aprendizagem Cooperativa · Movimento",
    promptTemplate:
      "Desenhe um roteiro de 50 minutos em 4 estações rotativas sobre {{MODULE}} para {{AUDIENCE}} (Estação Ciência, Estação Caso Real, Estação Criação Visual e Estação Micro-Prática), usando materiais simples já presentes na escola.",
  },
  {
    id: "map-04-gamificada-gentileza",
    format: "mind_map_plan",
    targetTab: "artifacts",
    targetArtifactType: "study_guide",
    recommendedVisualStyle: "argila_3d",
    title: "Sequência Gamificada + Mural de Gentilezas",
    pedagogicalSummary:
      "Integra a aula à entrega de cartões de reconhecimento da turma, Provinha da Alegria e Diplominha.",
    neuroPrinciple: "Reforço Pró-Social · Ocitocina & Clima",
    promptTemplate:
      "Crie uma aula gamificada de 50 minutos sobre {{MODULE}} para {{AUDIENCE}} integrando 1 desafio cooperativo em sala, o envio de reconhecimentos positivos no Mural de Gentilezas e o convite final para a Provinha da Alegria.",
  },
  {
    id: "map-05-forcas-via",
    format: "mind_map_plan",
    targetTab: "artifacts",
    targetArtifactType: "mind_map",
    recommendedVisualStyle: "aquarela",
    title: "Mapa de Forças de Caráter VIA na Turma",
    pedagogicalSummary:
      "Conecta o tema do módulo às 24 Forças VIA para transformar talentos reais dos estudantes em proteção emocional.",
    neuroPrinciple: "Educação Baseada em Forças (Peterson & Seligman)",
    promptTemplate:
      "Crie um Mapa Visual sobre {{MODULE}} para {{AUDIENCE}} mostrando como ativar 4 Forças de Caráter VIA (ex.: Curiosidade, Gentileza, Perseverança e Gratidão) para resolver desafios reais ligados a este tema.",
  },
  {
    id: "map-06-trilha-interdisciplinar",
    format: "mind_map_plan",
    targetTab: "artifacts",
    targetArtifactType: "mind_map",
    recommendedVisualStyle: "revista_cientifica",
    title: "Conexão Interdisciplinar (Projeto de Vida + Áreas)",
    pedagogicalSummary:
      "Mostra como professores de Linguagens, Ciências, Matemática e Humanas podem reforçar o mesmo tema em 5 min.",
    neuroPrinciple: "Transferência Transversal · Rede Semântica",
    promptTemplate:
      "Elabore um Mapa Visual interdisciplinar sobre {{MODULE}} para {{AUDIENCE}} mostrando 4 pontes rápidas de 5 minutos que professores de diferentes disciplinas podem aplicar na mesma semana sem atrasar o conteúdo curricular.",
  },

  // ── 5. FAMÍLIAS, GESTÃO & CAMPANHAS NR-1 (6) ─────────────────────────────────
  {
    id: "fam-01-tres-perguntas-mesa",
    format: "family_campaign",
    targetTab: "artifacts",
    targetArtifactType: "faq_briefing",
    recommendedVisualStyle: "aquarela",
    title: "Guia: 3 Perguntas para Conversar à Mesa",
    pedagogicalSummary:
      "Material leve para enviar no WhatsApp das famílias transformando o tema da aula em diálogo afetuoso em casa.",
    neuroPrinciple: "Transferência Escola–Casa · Vínculo Protetor",
    promptTemplate:
      "Crie um Guia Prático para Famílias sobre {{MODULE}} (público: {{AUDIENCE}}) explicando em 1 minuto o que a turma aprendeu e entregando 3 perguntas leves e não-invasivas para conversar à mesa, sem tom de cobrança.",
  },
  {
    id: "fam-02-carta-acolhedora",
    format: "family_campaign",
    targetTab: "artifacts",
    targetArtifactType: "faq_briefing",
    recommendedVisualStyle: "minimalista",
    title: "Carta Acolhedora & Transparência Científica",
    pedagogicalSummary:
      "Responde às principais dúvidas de pais e responsáveis sobre evidência científica, tempo em sala e LGPD Art. 14.",
    neuroPrinciple: "Confiança Institucional · Clareza Sem Jargão",
    promptTemplate:
      "Escreva um Guia de Transparência para Famílias e Gestão sobre {{MODULE}} (público: {{AUDIENCE}}) respondendo claramente: qual a base científica, como protege os estudos (sem competir com as notas), como garante a LGPD Art. 14 e como a família participa.",
  },
  {
    id: "fam-03-roteiro-ted-familia",
    format: "family_campaign",
    targetTab: "artifacts",
    targetArtifactType: "faq_briefing",
    recommendedVisualStyle: "revista_cientifica",
    title: "Cine-Debate em Casa com Vídeo TED",
    pedagogicalSummary:
      "Roteiro de 15 minutos para assistir a uma palestra TED ligada à aula e trocar percepções em família.",
    neuroPrinciple: "Aprendizagem Social · Modelagem Familiar",
    promptTemplate:
      "Monte um roteiro curto de Cine-Debate Familiar inspirado em {{MODULE}} para {{AUDIENCE}}, com contexto antes do vídeo, 3 pontos para reparar durante e 1 combinado positivo para experimentar durante a semana.",
  },
  {
    id: "fam-04-semana-bem-estar",
    format: "family_campaign",
    targetTab: "artifacts",
    targetArtifactType: "infographic",
    recommendedVisualStyle: "argila_3d",
    title: "Programação da Semana do Bem-Estar",
    pedagogicalSummary:
      "Calendário visual de 4 ações simples integrando estudantes, professores, coordenação e comunidade escolar.",
    neuroPrinciple: "Cultura Escolar 360° · Ação Coletiva",
    promptTemplate:
      "Crie um pôster-guia da Semana do Bem-Estar baseado em {{MODULE}} para {{AUDIENCE}}, com 4 micro-ações práticas de segunda a sexta que envolvem corredores, sala dos professores e famílias sem gerar custo extra.",
  },
  {
    id: "fam-05-boletim-gestao",
    format: "family_campaign",
    targetTab: "artifacts",
    targetArtifactType: "faq_briefing",
    recommendedVisualStyle: "minimalista",
    title: "Boletim Executivo para Direção & Secretaria",
    pedagogicalSummary:
      "Resumo estratégico ligando o módulo a indicadores escolares (PERMA+V, FIB-T, BNCC e 17 ODS) com zero achismo.",
    neuroPrinciple: "Evidência Decisória · Governança Educacional",
    promptTemplate:
      "Produza um briefing executivo claro para liderança escolar sobre {{MODULE}} (público: {{AUDIENCE}}), destacando evidência científica verificada, alinhamento à BNCC/ODS, proteção LGPD (k ≥ 5) e indicadores esperados de clima e aprendizagem.",
  },
  {
    id: "fam-06-nr1-ambiente-primeiro",
    format: "family_campaign",
    targetTab: "artifacts",
    targetArtifactType: "faq_briefing",
    recommendedVisualStyle: "minimalista",
    title: "Kit NR-1: Ambiente Saudável Primeiro",
    pedagogicalSummary:
      "Guia de prevenção psicossocial para equipes escolares seguindo COPSOQ II e a regra ética NR-1.",
    neuroPrinciple: "Prevenção Organizacional · GRO/PGR Ético",
    promptTemplate:
      "Crie um Guia de Acolhimento e Prevenção Psicossocial (NR-1 / COPSOQ II) inspirado em {{MODULE}} para {{AUDIENCE}}, reforçando que organização saudável do trabalho vem antes de cobranças individuais, com 4 acordos práticos de equipe e lembrete da rede de apoio.",
  },
];

export function getSuperPromptsByFormat(
  format: StudioMediaFormatId | "all",
): readonly ChampionSuperPrompt[] {
  if (format === "all") return CHAMPION_SUPER_PROMPTS_30;
  return CHAMPION_SUPER_PROMPTS_30.filter((item) => item.format === format);
}

export function getSuperPromptById(id: string | undefined): ChampionSuperPrompt | null {
  if (!id) return null;
  return CHAMPION_SUPER_PROMPTS_30.find((item) => item.id === id) ?? null;
}

export function hydrateChampionPrompt(
  prompt: ChampionSuperPrompt,
  moduleTitle: string,
  audienceLabel: string,
  lessonFocus?: string,
): string {
  const safeModule = moduleTitle.trim() || "Ciência da Felicidade e do Bem-Estar";
  const safeAudience = audienceLabel.trim() || "estudantes e educadores";
  const base = prompt.promptTemplate
    .replace(/\{\{MODULE\}\}/g, `"${safeModule}"`)
    .replace(/\{\{AUDIENCE\}\}/g, safeAudience);

  const focusTrimmed = lessonFocus?.trim();
  if (!focusTrimmed) return base;
  return `${base} Foco específico desta aula: ${focusTrimmed}.`;
}

/**
 * Monta o Envelope de 7 Camadas (Padrão Campeão de Engenharia de Prompts)
 * garantindo liberdade criativa do educador com ancoragem inviolável no RAG PAA v4.0
 * e identidade luminosa oficial do Instituto Felicidade para Todos.
 */
export function buildSevenLayerChampionEnvelope(params: {
  readonly freePrompt?: string;
  readonly superPromptId?: string;
  readonly moduleTitle: string;
  readonly audienceLabel: string;
  readonly lessonFocus?: string;
  readonly visualStyleLabel?: string;
  readonly mediaFormatLabel: string;
}): string {
  const selectedPreset = getSuperPromptById(params.superPromptId);
  const cleanFreePrompt = (params.freePrompt ?? "").trim().slice(0, 1200);
  const cleanLessonFocus = (params.lessonFocus ?? "").trim().slice(0, 220);

  const creativeBrief = cleanFreePrompt
    ? cleanFreePrompt
    : selectedPreset
      ? hydrateChampionPrompt(
          selectedPreset,
          params.moduleTitle,
          params.audienceLabel,
          cleanLessonFocus,
        )
      : `Criar ${params.mediaFormatLabel} claro, envolvente e cientificamente rigoroso sobre "${params.moduleTitle}" para ${params.audienceLabel}${cleanLessonFocus ? ` (foco: ${cleanLessonFocus})` : ""}.`;

  const neuroAnchor = selectedPreset
    ? `${selectedPreset.neuroPrinciple} (${selectedPreset.title})`
    : "Teoria da Carga Cognitiva (Sweller) + Dupla Codificação (Paivio) + Princípios Multimídia (Mayer)";

  return `<champion_prompt_architecture version="6.0">
  <layer_1_editorial_role>
    Atue como o Comitê Criativo-Científico do Instituto Felicidade para Todos (Neuroaprendizagem + Psicologia Positiva + Design Instrucional Editorial). Formato-alvo: ${params.mediaFormatLabel}.
  </layer_1_editorial_role>
  <layer_2_educator_creative_freedom>
    ${creativeBrief}${cleanLessonFocus && cleanFreePrompt ? `\n    Foco prioritário da aula: ${cleanLessonFocus}` : ""}
  </layer_2_educator_creative_freedom>
  <layer_3_neurolearning_constraints>
    - Pilar ativo: ${neuroAnchor}
    - Escaneabilidade imediata: títulos de alto contraste, frases curtas (máx. 14–18 palavras por tópico visual) e 1 ideia-força por bloco.
    - Sempre incluir 1 micro-prática concreta de 60 segundos aplicável imediatamente em sala ou em casa.
  </layer_3_neurolearning_constraints>
  <layer_4_luminous_ift_art_direction>
    - Identidade Visual: Instituto Felicidade para Todos · Ecossistema Minha Felicidade (estética alegre, acolhedora, luminosa e editorial; estilo ativo: ${params.visualStyleLabel ?? "Editorial Luminoso"}).
    - Proibido tom sombrio, burocrático ou clichês genéricos ("No mundo atual...", "É importante ressaltar...").
  </layer_4_luminous_ift_art_direction>
  <layer_5_rag_guardrail_paa_v4>
    - Liberdade criativa total na metáfora, ritmo e didática; ZERO tolerância a dados inventados, estudos fictícios ou diagnósticos clínicos.
    - Ancoragem estrita nas fontes oficiais fornecidas no pacote RAG acima + proteção LGPD Art. 14.
  </layer_5_rag_guardrail_paa_v4>
  <layer_6_multimodal_scannability>
    - Contraste alto, hierarquia tipográfica clara, blocos com dados reais em destaque visual e exemplos concretos do cotidiano escolar brasileiro.
  </layer_6_multimodal_scannability>
  <layer_7_output_quality_gate>
    - Antes de finalizar, valide internamente: (1) português do Brasil natural e caloroso, (2) zero jargões obscuros, (3) 100% aderente ao JSON solicitado e às fontes oficiais.
  </layer_7_output_quality_gate>
</champion_prompt_architecture>`;
}
