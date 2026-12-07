/**
 * Motor Puro do Estúdio IA para Professores e Gestores Escolares
 *
 * 100% isomórfico (zero DOM, zero importações de imagens) para execução direta em node:test e Vite.
 * Conecta a RAG real dos 40 módulos (5 Ciência do Bem-Estar + 35 Formação 7 Eixos) ao:
 * 1. Ecossistema de 10 IAs integradas (Google NotebookLM + 9 IAs complementares escolares)
 * 2. Blueprint Estado da Arte de 15 Slides para NotebookLM (Neuroaprendizagem + Direção Hollywood)
 * 3. Gerador Dinâmico de Super Prompts & Exportador de Fonte RAG (.md) para NotebookLM
 * 4. 2 Modelos Demonstrativos Completos de 15 Slides ("Fictício e Real ao Mesmo Tempo")
 * 5. Repertório Curado de Prompts Pré-Criados por Módulo, Aula, Campanha e IA
 */

import { modules as bemEstarModules, videoLessons as bemEstarVideoLessons } from "../../data/courseData.ts";
import { axis1Modules } from "../../curso/data/axis1Content.ts";
import { axis2Modules } from "../../curso/data/axis2Content.ts";
import { axis3Modules } from "../../curso/data/axis3Content.ts";
import { axis4Modules } from "../../curso/data/axis4Content.ts";
import { axis5Modules } from "../../curso/data/axis5Content.ts";
import { axis6Modules } from "../../curso/data/axis6Content.ts";
import { axis7Modules } from "../../curso/data/axis7Content.ts";
import type { ModuleContent } from "../../curso/data/axis1Content.ts";
import { axes as cursoAxes } from "../../curso/data/courseData.ts";
import { getModuleRagEnrichment } from "../knowledge/moduleRagEnrichment.ts";

export type EducatorProgramTrack = "bem-estar" | "felicidade";

export type EducatorAudience =
  | "adolescentes"
  | "professores"
  | "familias"
  | "campanha_escola";

export type EducatorDeliverableFormat =
  | "slides_15_notebooklm"
  | "podcast_audioguia"
  | "infografico_cientifico"
  | "plano_aula_neuro"
  | "campanha_engajamento"
  | "pack_imagens_hollywood";

export type EducatorStudioModeId = "slides" | "podcast" | "artifacts" | "chat";

export interface TeacherOccasionPreset {
  readonly id: string;
  readonly label: string;
  readonly goalText: string;
  readonly suggestedMode: EducatorStudioModeId;
  readonly suggestedAudience?: EducatorAudience;
}

export const TEACHER_OCCASION_PRESETS: readonly TeacherOccasionPreset[] = [
  {
    id: "aula-50",
    label: "Aula de 50 min",
    goalText: "Aula participativa de 50 minutos com abertura envolvente, prática de 60s e fechamento WOOP.",
    suggestedMode: "slides",
  },
  {
    id: "podcast-revisao",
    label: "Podcast-Aula de Revisão",
    goalText: "Episódio de Podcast-Aula leve e criativo em 2 vozes para a turma ouvir no trajeto ou aquecer o debate.",
    suggestedMode: "podcast",
  },
  {
    id: "reuniao-familias",
    label: "Reunião de Famílias",
    goalText: "Encontro acolhedor de 35 minutos com pais e responsáveis focado em sono, telas e vínculo em casa.",
    suggestedMode: "slides",
    suggestedAudience: "familias",
  },
  {
    id: "semana-bem-estar",
    label: "Semana do Bem-Estar",
    goalText: "Campanha visual de corredor, mural interativo e desafio coletivo conectando toda a escola.",
    suggestedMode: "artifacts",
    suggestedAudience: "campanha_escola",
  },
  {
    id: "roda-20",
    label: "Roda de Conversa 20 min",
    goalText: "Dinâmica curta de 20 minutos com pergunta provocadora, escuta segura e 1 hábito simples para a semana.",
    suggestedMode: "artifacts",
  },
  {
    id: "formacao-docente",
    label: "Formação Docente",
    goalText: "Encontro formativo com a equipe pedagógica unindo autocuidado docente, ciência e prática em sala.",
    suggestedMode: "slides",
    suggestedAudience: "professores",
  },
];

export interface FormationStudioMeta {
  readonly axisNumber: number;
  readonly code: string;
  readonly shortTitle: string;
  readonly fullTitle: string;
  readonly accentHex: string;
  readonly badgeNote?: string;
}

export const SEVEN_FORMATIONS_STUDIO_CATALOG: readonly FormationStudioMeta[] = [
  {
    axisNumber: 1,
    code: "F01",
    shortTitle: "Florescimento Humano",
    fullTitle: "Formação 01 · A Ciência da Felicidade como Florescimento Humano",
    accentHex: "#0F766E",
    badgeNote: "Introdutória",
  },
  {
    axisNumber: 2,
    code: "F02",
    shortTitle: "Desenvolvimento Sustentável",
    fullTitle: "Formação 02 · Felicidade, Natureza e 17 ODS",
    accentHex: "#2D7315",
  },
  {
    axisNumber: 3,
    code: "F03",
    shortTitle: "Progresso Socioeconômico",
    fullTitle: "Formação 03 · Economia do Bem-Estar, Flow e Propósito",
    accentHex: "#D96B16",
  },
  {
    axisNumber: 4,
    code: "F04",
    shortTitle: "Educação para a Felicidade",
    fullTitle: "Formação 04 · Educação Positiva, CASEL e Forças de Caráter",
    accentHex: "#B45309",
  },
  {
    axisNumber: 5,
    code: "F05",
    shortTitle: "Direito Humano & Público",
    fullTitle: "Formação 05 · Felicidade como Direito e Políticas Públicas",
    accentHex: "#1D4ED8",
  },
  {
    axisNumber: 6,
    code: "F06",
    shortTitle: "Felicidade no Trabalho",
    fullTitle: "Formação 06 · Saúde Emocional, Segurança Psicológica e NR-1",
    accentHex: "#9D174D",
  },
  {
    axisNumber: 7,
    code: "F07",
    shortTitle: "Relatório Mundial (WHR)",
    fullTitle: "Formação 07 · Relatório Mundial da Felicidade e Conexões",
    accentHex: "#0E7490",
  },
];

export function buildEducatorStudioDeepLink(
  moduleKey: string,
  options?: { mode?: EducatorStudioModeId; lesson?: string },
): string {
  const params = new URLSearchParams();
  if (moduleKey) params.set("modulo", moduleKey);
  if (options?.mode) params.set("modo", options.mode);
  if (options?.lesson) params.set("aula", options.lesson);
  const qs = params.toString();
  return qs ? `/estudio-educador-ia?${qs}` : "/estudio-educador-ia";
}

export type AiToolId =
  | "notebooklm"
  | "gemini"
  | "gamma"
  | "canva"
  | "napkin"
  | "perplexity"
  | "imagen_whisk"
  | "elevenlabs"
  | "suno"
  | "mentimeter";

export interface EducatorModuleCatalogItem {
  readonly key: string;
  readonly track: EducatorProgramTrack;
  readonly trackLabel: string;
  readonly moduleId: string;
  readonly axisNumber?: number;
  readonly axisTitle?: string;
  readonly numberLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly keyConcepts: readonly string[];
  readonly verifiedSources: readonly string[];
  readonly classroomPractice: string;
  readonly lessonTitles: readonly string[];
}

export interface IntegratedAiTool {
  readonly id: AiToolId;
  readonly rank: number;
  readonly isFlagship?: boolean;
  readonly name: string;
  readonly category: string;
  readonly officialUrl: string;
  readonly schoolRole: string;
  readonly neuroBenefit: string;
  readonly whenToUse: string;
  readonly quickSteps: readonly [string, string, string];
  readonly readyPromptTemplate: string;
}

export interface SlideBlueprintStep {
  readonly slideNumber: number;
  readonly block: "Abertura & Atenção" | "Ciência & Quebra de Mito" | "Experiência & Aplicação" | "Consolidação & Ação";
  readonly title: string;
  readonly neuroPrinciple: string;
  readonly contentRule: string;
  readonly narratorGuidance: string;
  readonly hollywoodVisualRule: string;
  readonly infographicElement: string;
}

export interface DemoSlideCard {
  readonly slideNumber: number;
  readonly sectionTag: string;
  readonly headline: string;
  readonly onScreenBullets: readonly string[];
  readonly infographicCallout: string;
  readonly teacherNarrative: string;
  readonly neuroNote: string;
  readonly hollywoodImagePrompt: string;
  readonly visualVariant: "hero" | "classroom" | "campaign";
}

export interface LiveDemoDeck {
  readonly id: string;
  readonly label: string;
  readonly trackLabel: string;
  readonly schoolContextNote: string;
  readonly targetAudience: string;
  readonly duration: string;
  readonly slides: readonly DemoSlideCard[];
}

export interface CuratedPromptTemplate {
  readonly id: string;
  readonly track: EducatorProgramTrack | "ambos";
  readonly moduleReference: string;
  readonly aiToolId: AiToolId;
  readonly aiToolName: string;
  readonly formatLabel: string;
  readonly title: string;
  readonly summary: string;
  readonly promptText: string;
}

export interface PromptGeneratorConfig {
  readonly moduleItem: EducatorModuleCatalogItem;
  readonly audience: EducatorAudience;
  readonly format: EducatorDeliverableFormat;
  readonly aiToolId: AiToolId;
  readonly schoolName?: string;
  readonly customGoal?: string;
  readonly lessonFocus?: string;
}

export const EDUCATOR_STUDIO_PASSPHRASE = "luzpazeamor";
export const EDUCATOR_STUDIO_SESSION_KEY = "ift_educator_studio_unlocked_v1";

export function verifyEducatorStudioPassphrase(candidate: string): boolean {
  return candidate.trim().toLowerCase() === EDUCATOR_STUDIO_PASSPHRASE;
}

export const AUDIENCE_META: Record<
  EducatorAudience,
  { readonly label: string; readonly tone: string; readonly ageNote: string }
> = {
  adolescentes: {
    label: "Estudantes e Adolescentes (12–17 anos)",
    tone: "linguagem direta, visual, empática, sem tom moralista e conectada a redes sociais, amizade, sono e ansiedade escolar",
    ageNote: "Fundamental II e Ensino Médio",
  },
  professores: {
    label: "Formação Docente & Equipe Pedagógica",
    tone: "rigor científico aplicado à sala de aula, autocuidado docente, segurança psicológica e metodologias ativas",
    ageNote: "Reuniões pedagógicas e jornadas formativas",
  },
  familias: {
    label: "Pais, Mães e Responsáveis",
    tone: "acolhedor, prático, baseado em evidências e voltado para rotina de sono, telas, escuta ativa e vínculo em casa",
    ageNote: "Encontros Escola–Família",
  },
  campanha_escola: {
    label: "Campanha Escolar Completa (Mural + Salas + Famílias)",
    tone: "mobilizador, visualmente claro, inclusivo e orientado a desafios semanais coletivos com Provinha da Alegria",
    ageNote: "Semana do Bem-Estar / Projeto Anual",
  },
};

export const DELIVERABLE_FORMAT_META: Record<
  EducatorDeliverableFormat,
  { readonly label: string; readonly outputSpec: string }
> = {
  slides_15_notebooklm: {
    label: "Apresentação Completa (15 Slides Cinematográficos)",
    outputSpec:
      "Estrutura exata de 15 slides em 4 atos narrativos: título magnético de até 8 palavras, máximo 35 palavras visíveis por tela, roteiro falado do professor com pausas marcadas, infográfico limpo e briefing fotográfico hiper-realista estilo estúdio de Hollywood em 8 camadas.",
  },
  podcast_audioguia: {
    label: "Podcast-Aula Criativo em 2 Vozes (Roteiro Completo)",
    outputSpec:
      "Episódio envolvente de 5 a 8 minutos em português brasileiro entre dois educadores carismáticos (Prof. Clara & Prof. Lucas): abertura gancho de 15s, exemplos reais de sala de aula, pausa guiada de 30s para experimentar na hora, 3 chaves de memória e convite para a Provinha da Alegria.",
  },
  infografico_cientifico: {
    label: "Infográfico Didático & Mural Visual",
    outputSpec:
      "Hierarquia visual escaneável em 3 níveis (Gancho de Curiosidade → Mecanismo Científico → Micro-Prática de 60s), baixa carga cognitiva, tipografia limpa e paleta institucional (#0F766E, #D96B16, #F59E0B, #FAF8F3).",
  },
  plano_aula_neuro: {
    label: "Plano de Aula Neuroeducacional (50 min · BNCC/CASEL)",
    outputSpec:
      "Roteiro cronometrado minuto a minuto (0–5 min gancho, 5–20 min evidência com quebra de mito, 20–35 min dinâmica ativa, 35–45 min plano WOOP SE–ENTÃO, 45–50 min fechamento) alinhado à BNCC e às competências CASEL.",
  },
  campanha_engajamento: {
    label: "Campanha de Engajamento Escolar (30 Dias)",
    outputSpec:
      "Plano de 4 semanas com cartazes de corredor, mensagens prontas para grupos de famílias, pílulas de 5 min na abertura das aulas e integração com a Provinha da Alegria + Diplominha.",
  },
  pack_imagens_hollywood: {
    label: "Pack de 6 Imagens Hiper-Realistas (Estúdio de Hollywood)",
    outputSpec:
      "Conjunto completo de 6 briefings fotográficos cinematográficos em 8 camadas (cena de abertura, cotidiano escolar brasileiro, metáfora científica, prática em grupo, família e encerramento), prontos para copiar e gerar imagens sem texto nem aparência artificial.",
  },
};

/**
 * 10 Ferramentas Criativas Curadas: NotebookLM (Base Principal) + 9 Ferramentas Parceiras
 */
export const AI_ECOSYSTEM_TOOLS: readonly IntegratedAiTool[] = [
  {
    id: "notebooklm",
    rank: 1,
    isFlagship: true,
    name: "Google NotebookLM (Gemini)",
    category: "Criação Completa · Slides, Resumos, Mapas & Podcast-Aula",
    officialUrl: "https://notebooklm.google.com/",
    schoolRole:
      "Recebe o material-base científico deste estúdio (.md) e cria apresentações de 15 slides, guias do professor, mapas mentais e podcasts-aula mantendo fidelidade total ao conteúdo oficial.",
    neuroBenefit:
      "Garante precisão científica sem invenções e permite aprender a mesma aula por texto, esquema visual e Podcast-Aula em áudio.",
    whenToUse: "Quando quiser transformar o material-base de uma aula em vários formatos ao mesmo tempo.",
    quickSteps: [
      "Clique em 'Baixar Material-Base da Aula (.md)' neste estúdio para o módulo desejado.",
      "Crie um novo caderno no NotebookLM e envie o arquivo .md baixado.",
      "Cole o Super Prompt Completo deste estúdio para gerar seus 15 slides ou Podcast-Aula.",
    ],
    readyPromptTemplate:
      "Use exclusivamente o material-base desta aula para estruturar uma apresentação de 15 slides com linguagem acessível, ciência verificada, fala sugerida do professor, esquema de infográfico, direção de fotografia estilo estúdio de Hollywood e micro-prática de 60 segundos.",
  },
  {
    id: "gemini",
    rank: 2,
    name: "Google Gemini",
    category: "Co-Criação Pedagógica · BNCC, CASEL & Adaptação por Turma",
    officialUrl: "https://gemini.google.com/",
    schoolRole:
      "Adapta qualquer aula dos 40 módulos para idades específicas (6º ano ao Ensino Médio), cria roteiros de debate socrático, rubricas e cartas acolhedoras para famílias.",
    neuroBenefit:
      "Ajusta a zona de desenvolvimento proximal (Vygotsky) e reduz vocabulário excessivamente técnico sem perder precisão científica.",
    whenToUse: "Ao personalizar uma mesma aula para turmas com níveis diferentes de maturidade ou atenção.",
    quickSteps: [
      "Copie o Super Prompt gerado no estúdio já preenchido com a RAG do módulo.",
      "Informe no final do prompt o perfil real da sua turma (ano escolar, tempo de aula e desafio atual).",
      "Peça duas versões: uma de 50 minutos e uma pílula de 15 minutos para reunião de pais.",
    ],
    readyPromptTemplate:
      "Adapte este módulo científico para uma aula ativa de 50 minutos no 9º ano, conectando às competências socioemocionais da BNCC (Autoconhecimento e Empatia) e incluindo 3 perguntas socráticas de abertura.",
  },
  {
    id: "gamma",
    rank: 3,
    name: "Gamma.app",
    category: "Diagramação Instantânea · Decks Editáveis & Páginas de Aula",
    officialUrl: "https://gamma.app/",
    schoolRole:
      "Transforma o roteiro de 15 slides estruturado no NotebookLM em slides visualmente diagramados, editáveis e prontos para projetar ou enviar como link para alunos.",
    neuroBenefit:
      "Aplica espaçamento limpo e hierarquia tipográfica automática, evitando slides lotados de texto que elevam a carga cognitiva.",
    whenToUse: "Logo após revisar o roteiro de 15 slides no NotebookLM, para finalizar o visual em menos de 3 minutos.",
    quickSteps: [
      "Escolha 'Colar texto' no Gamma e insira os 15 slides gerados pelo NotebookLM.",
      "Selecione a opção 'Preservar este texto' e escolha uma paleta clara de alto contraste.",
      "Substitua os placeholders de imagem pelas cenas hiper-realistas geradas com nossa direção de arte.",
    ],
    readyPromptTemplate:
      "Transforme este roteiro de 15 slides em uma apresentação editorial limpa, com no máximo 35 palavras por slide, destaque numérico tabular para dados científicos e áreas claras para fotografias cinematográficas.",
  },
  {
    id: "napkin",
    rank: 4,
    name: "Napkin AI",
    category: "Infográficos Científicos · Diagramas em Segundos",
    officialUrl: "https://www.napkin.ai/",
    schoolRole:
      "Converte automaticamente modelos teóricos (PERMA+V, 50/40/10, WOOP, Ciclo do Hábito, Suspiro Fisiológico) em diagramas visuais prontos para colar nos slides ou imprimir.",
    neuroBenefit:
      "Ativa a Teoria da Codificação Dual (Allan Paivio): cérebro retém muito melhor conceitos abstratos quando acompanhados de esquema visual limpo.",
    whenToUse: "Especialmente nos Slides 02 (Mapa da Jornada), 06 (Mecanismo Científico) e 12 (Plano WOOP).",
    quickSteps: [
      "Cole o trecho de resumo do mecanismo científico do módulo no editor do Napkin AI.",
      "Clique no ícone de geração visual e escolha um diagrama de fluxo ou matriz comparativa limpa.",
      "Exporte em PNG/SVG transparente e insira diretamente no slide ou mural escolar.",
    ],
    readyPromptTemplate:
      "Crie um diagrama visual limpo em 4 etapas mostrando o método WOOP (Desejo -> Resultado -> Obstáculo Interno -> Plano SE-ENTÃO) com frases curtas de até 6 palavras por bloco.",
  },
  {
    id: "canva",
    rank: 5,
    name: "Canva (Magic Studio)",
    category: "Campanhas Escolares · Murais, Cartazes & Cards de WhatsApp",
    officialUrl: "https://www.canva.com/",
    schoolRole:
      "Produz cartazes A3 para corredores, convites para reuniões de famílias, cards quadrados para grupos de pais e kits visuais da Semana da Felicidade com QR Code.",
    neuroBenefit:
      "Cria pistas ambientais constantes na escola (arquitetura de escolha), lembrando alunos e docentes das micro-práticas no cotidiano.",
    whenToUse: "Ao lançar campanhas de engajamento escolar ou divulgar os desafios da Provinha da Alegria.",
    quickSteps: [
      "Use o formato 'Campanha de Engajamento' no gerador deste estúdio para obter os textos curtos de 4 semanas.",
      "Aplique as cores do Instituto (#0F766E, #D96B16, #F59E0B, #FAF8F3) nos cartazes e cards.",
      "Adicione o QR Code da trilha ou da Provinha da Alegria para acesso imediato pelo celular.",
    ],
    readyPromptTemplate:
      "Escreva o texto enxuto para 4 cartazes de corredor escolar (1 frase-gancho de 6 palavras + 1 micro-prática de 60 segundos + chamada para QR Code) com tom acolhedor e científico.",
  },
  {
    id: "imagen_whisk",
    rank: 6,
    name: "Google Imagen / Whisk",
    category: "Fotografia Cinematográfica · Direção de Arte Estilo Hollywood",
    officialUrl: "https://labs.google/fx/tools/whisk",
    schoolRole:
      "Gera fotografias hiper-realistas com iluminação natural de cinema (35mm, profundidade de campo, diversidade brasileira real) para capas de slides e campanhas sem clichês.",
    neuroBenefit:
      "Imagens humanas autênticas ativam empatia e atenção emocional imediata, enquanto ilustrações genéricas causam fadiga visual.",
    whenToUse: "Para produzir as imagens dos Slides 01 (Gancho), 07 (História Humana) e 15 (Fechamento).",
    quickSteps: [
      "Copie o prompt fotográfico cinematográfico gerado para o slide específico.",
      "Mantenha a proporção 16:9 para slides e 4:5 para cartazes/redes escolares.",
      "Evite incluir texto dentro da imagem gerada — adicione títulos sempre na camada do slide.",
    ],
    readyPromptTemplate:
      "Cinematic 35mm editorial photograph of diverse Brazilian high school students smiling in warm golden-hour classroom window light, shallow depth of field, documentary film color grading, natural skin textures, zero text, zero logos, 8k photorealism.",
  },
  {
    id: "perplexity",
    rank: 7,
    name: "Perplexity AI",
    category: "Verificação Científica · Checagem de DOIs & Atualizações",
    officialUrl: "https://www.perplexity.ai/",
    schoolRole:
      "Permite ao professor ou gestor checar rapidamente estudos originais, relatórios da OMS, edições do World Happiness Report e artigos revisados por pares antes de levar um dado à turma.",
    neuroBenefit:
      "Reforça o pensamento crítico e o letramento científico dos alunos ao mostrar de onde vêm as evidências.",
    whenToUse: "Sempre que quiser enriquecer um slide com um dado local ou confirmar uma citação (PAA v4.0).",
    quickSteps: [
      "Ative o modo 'Academic' no Perplexity antes de fazer a busca.",
      "Pergunte solicitando apenas artigos revisados por pares com autor, ano, periódico e DOI.",
      "Compare o achado com a base verificada do módulo antes de projetar em sala.",
    ],
    readyPromptTemplate:
      "Busque exclusivamente em periódicos revisados por pares e relatórios da OMS/WHR evidências recentes sobre o impacto do sono e conexões sociais no bem-estar de adolescentes, citando autor, ano e DOI.",
  },
  {
    id: "elevenlabs",
    rank: 8,
    name: "ElevenLabs",
    category: "Áudio Inclusivo · Meditações Guiadas & Rádio-Escola",
    officialUrl: "https://elevenlabs.io/",
    schoolRole:
      "Transforma os roteiros de micro-práticas (Suspiro Fisiológico, Atenção Plena, Gratidão) e resumos de aula em áudios acolhedores em português brasileiro com clareza natural.",
    neuroBenefit:
      "Promove acessibilidade universal (estudantes com dislexia ou TDAH) e reduz o desgaste vocal do professor em práticas guiadas.",
    whenToUse: "Para criar áudios de 60 a 120 segundos tocados em sala (Slide 08) ou enviados no grupo da turma.",
    quickSteps: [
      "Gere o roteiro com pausas marcadas (`[pausa 3s]`) usando o formato 'Podcast / Audioguia' deste estúdio.",
      "Escolha uma voz calma em Português (Brasil) com ritmo moderado (0.95x para práticas respiratórias).",
      "Baixe o MP3 e incorpore no slide de prática ou na rádio do intervalo escolar.",
    ],
    readyPromptTemplate:
      "Escreva um roteiro de 90 segundos para áudio guiado de Suspiro Fisiológico em sala de aula, com tom calmo, linguagem jovem respeitosa e marcações explícitas de pausa para inspiração e expiração.",
  },
  {
    id: "suno",
    rank: 9,
    name: "Suno AI",
    category: "Paisagem Sonora · Trilhas de Foco & Jingles de Campanha",
    officialUrl: "https://suno.com/",
    schoolRole:
      "Cria trilhas instrumentais leves (sem letra) para momentos de leitura/escrita reflexiva em sala ou músicas curtas positivas para abrir eventos da Semana do Bem-Estar.",
    neuroBenefit:
      "Ancoragem auditiva cria um ritual previsível de transição: ao ouvir a trilha suave, a turma associa o momento à calma e foco.",
    whenToUse: "Na ambientação da entrada da sala, durante dinâmicas em duplas (Slide 11) e em feiras escolares.",
    quickSteps: [
      "Ative o modo 'Instrumental' para trilhas de concentração e práticas de respiração.",
      "Descreva andamento calmo (60–75 BPM), violão acústico suave ou piano quente sem batidas agressivas.",
      "Use a mesma vinheta de 30s no início de cada aula da formação para criar hábito coletivo.",
    ],
    readyPromptTemplate:
      "Warm acoustic piano and soft Brazilian nylon guitar instrumental, 68 BPM, uplifting calm morning sunlight atmosphere, designed for classroom mindfulness and journaling, no vocals.",
  },
  {
    id: "mentimeter",
    rank: 10,
    name: "Mentimeter / Kahoot! AI",
    category: "Interação Ao Vivo · Termômetro Emocional & Quizzes em Sala",
    officialUrl: "https://www.mentimeter.com/",
    schoolRole:
      "Transforma os Slides 03 e 14 em participação anônima em tempo real (nuvens de palavras, escalas de humor e enquetes rápidas) sem expor alunos tímidos.",
    neuroBenefit:
      "Aumenta segurança psicológica e recuperação ativa (Retrieval Practice), elevando a retenção muito acima da aula puramente expositiva.",
    whenToUse: "No Slide 03 (abertura interativa) e antes de direcionar a turma para a Provinha da Alegria.",
    quickSteps: [
      "Crie 1 pergunta anônima de nuvem de palavras com base no gancho do módulo (ex.: 'O que hoje mais rouba sua paz?').",
      "Exiba o QR Code no Slide 03 e reserve 90 segundos para leitura coletiva sem julgamento.",
      "Use as palavras mais citadas como ponte natural para a evidência científica do Slide 05.",
    ],
    readyPromptTemplate:
      "Crie 3 perguntas anônimas interativas para Mentimeter (1 nuvem de palavras, 1 escala de 1 a 5 e 1 mito vs. fato) conectadas ao módulo selecionado, garantindo segurança psicológica para adolescentes.",
  },
];

/**
 * Skill Estado da Arte — Arquitetura Completa dos 15 Slides no Google NotebookLM
 */
export const NOTEBOOKLM_15_SLIDE_BLUEPRINT: readonly SlideBlueprintStep[] = [
  {
    slideNumber: 1,
    block: "Abertura & Atenção",
    title: "Gancho Cinematográfico & Pergunta Provocadora",
    neuroPrinciple: "Efeito Zeigarnik + Curiosidade Epistêmica (primeiros 90 segundos)",
    contentRule: "Apenas 1 título de impacto (até 8 palavras) + 1 pergunta aberta que desafia o senso comum.",
    narratorGuidance: "Faça uma pausa de 3 segundos após ler a pergunta. Não entregue a resposta ainda — deixe o cérebro da turma abrir a 'aba de curiosidade'.",
    hollywoodVisualRule: "Fotografia 16:9 hiper-realista em golden hour, lente 35mm, expressão humana genuína, área escura limpa (scrim) para contraste perfeito do título.",
    infographicElement: "Nenhum gráfico — foto full-bleed dominante com tipografia editorial limpa.",
  },
  {
    slideNumber: 2,
    block: "Abertura & Atenção",
    title: "Mapa da Jornada & Segurança Psicológica",
    neuroPrinciple: "Redução de Carga Cognitiva Extrínseca (Sweller)",
    contentRule: "Mostre exatamente as 3 paradas da aula (Entender → Experimentar → Levar para a vida) e o combinado de escuta sem julgamento.",
    narratorGuidance: "Explique que ninguém é obrigado a expor intimidades; todos são convidados a testar a ciência como pesquisadores da própria rotina.",
    hollywoodVisualRule: "Fundo claro editorial (#FAF8F3) sem foto concorrente para dar respiro visual.",
    infographicElement: "Linha horizontal limpa em 3 etapas numeradas (01 · 02 · 03).",
  },
  {
    slideNumber: 3,
    block: "Abertura & Atenção",
    title: "Termômetro Vivo da Turma (60s)",
    neuroPrinciple: "Ativação de Conhecimento Prévio + Participação Segura",
    contentRule: "1 pergunta rápida de votação (mão levantada ou QR Code Mentimeter) conectada ao cotidiano real.",
    narratorGuidance: "Valide todas as respostas com naturalidade ('olha como isso aparece para tanta gente aqui').",
    hollywoodVisualRule: "Layout limpo com amplo espaço para projetar a nuvem de palavras ou enquete.",
    infographicElement: "Escala visual de 3 níveis ou área dedicada de QR Code.",
  },
  {
    slideNumber: 4,
    block: "Ciência & Quebra de Mito",
    title: "O Mito / Armadilha Cognitiva do Dia",
    neuroPrinciple: "Erro de Predição (o cérebro aprende mais quando sua expectativa é surpreendida)",
    contentRule: "Apresente a crença popular em 1 frase curta e mostre por que nossa intuição falha (ex.: Miswanting, adaptação hedônica ou comparação social).",
    narratorGuidance: "Pergunte: 'Quem já achou que quando conseguisse X, tudo ficaria resolvido para sempre?'",
    hollywoodVisualRule: "Cena cotidiana hiper-realista contrastando aparência digital perfeita com cansaço real, iluminação lateral suave.",
    infographicElement: "Selo tipográfico limpo 'Intuição × Evidência' sem poluição de badges.",
  },
  {
    slideNumber: 5,
    block: "Ciência & Quebra de Mito",
    title: "A Evidência Científica Âncora (PAA v4.0)",
    neuroPrinciple: "Princípio da Coerência (Richard Mayer — 1 dado central por tela)",
    contentRule: "Destaque 1 número ou achado verificado da RAG do módulo + autor e ano em rodapé discreto. Máximo 30 palavras.",
    narratorGuidance: "Conte a história de como os pesquisadores descobriram isso, em vez de ler números de forma robótica.",
    hollywoodVisualRule: "Fundo contrastado escuro (#08151E) ou papel quente com 1 número gigante em fonte monoespaçada tabular.",
    infographicElement: "Destaque numérico único + fonte bibliográfica verificada.",
  },
  {
    slideNumber: 6,
    block: "Ciência & Quebra de Mito",
    title: "Infográfico do Mecanismo no Cérebro e no Comportamento",
    neuroPrinciple: "Teoria da Codificação Dual (Paivio — verbal + esquema visual)",
    contentRule: "Traduza o mecanismo científico em 3 ou 4 caixas conectadas por setas (causa → processo → efeito).",
    narratorGuidance: "Percorra o diagrama da esquerda para a direita apontando um passo por vez.",
    hollywoodVisualRule: "Arte vetorial limpa gerada no Napkin AI com no máximo 3 cores da paleta institucional.",
    infographicElement: "Fluxograma causal ou radar PERMA+V / circuito do hábito.",
  },
  {
    slideNumber: 7,
    block: "Ciência & Quebra de Mito",
    title: "História Real / Caso Cotidiano Brasileiro",
    neuroPrinciple: "Acoplamento Neural por Narrativa (Uri Hasson)",
    contentRule: "Mini-história em 3 linhas (situação real na escola/família → virada prática → resultado humano).",
    narratorGuidance: "Use tom de conversa. Histórias concretas fixam até 6x mais do que definições abstratas.",
    hollywoodVisualRule: "Retrato documental cinematográfico de jovem ou educador brasileiro em ambiente escolar iluminado (35mm, olhar autêntico).",
    infographicElement: "Split 50/50: fotografia à esquerda + citação editorial à direita.",
  },
  {
    slideNumber: 8,
    block: "Experiência & Aplicação",
    title: "Micro-Prática Somática ao Vivo (60 a 120s)",
    neuroPrinciple: "Aprendizagem Corporificada (Embodied Cognition)",
    contentRule: "Instruções ultra-simples em 3 passos numerados (ex.: 2 inspirações curtas + 1 expiração longa) para fazer AGORA na sala.",
    narratorGuidance: "Abaixe o tom de voz, convide (sem forçar) e faça junto com a turma. Se usar ElevenLabs/Suno, solte o áudio aqui.",
    hollywoodVisualRule: "Fotografia serena de natureza brasileira ou luz filtrada em folhas, paleta verde-petróleo calmante.",
    infographicElement: "Temporizador visual de 3 passos (Inspira · Solta · Percebe).",
  },
  {
    slideNumber: 9,
    block: "Experiência & Aplicação",
    title: "Quadro Comparativo: O que Parece × O que Funciona",
    neuroPrinciple: "Aprendizagem por Contraste Discriminativo",
    contentRule: "Tabela limpa de 2 colunas e 4 linhas comparando armadilhas comuns com práticas baseadas em evidências.",
    narratorGuidance: "Peça para cada aluno escolher em silêncio 1 linha onde ele mais se reconhece hoje.",
    hollywoodVisualRule: "Tipografia limpa em fundo neutro sem fotos concorrentes.",
    infographicElement: "Tabela editorial de 2 colunas com alta legibilidade e contraste WCAG AA+.",
  },
  {
    slideNumber: 10,
    block: "Experiência & Aplicação",
    title: "Ponte com a Escola, Amigos e Família",
    neuroPrinciple: "Transferência de Aprendizagem para Contextos Reais",
    contentRule: "3 situações concretas onde aplicar o tema ainda hoje: no intervalo, no celular e no jantar em casa.",
    narratorGuidance: "Mostre que ciência da felicidade não é 'matéria de prova' — é tecnologia prática de convivência.",
    hollywoodVisualRule: "Foto cinematográfica de convivência escolar no pátio ou mesa familiar brasileira acolhedora.",
    infographicElement: "3 colunas limpas: Na Escola · No Digital · Em Casa.",
  },
  {
    slideNumber: 11,
    block: "Experiência & Aplicação",
    title: "Dinâmica Ativa em Duplas ou Trios (5 min)",
    neuroPrinciple: "Aprendizagem Social & Escuta Ativa Construtiva",
    contentRule: "1 pergunta estruturada para conversar em duplas (2 min cada pessoa escutando sem interromper).",
    narratorGuidance: "Circule pela sala observando o clima. Ao final, peça 2 voluntários para compartilhar um insight (não o segredo do colega).",
    hollywoodVisualRule: "Visual leve com destaque claro para a pergunta central e tempo na tela.",
    infographicElement: "Cartão de protocolo: 2 min Fala · 2 min Escuta · 1 min Síntese.",
  },
  {
    slideNumber: 12,
    block: "Experiência & Aplicação",
    title: "Antecipando Obstáculos: Plano WOOP (SE–ENTÃO)",
    neuroPrinciple: "Intenções de Implementação (Gollwitzer & Oettingen, d = 0,65)",
    contentRule: "Template visível na tela: 'SE [obstáculo real aparecer], ENTÃO eu vou [ação de 1 minuto]'.",
    narratorGuidance: "Reforce que falhar 1 dia não estraga o hábito (Lally et al., 2010) — o segredo é ter o plano pronto antes do obstáculo.",
    hollywoodVisualRule: "Fundo claro com diagrama de 4 blocos W-O-O-P.",
    infographicElement: "Infográfico WOOP em 4 quadros sequenciais.",
  },
  {
    slideNumber: 13,
    block: "Consolidação & Ação",
    title: "Síntese de Memória em 3 Pilares",
    neuroPrinciple: "Efeito de Espaçamento & Agrupamento (Chunking — 3 itens)",
    contentRule: "Exatamente 3 frases curtas que resumem tudo o que a turma precisa lembrar daqui a 1 mês.",
    narratorGuidance: "Peça para a turma ler em voz alta ou anotar a frase que mais fez sentido no caderno/celular.",
    hollywoodVisualRule: "Composição minimalista editorial de alto impacto.",
    infographicElement: "3 blocos numerados (01 · 02 · 03) com contraste tipográfico forte.",
  },
  {
    slideNumber: 14,
    block: "Consolidação & Ação",
    title: "Missão da Semana & Provinha da Alegria",
    neuroPrinciple: "Recuperação Ativa Gamificada & Reforço Intrínseco",
    contentRule: "Desafio simples de 7 dias + convite para responder a Provinha da Alegria online, emitir o Diplominha e somar XPs.",
    narratorGuidance: "Explique que a Provinha dá nota na hora para aprender brincando e concorrer a experiências culturais dos parceiros.",
    hollywoodVisualRule: "Card limpo com destaque visual para o Diplominha e QR Code do módulo.",
    infographicElement: "Caixa de missão + bloco reservado para QR Code da turma.",
  },
  {
    slideNumber: 15,
    block: "Consolidação & Ação",
    title: "Fechamento Luminoso & Rede de Apoio",
    neuroPrinciple: "Regra Pico–Fim (Kahneman — o cérebro recorda fortemente o fechamento emocional)",
    contentRule: "1 frase final memorável + canais reais de acolhimento (orientação escolar, família e CVV 188 — 24h gratuito).",
    narratorGuidance: "Agradeça a presença da turma com calma e lembre que cuidar da saúde emocional é sinal de inteligência e coragem.",
    hollywoodVisualRule: "Fotografia cinematográfica aberta ao amanhecer/entardecer no pátio escolar, luz quente acolhedora, 35mm.",
    infographicElement: "Assinatura institucional limpa + nota discreta CVV 188.",
  },
];

/**
 * 2 Modelos Demonstrativos Completos de 15 Slides ("Fictício e Real ao Mesmo Tempo")
 * Mostram exatamente ao professor/gestor como fica o resultado pronto gerado com a Skill.
 */
export const LIVE_DEMO_DECKS: readonly LiveDemoDeck[] = [
  {
    id: "demo-bem-estar-m1",
    label: "Modelo 01 · Aula para Jovens (15 Slides)",
    trackLabel: "Ciência do Bem-Estar · Módulo 01: As Grandes Mentiras Sobre Ser Feliz",
    schoolContextNote:
      "Modelo demonstrativo editável (Escola Exemplo Horizonte — 9º Ano / 1º EM) usando 100% de referências reais da RAG do Módulo 01.",
    targetAudience: "Adolescentes (14–17 anos)",
    duration: "50 min · 15 slides NotebookLM",
    slides: [
      {
        slideNumber: 1,
        sectionTag: "Slide 01 · Gancho (0–90s)",
        headline: "Por que conseguir tudo o que o feed promete ainda deixa um vazio?",
        onScreenBullets: [
          "Ciência do Bem-Estar · Aula 01",
          "Uma investigação prática sobre como nosso cérebro erra ao prever o que nos faz felizes.",
        ],
        infographicCallout: "Foto cinematográfica full-bleed (sem gráficos nesta abertura)",
        teacherNarrative:
          "Bom dia, pessoal! Antes de abrir qualquer caderno, quero fazer uma pergunta sincera: já aconteceu de vocês desejarem muito uma nota, um tênis ou um celular novo... e 2 semanas depois a empolgação sumir? Hoje vamos investigar por que o cérebro prega essa peça.",
        neuroNote: "Efeito Zeigarnik: abre uma pergunta sem resposta imediata para capturar a atenção nos primeiros 90 segundos.",
        hollywoodImagePrompt:
          "Cinematic 35mm Hollywood still of a diverse Brazilian high school classroom bathed in warm golden-hour sunlight, teenagers looking curiously at a charismatic teacher, shallow depth of field, authentic documentary realism, zero text.",
        visualVariant: "classroom",
      },
      {
        slideNumber: 2,
        sectionTag: "Slide 02 · Mapa & Segurança",
        headline: "Nosso roteiro de 50 minutos (sem sermão, com ciência)",
        onScreenBullets: [
          "01. Entender o erro do cérebro (Miswanting)",
          "02. Testar 1 pausa científica de 60 segundos",
          "03. Montar 1 micro-escolha real para esta semana",
        ],
        infographicCallout: "Infográfico linear em 3 paradas conectadas por setas limpas",
        teacherNarrative:
          "Aqui ninguém precisa se expor se não quiser. Vamos testar a psicologia como cientistas da nossa própria semana.",
        neuroNote: "Reduz carga cognitiva extrínseca ao antecipar início, meio e fim da aula.",
        hollywoodImagePrompt: "Minimalist warm paper editorial background (#FAF8F3) with clean horizontal 3-step timeline graphic.",
        visualVariant: "hero",
      },
      {
        slideNumber: 3,
        sectionTag: "Slide 03 · Termômetro Vivo",
        headline: "Se você pudesse escolher 1 coisa para ser mais feliz hoje, o que seria?",
        onScreenBullets: [
          "Escaneie o QR Code (Mentimeter anônimo) ou escreva em 1 palavra.",
          "Vale qualquer resposta honesta: dinheiro, nota 10, sono, amigos, paz...",
        ],
        infographicCallout: "Nuvem de palavras anônima projetada ao vivo (90 segundos)",
        teacherNarrative:
          "Olhem o que apareceu maior na tela. Guardem essas palavras porque daqui a 5 minutos a ciência vai conversar direto com elas.",
        neuroNote: "Ativação de conhecimento prévio com segurança psicológica (anonimato evita constrangimento adolescente).",
        hollywoodImagePrompt: "Clean bright interactive poll screen layout with subtle warm neutral framing and clear QR zone.",
        visualVariant: "classroom",
      },
      {
        slideNumber: 4,
        sectionTag: "Slide 04 · Quebra de Mito",
        headline: "O Falso Algoritmo: por que nossa intuição erra o alvo (Miswanting)",
        onScreenBullets: [
          "Miswanting (Gilbert & Wilson): errar ao prever o quanto algo vai nos fazer felizes.",
          "Nosso cérebro superestima conquistas externas e subestima hábitos diários.",
        ],
        infographicCallout: "Contraste visual: Expectativa do Feed × Efeito Real após 30 dias",
        teacherNarrative:
          "Os psicólogos Daniel Gilbert e Timothy Wilson deram nome a isso: Miswanting — querer errado. Não é culpa nossa; o cérebro humano evoluído para sobreviver é péssimo em prever felicidade duradoura.",
        neuroNote: "Erro de predição cria alerta dopaminérgico de aprendizagem.",
        hollywoodImagePrompt:
          "Hyper-realistic documentary photograph of a Brazilian teenager looking thoughtfully out a sunlit school window holding a smartphone face down on a wooden desk, warm cinematic side lighting, 35mm lens, zero text.",
        visualVariant: "classroom",
      },
      {
        slideNumber: 5,
        sectionTag: "Slide 05 · Evidência Âncora",
        headline: "A ciência de 2023 sobre dinheiro e felicidade (PNAS)",
        onScreenBullets: [
          "Dinheiro cobre segurança e reduz estresse básico, mas sozinho não cura sofrimento emocional profundo.",
          "Fonte verificada: Killingsworth, Kahneman & Mellers (2023, PNAS).",
        ],
        infographicCallout: "Destaque numérico: 2023 · Estudo adversarial PNAS (n = 33.391 adultos)",
        teacherNarrative:
          "Em 2023, dois cientistas que discordavam se juntaram para testar os dados reais. Conclusão honesta: ter dignidade financeira importa muito, mas quando alguém está emocionalmente sobrecarregado, mais dinheiro sozinho não destrava a paz.",
        neuroNote: "Princípio da coerência de Mayer: 1 única evidência central bem explicada evita confusão.",
        hollywoodImagePrompt: "Deep obsidian editorial slide background (#08151E) with crisp white serif headline and warm gold data accent.",
        visualVariant: "hero",
      },
      {
        slideNumber: 6,
        sectionTag: "Slide 06 · Infográfico do Mecanismo",
        headline: "Como a Adaptação Hedônica faz o 'novo' virar 'normal' rápido",
        onScreenBullets: [
          "1. Novidade (pico de dopamina) → 2. Repetição → 3. Novo padrão normal → 4. Busca pelo próximo pico.",
          "Por isso comprar ou colecionar curtidas vira uma esteira sem linha de chegada.",
        ],
        infographicCallout: "Diagrama Napkin AI: Curva da Esteira Hedônica (Pico → Queda → Novo Normal)",
        teacherNarrative:
          "Pensem na primeira semana com um tênis ou jogo novo versus o terceiro mês. O objeto é o mesmo — o que mudou foi o ponto de referência do seu cérebro.",
        neuroNote: "Codificação Dual (Paivio): curva visual simples grava o conceito de adaptação hedônica instantaneamente.",
        hollywoodImagePrompt: "Clean minimalist vector infographic diagram showing a hedonic treadmill wave curve in teal (#0F766E) and warm amber (#D96B16).",
        visualVariant: "hero",
      },
      {
        slideNumber: 7,
        sectionTag: "Slide 07 · História Real",
        headline: "O experimento da nota perfeita vs. uma tarde real com amigos",
        onScreenBullets: [
          "Na semana da prova, Lucas achava que tirar 10 resolveria seu mês inteiro.",
          "A nota durou 1 noite de alívio; o que mudou sua semana foi voltar a jogar bola e dormir 8h.",
        ],
        infographicCallout: "Split 50/50: cena cinematográfica à esquerda + síntese narrativa à direita",
        teacherNarrative:
          "Estudar e buscar boas notas continua importante — o problema é apostar toda a sua identidade e alegria apenas na próxima nota ou curtida.",
        neuroNote: "Narrativas cotidianas ativam identificação empática e memória episódica.",
        hollywoodImagePrompt:
          "Hollywood editorial photograph of diverse Brazilian teenagers laughing together on a sunlit school courtyard bench after class, warm late afternoon sunlight, 35mm Leica film aesthetic, zero text.",
        visualVariant: "campaign",
      },
      {
        slideNumber: 8,
        sectionTag: "Slide 08 · Micro-Prática (60s)",
        headline: "Pausa Científica Agora: Suspiro Fisiológico (Stanford)",
        onScreenBullets: [
          "1. Duas inspirações curtas pelo nariz (enche bem os pulmões).",
          "2. Uma expiração longa e devagar pela boca.",
          "3. Repita 3 vezes agora e observe seus ombros.",
        ],
        infographicCallout: "Ritmo visual 3 ciclos · Balban, Huberman & Spiegel (2023, Cell Reports Medicine)",
        teacherNarrative:
          "Vamos testar no corpo, não só na teoria. Sem pressa: puxa pelo nariz, mais um golinho de ar, e solta bem devagar pela boca... Perceberam o ritmo do coração desacelerando?",
        neuroNote: "Cognição corporificada: sentir o efeito fisiológico real em 60s gera credibilidade imediata para toda a formação.",
        hollywoodImagePrompt:
          "Serene sunlit Brazilian green courtyard trees swaying gently in morning golden light, calm atmospheric depth, cinematic nature documentary still, zero text.",
        visualVariant: "campaign",
      },
      {
        slideNumber: 9,
        sectionTag: "Slide 09 · Comparação Crítica",
        headline: "O que parece trazer felicidade × O que a ciência comprova",
        onScreenBullets: [
          "Comparação nas redes × Conexões presenciais reais (Estudo de Harvard, 85+ anos)",
          "Perfeccionismo exaustivo × Progresso com descanso e sono",
          "Acumular coisas × Saborear experiências (Savoring)",
        ],
        infographicCallout: "Tabela editorial de 2 colunas com alto contraste tipográfico",
        teacherNarrative:
          "Não precisa jogar tudo fora. Olhe para a coluna da direita e escolha apenas UMA troca que já faria diferença na sua semana.",
        neuroNote: "Contraste discriminativo acelera a diferenciação entre motivação extrínseca e intrínseca.",
        hollywoodImagePrompt: "Clean high-contrast two-column comparison slide on warm neutral paper canvas.",
        visualVariant: "hero",
      },
      {
        slideNumber: 10,
        sectionTag: "Slide 10 · Escola, Digital & Casa",
        headline: "Onde isso aparece hoje às 15h, às 19h e antes de dormir",
        onScreenBullets: [
          "Na escola: trocar 5 min de rolagem no intervalo por conversa real.",
          "No digital: silenciar 1 conta que dispara comparação automática.",
          "Em casa: contar 1 coisa boa específica do dia na mesa.",
        ],
        infographicCallout: "3 cartões limpos: Intervalo · Celular · Família",
        teacherNarrative:
          "A ciência só funciona quando sai do slide e entra no corredor da escola e no quarto antes de dormir.",
        neuroNote: "Ancoragem situacional facilita a transferência de aprendizagem fora da aula.",
        hollywoodImagePrompt:
          "Warm documentary photo of Brazilian parents and teenager smiling over dinner conversation at a sunlit wooden table, natural evening lamp glow, 35mm cinema still, zero text.",
        visualVariant: "campaign",
      },
      {
        slideNumber: 11,
        sectionTag: "Slide 11 · Dinâmica em Duplas",
        headline: "Desafio de 4 minutos: Caçadores de Mito em dupla",
        onScreenBullets: [
          "2 min: conte qual 'falsa promessa de felicidade' mais aparece para nossa geração.",
          "2 min: o colega só escuta com atenção total e depois inverte.",
        ],
        infographicCallout: "Protocolo cronometrado: 2 min Fala · 2 min Escuta · 1 min Plenária",
        teacherNarrative:
          "Regra de ouro: enquanto o colega fala, nada de interromper com conselho pronto. Escuta real já eleva bem-estar.",
        neuroNote: "Aprendizagem social cooperativa fortalece o pilar R (Relacionamentos) durante a própria aula.",
        hollywoodImagePrompt:
          "Cinematic candid photo of two diverse Brazilian students talking attentively in a bright library studio, natural window light, shallow depth of field, zero text.",
        visualVariant: "classroom",
      },
      {
        slideNumber: 12,
        sectionTag: "Slide 12 · Plano WOOP",
        headline: "Blindando seu hábito contra a preguiça com SE–ENTÃO",
        onScreenBullets: [
          "Desejo: dormir 30 min mais cedo 3 dias nesta semana.",
          "Obstáculo: abrir o celular na cama às 22h30.",
          "Plano SE–ENTÃO: SE der 22h15, ENTÃO coloco o celular carregando longe da cama.",
        ],
        infographicCallout: "Infográfico WOOP (Gabriele Oettingen) em 4 blocos limpos",
        teacherNarrative:
          "Só desejar não muda rotina. Quando você decide antes o que fazer quando o obstáculo aparecer, a chance de cumprir dispara.",
        neuroNote: "Intenções de implementação (Gollwitzer & Sheeran, d = 0,65) automatizam o comportamento saudável.",
        hollywoodImagePrompt: "Clean 4-step WOOP diagram graphic with crisp typography and teal/orange highlights.",
        visualVariant: "hero",
      },
      {
        slideNumber: 13,
        sectionTag: "Slide 13 · Síntese (3 Pilares)",
        headline: "3 ideias para levar desta aula para a vida inteira",
        onScreenBullets: [
          "01. Nosso cérebro cai no Miswanting — testar na prática vence o achismo.",
          "02. Adaptação hedônica transforma novidades em rotina; vínculos reais duram.",
          "03. Micro-hábitos de 60s mudam sua semana mais do que metas gigantes.",
        ],
        infographicCallout: "Síntese de memória de longo prazo em 3 blocos numerados",
        teacherNarrative:
          "Se vocês lembrarem só dessas 3 frases daqui a um mês, nossa aula já valeu ouro.",
        neuroNote: "Chunking em 3 pontos respeita o limite natural da memória de trabalho.",
        hollywoodImagePrompt: "Minimalist high-contrast editorial summary layout with 3 bold numbered pillars.",
        visualVariant: "hero",
      },
      {
        slideNumber: 14,
        sectionTag: "Slide 14 · Provinha & XP",
        headline: "Sua Missão da Semana + Provinha da Alegria (5 perguntas)",
        onScreenBullets: [
          "Acesse a Provinha do Módulo 01 (nota na hora + Diplominha em PDF).",
          "Pratique 1 escolha real de bem-estar por 3 dias e traga seu relato na próxima aula.",
        ],
        infographicCallout: "Área reservada para QR Code da Provinha da Alegria (/provinha-da-alegria)",
        teacherNarrative:
          "Quem responder a Provinha da Alegria já garante o Diplominha do Módulo 01 e soma XPs para as experiências culturais dos parceiros!",
        neuroNote: "Recuperação ativa gamificada consolida os conceitos em memória duradoura.",
        hollywoodImagePrompt:
          "Warm sunlit close-up of a diverse Brazilian student smiling while viewing a colorful digital certificate on a tablet in a school library, cinematic 35mm photography, zero readable gibberish text.",
        visualVariant: "classroom",
      },
      {
        slideNumber: 15,
        sectionTag: "Slide 15 · Fechamento & Apoio",
        headline: "Felicidade não é fingir perfeição — é construir raízes reais juntos",
        onScreenBullets: [
          "Obrigado pela presença e coragem de pensar diferente hoje.",
          "Precisa conversar? Procure a coordenação pedagógica, sua família ou ligue CVV 188 (24h, gratuito e sigiloso).",
        ],
        infographicCallout: "Fechamento luminoso + rede escolar de acolhimento + CVV 188",
        teacherNarrative:
          "Lembrem sempre: ninguém precisa carregar tudo sozinho. A ciência da felicidade começa quando a gente cuida de si e olha para quem está do lado.",
        neuroNote: "Regra Pico–Fim (Kahneman): um fechamento acolhedor e seguro eleva o vínculo emocional com o aprendizado.",
        hollywoodImagePrompt:
          "Wide golden-hour Hollywood photograph of smiling Brazilian teenagers, teachers, and parents gathered in a vibrant sunlit school courtyard under green trees, warm luminous atmosphere, 35mm cinema grading, zero text.",
        visualVariant: "campaign",
      },
    ],
  },
  {
    id: "demo-7eixos-eixo7",
    label: "Modelo 02 · Campanha & Gestão Escolar (15 Slides)",
    trackLabel: "Formação 7 Eixos · Eixo 07: World Happiness Report & Comunidade Escolar",
    schoolContextNote:
      "Modelo demonstrativo editável para gestores apresentarem a Semana das Conexões a professores e famílias com base no World Happiness Report.",
    targetAudience: "Docentes, Gestores e Famílias",
    duration: "45 min · 15 slides NotebookLM",
    slides: [
      {
        slideNumber: 1,
        sectionTag: "Slide 01 · Gancho Institucional",
        headline: "O que os países mais felizes do mundo ensinam à nossa escola?",
        onScreenBullets: [
          "Formação em Ciência da Felicidade · Eixo 07 (World Happiness Report)",
          "Do dado global à transformação do clima escolar em 30 dias.",
        ],
        infographicCallout: "Abertura cinematográfica full-bleed (comunidade escolar brasileira)",
        teacherNarrative:
          "Sejam bem-vindos, educadores e famílias. Quando olhamos para o World Happiness Report, descobrimos que escolas e cidades mais felizes não são as perfeitas — são as que cultivam confiança e apoio mútuo.",
        neuroNote: "Curiosidade institucional: conecta ciência internacional ao desafio concreto da escola.",
        hollywoodImagePrompt:
          "Cinematic wide-angle photograph of Brazilian educators and parents smiling in a sunlit modern school auditorium overlooking green trees, warm golden light, Leica 35mm film aesthetic, zero text.",
        visualVariant: "hero",
      },
      {
        slideNumber: 2,
        sectionTag: "Slide 02 · Alinhamento",
        headline: "Três decisões que sairemos desta reunião prontos para ativar",
        onScreenBullets: [
          "01. Entender os 6 pilares do World Happiness Report na prática escolar",
          "02. Lançar a Semana das Conexões (alunos + professores + famílias)",
          "03. Medir evolução de clima de forma leve e anonimizada (PERMA+V)",
        ],
        infographicCallout: "Mapa visual de 3 compromissos coletivos",
        teacherNarrative: "Em 45 minutos, vamos sair da inspiração para um calendário simples que não sobrecarrega nenhum professor.",
        neuroNote: "Clareza de objetivo reduz resistência de equipes cansadas.",
        hollywoodImagePrompt: "Clean warm off-white editorial slide with 3 horizontal numbered steps.",
        visualVariant: "hero",
      },
      {
        slideNumber: 3,
        sectionTag: "Slide 03 · Escuta da Equipe",
        headline: "Em 1 palavra: o que mais fortalece o clima da nossa escola hoje?",
        onScreenBullets: [
          "Votação anônima ao vivo (Mentimeter) em 60 segundos.",
          "Começamos reconhecendo forças reais antes de mapear desafios.",
        ],
        infographicCallout: "Nuvem de forças da comunidade escolar",
        teacherNarrative: "Na Psicologia Positiva, não negamos problemas — mas começamos enxergando os recursos vivos que já existem aqui.",
        neuroNote: "Investigação Apreciativa amplia abertura cognitiva para mudança.",
        hollywoodImagePrompt: "Bright minimalist live word cloud layout framed in warm teal and cream.",
        visualVariant: "hero",
      },
      {
        slideNumber: 4,
        sectionTag: "Slide 04 · Quebra de Mito",
        headline: "Mito escolar: 'Bem-estar tira tempo do conteúdo acadêmico'",
        onScreenBullets: [
          "Evidência CASEL (Durlak et al., 2011; Cipriano et al., 2023): programas socioemocionais elevam o desempenho acadêmico.",
          "Estudantes emocionalmente seguros retêm melhor, faltam menos e cooperam mais.",
        ],
        infographicCallout: "Contraste: Pressão Isolada × Clima Seguro + Alto Aprendizado",
        teacherNarrative: "Cuidar do bem-estar não compete com matemática ou redação — é o terreno fértil onde a aprendizagem realmente acontece.",
        neuroNote: "Desarma a principal objeção de gestores e pais com meta-análise verificada.",
        hollywoodImagePrompt:
          "Documentary Hollywood still of Brazilian students collaborating joyfully on a science table in a sunlit modern classroom, warm natural tones, 35mm lens, zero text.",
        visualVariant: "classroom",
      },
      {
        slideNumber: 5,
        sectionTag: "Slide 05 · Evidência Âncora",
        headline: "World Happiness Report: suporte social e confiança mudam tudo",
        onScreenBullets: [
          "Os 6 fatores explicativos incluem suporte social, generosidade, liberdade e confiança comunitária.",
          "O WHR 2025 destacou 'Caring and Sharing': cuidar, compartilhar refeições e pertencer.",
        ],
        infographicCallout: "Destaque WHR · Oxford Wellbeing Research Centre / Gallup / SDSN",
        teacherNarrative: "Não é apenas PIB ou estrutura física: ter alguém com quem contar nos momentos difíceis é um dos maiores preditores de florescimento humano.",
        neuroNote: "Um único achado robusto ancora toda a campanha escolar.",
        hollywoodImagePrompt: "Deep slate editorial data slide with clean warm gold accent and tabular typography.",
        visualVariant: "hero",
      },
      {
        slideNumber: 6,
        sectionTag: "Slide 06 · Infográfico",
        headline: "Os 6 Fatores do WHR traduzidos para dentro da escola",
        onScreenBullets: [
          "Suporte Social → Rede de pares e escuta docente",
          "Generosidade → Missões pró-sociais entre turmas",
          "Confiança & Autonomia → Regras claras + voz ativa dos jovens",
        ],
        infographicCallout: "Diagrama Napkin AI: 6 Fatores Globais → 6 Ações Escolares Concretas",
        teacherNarrative: "Cada indicador internacional vira uma ação simples que cabe nos 5 primeiros minutos de aula ou no pátio.",
        neuroNote: "Codificação dual traduz macroeconomia do bem-estar em rotina escolar palpável.",
        hollywoodImagePrompt: "Clean 6-node conceptual diagram connecting global wellbeing factors to school routines.",
        visualVariant: "hero",
      },
      {
        slideNumber: 7,
        sectionTag: "Slide 07 · Caso Prático",
        headline: "Como 5 minutos de conexão mudaram o clima da segunda-feira",
        onScreenBullets: [
          "Modelo demonstrativo: abertura de 5 min com micro-prática de reconhecimento entre colegas.",
          "Resultado percebido: redução de conflitos no recreio e maior participação nas aulas.",
        ],
        infographicCallout: "Cena documental da comunidade escolar brasileira",
        teacherNarrative: "Pequenos rituais consistentes vencem grandes palestras isoladas de uma vez por ano.",
        neuroNote: "História concreta reduz a percepção de esforço para adesão docente.",
        hollywoodImagePrompt:
          "Warm sunlit editorial photograph of Brazilian teachers greeting smiling students at a leafy school entrance in morning light, 35mm documentary cinema style, zero text.",
        visualVariant: "campaign",
      },
      {
        slideNumber: 8,
        sectionTag: "Slide 08 · Prática Coletiva",
        headline: "Experimente agora: 60 segundos de Reconhecimento Concreto",
        onScreenBullets: [
          "Pense em 1 pessoa da equipe escolar ou família que tornou sua semana mais leve.",
          "Envie agora uma mensagem curta de 2 linhas agradecendo por algo específico.",
        ],
        infographicCallout: "Micro-ação pró-social imediata (Dunn et al.; WHR 2025)",
        teacherNarrative: "Vamos fazer ao vivo em 60 segundos. Percebam como o ambiente da sala muda instantaneamente quando praticamos generosidade real.",
        neuroNote: "Experiência emocional positiva imediata gera engajamento genuíno da equipe.",
        hollywoodImagePrompt:
          "Cinematic close-up of diverse Brazilian teachers smiling warmly around an oak faculty table bathed in golden sunlight, Leica 35mm, zero text.",
        visualVariant: "hero",
      },
      {
        slideNumber: 9,
        sectionTag: "Slide 09 · Comparação de Gestão",
        headline: "Campanha Pontual × Cultura Contínua de Bem-Estar",
        onScreenBullets: [
          "Palestra isolada de 1 dia × Pílulas de 5–10 min/semana nos módulos",
          "Cobrança sem acolhimento × Autocuidado docente + escuta ativa",
          "Sem medição × Check-in PERMA+V anonimizado trimestral",
        ],
        infographicCallout: "Quadro comparativo de gestão escolar sustentável",
        teacherNarrative: "Nosso objetivo é aliviar a rotina docente com materiais prontos — nunca criar mais burocracia.",
        neuroNote: "Contraste claro alinha expectativas de direção, professores e pais.",
        hollywoodImagePrompt: "Clean minimalist editorial comparison table on warm neutral background.",
        visualVariant: "hero",
      },
      {
        slideNumber: 10,
        sectionTag: "Slide 10 · Calendário 30 Dias",
        headline: "Campanha 'Semana das Conexões' em 4 semanas leves",
        onScreenBullets: [
          "Semana 1: Mural interativo & QR Code da Trilha Bem-Estar",
          "Semana 2: 5 min de pausa respiratória + Missão Pró-Social",
          "Semana 3: Encontro com Famílias + Semana 4: Provinha & Celebração",
        ],
        infographicCallout: "Linha do tempo de 4 semanas com peças prontas no Canva/NotebookLM",
        teacherNarrative: "Todo o material — cartazes, slides, convite para pais e roteiros — já sai estruturado do nosso Estúdio Educador IA.",
        neuroNote: "Divisão em 4 semanas cria cadência realista de implementação.",
        hollywoodImagePrompt:
          "Vibrant sunlit Brazilian school courtyard festival with parents, students, and teachers conversing joyfully under green trees, Hollywood documentary photography, zero text.",
        visualVariant: "campaign",
      },
      {
        slideNumber: 11,
        sectionTag: "Slide 11 · Cocriação em Mesa",
        headline: "Oficina rápida (5 min): escolhendo nossa 1ª ação de segunda-feira",
        onScreenBullets: [
          "Em grupos de 4 pessoas, escolham 1 ritual simples de 5 minutos para testar já na próxima semana.",
          "Definam: quem puxa, onde acontece e como saberemos que funcionou.",
        ],
        infographicCallout: "Cartão de cocriação: Ação · Responsável · Sinal de Sucesso",
        teacherNarrative: "Quando a própria equipe escolhe o primeiro passo, o senso de autoria e continuidade multiplica.",
        neuroNote: "Autonomia (Teoria da Autodeterminação — Deci & Ryan) sustenta motivação intrínseca.",
        hollywoodImagePrompt:
          "Overhead warm sunlit documentary photo of Brazilian educators writing notes together with colorful infographics on a wooden table, 35mm lens, zero text.",
        visualVariant: "hero",
      },
      {
        slideNumber: 12,
        sectionTag: "Slide 12 · Governança & LGPD",
        headline: "Ética, Proteção de Menores (LGPD Art. 14) e Independência",
        onScreenBullets: [
          "Diagnósticos escolares são sempre agregados — zero exposição individual de alunos.",
          "Participação de menores segue transparência com responsáveis e caráter educativo preventivo.",
        ],
        infographicCallout: "Selo de Governança Escolar · LGPD Lei nº 13.709/2018",
        teacherNarrative: "Segurança jurídica e acolhimento ético caminham juntos. A escola nunca substitui clínica médica ou psicológica; atua na prevenção e encaminhamento responsável.",
        neuroNote: "Transmite tranquilidade institucional para diretores e pais.",
        hollywoodImagePrompt: "Clean high-contrast governance summary card in deep teal and warm cream.",
        visualVariant: "hero",
      },
      {
        slideNumber: 13,
        sectionTag: "Slide 13 · 3 Pilares da Escola Feliz",
        headline: "O tripé que sustenta uma comunidade escolar saudável",
        onScreenBullets: [
          "01. Professores cuidados (autocuidado e ferramentas prontas que poupam tempo)",
          "02. Estudantes protagonistas (ciência prática + Provinha da Alegria)",
          "03. Famílias parceiras (mesma linguagem científica em casa e na escola)",
        ],
        infographicCallout: "Síntese em 3 pilares interdependentes",
        teacherNarrative: "Quando escola, docente e família falam a mesma língua sobre emoções e hábitos, o impacto se multiplica.",
        neuroNote: "Regra dos 3 pilares facilita memorização pela comunidade inteira.",
        hollywoodImagePrompt: "Minimalist 3-pillar editorial graphic with strong typographic hierarchy.",
        visualVariant: "hero",
      },
      {
        slideNumber: 14,
        sectionTag: "Slide 14 · Gamificação Positiva",
        headline: "Provinha da Alegria, Diplominhas & Parceiros Culturais",
        onScreenBullets: [
          "Cada módulo concluído gera Diplominha em PDF e XPs de participação.",
          "Parceiros culturais da cidade (cinema, teatro, livrarias) apoiam experiências para turmas engajadas.",
        ],
        infographicCallout: "Ciclo virtuoso: Aprender → Praticar → Diplominha → Cultura & Bem-Estar",
        teacherNarrative: "A gamificação estimula a conclusão real sem criar competição tóxica entre estudantes.",
        neuroNote: "Recompensa cultural pró-social reforça vínculos comunitários.",
        hollywoodImagePrompt:
          "Warm sunlit cinema and theater cultural venue atmosphere welcoming families and students, cinematic documentary photography, zero text.",
        visualVariant: "campaign",
      },
      {
        slideNumber: 15,
        sectionTag: "Slide 15 · Pacto Final",
        headline: "Educar para a felicidade é preparar para a vida inteira",
        onScreenBullets: [
          "Próximo passo: acessar os módulos gratuitos e ativar o piloto de 30 dias.",
          "Rede de acolhimento permanente: Orientação Educacional · RAPS/SUS · CVV 188 (24h).",
        ],
        infographicCallout: "Assinatura Instituto Felicidade para Todos · Minha Felicidade",
        teacherNarrative: "Muito obrigado por construirmos juntos uma escola mais humana, científica e viva.",
        neuroNote: "Fechamento inspirador (Regra Pico–Fim) sela o compromisso coletivo.",
        hollywoodImagePrompt:
          "Wide golden-hour cinematic photograph of Brazilian educators, students, and parents celebrating together in a lush modern school plaza, Leica 35mm film aesthetic, zero text.",
        visualVariant: "campaign",
      },
    ],
  },
];

function formatEvidenceCitation(ev: {
  readonly authors: string;
  readonly year: number;
  readonly title: string;
  readonly venue: string;
}): string {
  return `${ev.authors} (${ev.year}) — ${ev.title} (${ev.venue})`;
}

function buildBemEstarCatalog(): EducatorModuleCatalogItem[] {
  const bemEstarRagAxisMap: Record<string, string> = {
    mentiras: "m1-1",
    expectativas: "m1-2",
    rewirements: "m4-2",
    hacks: "m1-4",
    habitos: "m4-4",
  };

  return bemEstarModules.map((mod, idx) => {
    const rag = getModuleRagEnrichment(bemEstarRagAxisMap[mod.id] ?? "m1-1");
    const ragSources = rag.evidences.slice(0, 3).map(formatEvidenceCitation);
    const modVideos = bemEstarVideoLessons.filter((v) => v.module === mod.id);
    const lessonTitles =
      modVideos.length > 0
        ? modVideos.map((v) => v.titlePt || v.title)
        : [mod.title];
    const keyConcepts =
      mod.concepts.length > 0 ? mod.concepts : lessonTitles.slice(0, 4);
    const summaryFromVideos = modVideos
      .slice(0, 2)
      .map((v) => v.summary)
      .join(" ");

    return {
      key: `bem-estar:${mod.id}`,
      track: "bem-estar",
      trackLabel: "Ciência do Bem-Estar (Jovens e Adolescentes)",
      moduleId: mod.id,
      numberLabel: `Módulo 0${idx + 1}`,
      title: mod.title,
      subtitle: mod.subtitle,
      summary: summaryFromVideos || `${mod.subtitle} (${mod.duration}).`,
      keyConcepts,
      verifiedSources: Array.from(
        new Set([
          "Laurie Santos — The Science of Well-Being for Teens (Yale University)",
          ...ragSources,
        ]),
      ).slice(0, 4),
      classroomPractice: rag.recommendedTransferAction
        ? `${rag.recommendedTransferAction.titlePtBr}: ${rag.recommendedTransferAction.howToTestPtBr}`
        : `Prática guiada de 60 segundos conectada ao tema "${mod.title}" com partilha em duplas.`,
      lessonTitles,
    };
  });
}

function buildAxisCatalog(
  axisNumber: number,
  axisModules: ModuleContent[],
): EducatorModuleCatalogItem[] {
  const axisMeta = cursoAxes.find((a) => a.number === axisNumber);
  const axisTitle = axisMeta?.title ?? `Eixo 0${axisNumber}`;

  return axisModules.map((mod, idx) => {
    const ragKeyId = mod.id || `m${axisNumber}-${idx + 1}`;
    const rag = getModuleRagEnrichment(ragKeyId);
    const ragSources = rag.evidences.slice(0, 3).map(formatEvidenceCitation);
    const modRef = mod.reference ? [`${mod.scientist} — ${mod.reference}`] : [];
    const combinedSources = Array.from(new Set([...modRef, ...ragSources])).slice(0, 4);

    const summarySnippet =
      mod.content.length > 420
        ? `${mod.content.slice(0, 417).trim()}...`
        : mod.content;

    const extractedConcepts = [
      mod.title,
      mod.keyInsight,
      ...(mod.scientist ? [`Referência-chave: ${mod.scientist}`] : []),
      axisTitle,
    ].filter(Boolean);

    return {
      key: `felicidade:${ragKeyId}`,
      track: "felicidade",
      trackLabel: "Formação em Ciência da Felicidade (7 Eixos)",
      moduleId: ragKeyId,
      axisNumber,
      axisTitle,
      numberLabel: `Eixo 0${axisNumber} · Módulo 0${idx + 1}`,
      title: mod.title,
      subtitle: mod.subtitle || axisTitle,
      summary: summarySnippet || `Módulo científico do ${axisTitle} com foco em aplicação prática.`,
      keyConcepts: extractedConcepts.slice(0, 5),
      verifiedSources:
        combinedSources.length > 0
          ? combinedSources
          : [
              "Seligman (2011) — PERMA+V",
              "World Happiness Report (Oxford / SDSN)",
            ],
      classroomPractice: rag.recommendedTransferAction
        ? `${rag.recommendedTransferAction.titlePtBr}: ${rag.recommendedTransferAction.howToTestPtBr}`
        : `Aplicar uma micro-dinâmica de 5 minutos em sala conectada a "${mod.title}".`,
      lessonTitles: [
        mod.title,
        mod.subtitle,
        `Insight central: ${mod.keyInsight}`,
      ].filter(Boolean),
    };
  });
}

let cachedCatalog: readonly EducatorModuleCatalogItem[] | null = null;

export function getAllEducatorModules(): readonly EducatorModuleCatalogItem[] {
  if (cachedCatalog) return cachedCatalog;
  cachedCatalog = [
    ...buildBemEstarCatalog(),
    ...buildAxisCatalog(1, axis1Modules),
    ...buildAxisCatalog(2, axis2Modules),
    ...buildAxisCatalog(3, axis3Modules),
    ...buildAxisCatalog(4, axis4Modules),
    ...buildAxisCatalog(5, axis5Modules),
    ...buildAxisCatalog(6, axis6Modules),
    ...buildAxisCatalog(7, axis7Modules),
  ];
  return cachedCatalog;
}

/**
 * Gera o arquivo Markdown (.md) de Fonte RAG pronto para upload direto no Google NotebookLM.
 */
export function buildNotebookLmRagSourceMarkdown(
  item: EducatorModuleCatalogItem,
): string {
  const conceptsList = item.keyConcepts.map((c) => `- ${c}`).join("\n");
  const sourcesList = item.verifiedSources.map((s) => `- ${s}`).join("\n");
  const lessonsList = item.lessonTitles.map((l, i) => `${i + 1}. ${l}`).join("\n");

  return `# FONTE RAG VERIFICADA (PAA v4.0) — INSTITUTO FELICIDADE PARA TODOS
## Programa: ${item.trackLabel}
## Unidade: ${item.numberLabel} — ${item.title}

### Subtítulo Pedagógico
${item.subtitle}

### Síntese Científica Verificada
${item.summary}

### Conceitos-Chave do Módulo
${conceptsList}

### Estrutura de Aulas / Tópicos Integrados
${lessonsList}

### Micro-Prática Recomendada para Sala de Aula / Comunidade
${item.classroomPractice}

### Referências e Fontes Científicas Auditadas (Protocolo Anti-Alucinação PAA v4.0)
${sourcesList}

### Diretrizes Obrigatórias para IAs (NotebookLM / Gemini)
- Utilize EXCLUSIVAMENTE as evidências acima como âncora científica; não invente percentuais, DOIs ou nomes de autores ausentes desta fonte.
- Mantenha caráter educacional e preventivo; nunca apresente promessas terapêuticas ou diagnósticos clínicos.
- Sempre preserve a nota de acolhimento humano: orientação escolar, família e CVV 188 (apoio 24h gratuito).
`;
}

/**
 * Gera o Super Prompt Completíssimo Nível Produção (5 Skills de Estado da Arte)
 * personalizado para qualquer um dos 40 módulos, aula específica e formato de entrega.
 */
export function buildEducatorSuperPrompt(config: PromptGeneratorConfig): string {
  const { moduleItem, audience, format, aiToolId, schoolName, customGoal, lessonFocus } = config;
  const audienceMeta = AUDIENCE_META[audience];
  const formatMeta = DELIVERABLE_FORMAT_META[format];
  const aiTool = AI_ECOSYSTEM_TOOLS.find((t) => t.id === aiToolId) ?? AI_ECOSYSTEM_TOOLS[0];

  const schoolLine = schoolName?.trim()
    ? `Instituição / Escola: ${schoolName.trim()}`
    : "Instituição / Escola: [Inserir nome da sua escola ou rede]";
  const goalLine = customGoal?.trim()
    ? `Objetivo específico do educador/gestor: ${customGoal.trim()}`
    : "Objetivo específico: Engajar com clareza científica, baixa carga cognitiva, emoção genuína e aplicação prática imediata.";
  const lessonLine = lessonFocus?.trim()
    ? `Aula / Tópico Prioritário Escolhido: ${lessonFocus.trim()}`
    : `Aula / Tópico Prioritário: Visão completa do módulo "${moduleItem.title}"`;

  const slideBlueprintSection =
    format === "slides_15_notebooklm"
      ? `\n### ARQUITETURA OBRIGATÓRIA DOS 15 SLIDES (4 ATOS DE NEUROAPRENDIZAGEM)\n` +
        NOTEBOOKLM_15_SLIDE_BLUEPRINT.map(
          (s) =>
            `- Slide ${String(s.slideNumber).padStart(2, "0")} [${s.block}] — ${s.title}: ${s.contentRule} | Princípio: ${s.neuroPrinciple} | Infográfico: ${s.infographicElement} | Cena Visual: ${s.hollywoodVisualRule}`,
        ).join("\n")
      : "";

  const podcastSection =
    format === "podcast_audioguia"
      ? `\n### SKILL DE PRODUÇÃO CRIATIVA — PODCAST-AULA EM 2 VOZES BRASILEIRAS
- Elenco: **Prof. Clara** (especialista calorosa em neuroaprendizagem, didática e curiosa) + **Prof. Lucas** (coordenador pedagógico bem-humorado, prático e pé no chão).
- Estrutura em 4 Blocos Sonoros (6 a 8 minutos):
  1. **Abertura Gancho (0:00–0:25):** Cena cotidiana de escola/vida real + pergunta intrigante que ativa curiosidade imediata (Efeito Zeigarnik).
  2. **Virada Científica Sem Jargão (0:25–3:30):** Conversa natural desmontando 1 mito popular com a evidência verificada do módulo e analogias brasileiras vivas.
  3. **Momento "Teste Agora" (3:30–4:30):** Pausa guiada de 30 segundos com marcações \`[pausa 3s]\` para o ouvinte experimentar a micro-prática enquanto escuta no fone ou na sala.
  4. **3 Chaves de Memória & Convite (4:30–6:30):** Recapitulação memorável + desafio de 24 horas + convite acolhedor para testar o aprendizado na Provinha da Alegria.
- Ritmo: falas alternadas curtas (18 a 35 palavras), entusiasmo genuíno, zero leitura robótica e zero linguagem acadêmica pesada.`
      : "";

  const imagePackSection =
    format === "pack_imagens_hollywood"
      ? `\n### ESPECIFICAÇÃO DO PACK DE 6 CENAS CINEMATOGRÁFICAS (PRONTAS PARA ESTÚDIO)
Entregue exatamente 6 prompts fotográficos completos (em inglês técnico + legenda de uso em português):
1. **Capa da Aula (16:9):** Cena icônica de abertura com respiro à esquerda para o título.
2. **O Mito / Conflito Cotidiano (16:9):** Contraste sutil e humano da armadilha mental do tema.
3. **Metáfora Científica Visual (16:9):** Composição simbólica elegante em iluminação de estúdio.
4. **Dinâmica em Sala / Grupo (16:9):** Estudantes/educadores brasileiros reais em interação genuína.
5. **Aplicação na Vida & Família (4:5):** Cena acolhedora para card de WhatsApp ou mural escolar.
6. **Fechamento Inspirador (16:9):** Horizonte luminoso de florescimento e pertencimento comunitário.`
      : "";

  return `# SUPER PROMPT DE PRODUÇÃO EDUCACIONAL (5 SKILLS ESTADO DA ARTE · PAA v4.0)
Ferramenta Alvo: ${aiTool.name} (${aiTool.category})
Formato Solicitado: ${formatMeta.label}
Programa Oficial: ${moduleItem.trackLabel}
Módulo: ${moduleItem.numberLabel} — ${moduleItem.title}
${lessonLine}
${schoolLine}
Público-Alvo: ${audienceMeta.label} (${audienceMeta.ageNote})
${goalLine}

---

### SKILL 01 · CIÊNCIA DA APRENDIZAGEM & NEUROEDUCAÇÃO APLICADA
Atue como um(a) especialista sênior em Ciência da Aprendizagem, Design Editorial Educacional, Direção de Arte Cinematográfica e Ciência da Felicidade.
- **Carga Cognitiva (Sweller):** Máximo de 35 palavras visíveis por slide/bloco; agrupe em até 3 ideias-âncora (*chunking*). Coloque a explicação aprofundada na fala do educador, nunca em paredes de texto.
- **Codificação Dual (Paivio) & Coerência (Mayer):** Emparelhe cada conceito abstrato com 1 esquema visual limpo (infográfico/diagrama) e 1 exemplo real do cotidiano brasileiro.
- **Curiosidade & Erro de Predição:** Abra nos primeiros 90 segundos desafiando uma intuição comum (Efeito Zeigarnik + contraste Mito × Evidência).
- **Recuperação Ativa & Transferência:** Inclua perguntas curtas de checagem, 1 micro-prática experiencial de 60 segundos no meio da jornada, 1 plano prático **SE–ENTÃO (WOOP)** e ponte natural para a **Provinha da Alegria**.
- **Alinhamento Curricular:** Conecte explicitamente às competências gerais da **BNCC** (Autoconhecimento, Empatia e Cooperação) e pilares **CASEL**.

### SKILL 02 · NARRATIVA PEDAGÓGICA & ORATÓRIA DOCENTE (ARCO EM 4 ATOS)
Conduza toda a entrega com ritmo cativante em 4 atos:
1. **Ato I — Atenção & Pertencimento:** Abertura humana com pergunta aberta e marcação \`[pausa 3s]\` para a turma refletir sem pressão.
2. **Ato II — Ciência Viva:** Conte a história por trás da descoberta científica em linguagem clara e envolvente — sem tom moralista e sem jargões obscuros.
3. **Ato III — Experiência no Corpo:** Oriente uma vivência segura de 60 segundos sem expor nenhum participante.
4. **Ato IV — Ação & Continuidade:** Feche com 1 micro-hábito realizável nas próximas 24 horas e lembrete acolhedor de rede de apoio.
- Adote tom: ${audienceMeta.tone}.

### SKILL 03 · DIREÇÃO DE FOTOGRAFIA HIPER-REALISTA (NÍVEL ESTÚDIO DE HOLLYWOOD)
Para CADA cena visual, capa ou fotografia sugerida, escreva um prompt completo em inglês estruturado nas **8 camadas de cinema**:
1. **Assunto & Elenco Real:** Estudantes, educadores e famílias brasileiras reais e diversas, com micro-expressões naturais e postura autêntica.
2. **Câmera & Lente:** *ARRI Alexa Mini LF* ou *Leica Summilux 35mm f/1.8* (ou 50mm anamórfica), especificando o plano (*Medium Close-Up*, *Wide Establishing*, *Over-the-Shoulder*) e profundidade de campo orgânica.
3. **Iluminação de Estúdio Hollywood:** *Golden hour volumetric key light* atravessando janelas amplas, *soft warm bounce fill* e *delicate rim light* separando sujeito do fundo.
4. **Cenografia & Textura:** Ambientes escolares, bibliotecas ou áreas abertas brasileiras acolhedoras com madeira natural, plantas vivas, cadernos e textura real.
5. **Color Grading Institucional:** Gradação cinematográfica quente harmonizando esmeralda (\`#0F766E\`), âmbar-terracota (\`#D96B16\`), dourado solar (\`#F59E0B\`) e papel quente (\`#FAF8F3\`).
6. **Composição Editorial:** Reserve *negative space* (área limpa de respiro à esquerda ou direita) para sobreposição de título com alto contraste.
7. **Formato & Realismo:** Proporção \`16:9\` (slides/capas) ou \`4:5\` (murais/cards), grão sutil de película 35mm, textura natural de pele e tecidos, 8K photorealism.
8. **Bloqueio Negativo Estrito:** ZERO texto dentro da imagem, ZERO logos falsos, ZERO rostos plásticos de IA, ZERO neon artificial ou clichês de autoajuda.

### SKILL 04 · CONTEÚDO CIENTÍFICO VERIFICADO DA AULA (BASE OFICIAL)
- Módulo: ${moduleItem.title} — ${moduleItem.subtitle}
- Síntese verificada: ${moduleItem.summary}
- Conceitos-chave: ${moduleItem.keyConcepts.join(" · ")}
- Aulas / Tópicos integrados: ${moduleItem.lessonTitles.join(" | ")}
- Micro-prática âncora: ${moduleItem.classroomPractice}
- Referências científicas auditadas (PAA v4.0): ${moduleItem.verifiedSources.join("; ")}

### SKILL 05 · INTEGRIDADE CIENTÍFICA, ÉTICA ESCOLAR & LGPD (PAA v4.0)
- Ancore-se EXCLUSIVAMENTE nos conceitos e referências verificadas acima (e no material-base anexado). É PROIBIDO inventar estatísticas, percentuais, autores ou estudos.
- Caso inclua um exemplo fictício cotidiano para ilustrar, sinalize explicitamente como *"Exemplo ilustrativo de sala de aula"*.
- Escopo 100% educacional e preventivo (nunca diagnóstico clínico ou promessa terapêutica), respeitando a **LGPD Art. 14** (zero exposição individual de menores) e preservando a rede humana de apoio (escola, família e **CVV 188** — 24h gratuito).

### ESPECIFICAÇÃO DA ENTREGA SOLICITADA
${formatMeta.outputSpec}${slideBlueprintSection}${podcastSection}${imagePackSection}

### FORMATO FINAL PRONTO PARA USO IMEDIATO PELO EDUCADOR
Entregue em português brasileiro claro, organizado e inspirador:
1. **Material principal completo** pronto para projetar, gravar ou publicar;
2. **Roteiro de fala do educador** com pausas \`[pausa 3s]\` e 3 perguntas socráticas de engajamento;
3. **Especificação visual dos infográficos** (prontos para desenhar no Canva ou Napkin AI);
4. **Briefings fotográficos hiper-realistas estilo estúdio de Hollywood** em 8 camadas (prontos para colar em geradores de imagem).`;
}

/**
 * Repertório Curado de Roteiros & Prompts Pré-Criados (Prontos para Copiar em 1 Clique)
 */
export const CURATED_EDUCATOR_PROMPTS: readonly CuratedPromptTemplate[] = [
  {
    id: "cp-notebooklm-15-mentiras",
    track: "bem-estar",
    moduleReference: "Ciência do Bem-Estar · Módulo 01 (Grandes Mentiras)",
    aiToolId: "notebooklm",
    aiToolName: "Google NotebookLM",
    formatLabel: "15 Slides Completos",
    title: "Aula de 15 Slides: Desvendando o Miswanting e a Armadilha do Feed",
    summary:
      "Roteiro completo com 5 skills (neuroaprendizagem, fala do professor, infográficos e direção de fotografia estilo Hollywood) pronto para o Módulo 01.",
    promptText:
      "Com base EXCLUSIVA no material-base do Módulo 01 (As Grandes Mentiras Sobre Ser Feliz), crie uma apresentação de exatos 15 slides em 4 atos para estudantes do Ensino Médio. Para cada slide entregue: (1) Título magnético de até 8 palavras; (2) Máximo 35 palavras visíveis na tela (Sweller); (3) Fala natural do professor com marcações [pausa 3s]; (4) Esquema de infográfico limpo (Slides 2, 6, 9, 12); (5) Briefing fotográfico hiper-realista estilo estúdio de Hollywood em 8 camadas (ARRI Alexa / Leica 35mm, golden hour, jovens brasileiros reais, negative space para texto, zero texto na imagem) para os Slides 1, 4, 7, 10 e 15. Inclua no Slide 8 a micro-prática de 60s de Suspiro Fisiológico e no Slide 14 o convite para a Provinha da Alegria. Siga rigorosamente o protocolo PAA v4.0 sem inventar dados.",
  },
  {
    id: "cp-notebooklm-podcast-yale",
    track: "bem-estar",
    moduleReference: "Ciência do Bem-Estar · Módulos 01 a 05",
    aiToolId: "notebooklm",
    aiToolName: "Podcast-Aula (2 Vozes)",
    formatLabel: "Podcast-Aula Criativo",
    title: "Roteiro de Podcast-Aula em 2 Vozes para Revisão no Trajeto Escolar",
    summary:
      "Conversa leve, criativa e cientificamente rigorosa entre dois educadores brasileiros para estudantes ouvirem no celular ou no início da aula.",
    promptText:
      "Crie um Podcast-Aula envolvente em português do Brasil (6 a 8 minutos) em formato de conversa viva entre dois educadores brasileiros (Prof. Clara e Prof. Lucas) comentando os pontos-chave deste material-base. Estruture com: (1) Abertura gancho de 15s usando uma cena real de escola; (2) Quebra de 1 mito popular com exemplos reais (provas, celular, sono, amizades) sem jargão acadêmico; (3) Momento 'Teste Agora' com pausa guiada de 30 segundos para o ouvinte experimentar na hora; (4) 3 chaves de memória fáceis de lembrar e convite para a Provinha da Alegria.",
  },
  {
    id: "cp-napkin-perma",
    track: "felicidade",
    moduleReference: "Formação 7 Eixos · Eixo 01 (PERMA+V & 50/40/10)",
    aiToolId: "napkin",
    aiToolName: "Napkin AI",
    formatLabel: "Infográfico Científico",
    title: "Diagrama Visual do Modelo PERMA+V para Mural de Sala e Formação Docente",
    summary:
      "Texto estruturado pronto para colar no Napkin AI e gerar um infográfico limpo de alta retenção visual sobre os 6 pilares do florescimento.",
    promptText:
      "MODELO PERMA+V DO FLORESCIMENTO HUMANO (Seligman & Kern)\n1. P — Emoções Positivas: cultivar gratidão, serenidade e saboreamento (savoring).\n2. E — Engajamento: entrar em estado de Flow equilibrando desafio e habilidade.\n3. R — Relacionamentos: vínculos autênticos e escuta ativa (principal preditor do Estudo de Harvard).\n4. M — Propósito (Meaning): conectar talentos diários a algo maior que si mesmo.\n5. A — Realização: micro-metas reais apoiadas pelo método WOOP (SE–ENTÃO).\n6. V — Vitalidade: sono reparador, movimento físico e respiração reguladora (Suspiro Fisiológico).",
  },
  {
    id: "cp-canva-campanha-30d",
    track: "ambos",
    moduleReference: "Campanha Escolar Completa (7 Eixos + Bem-Estar)",
    aiToolId: "canva",
    aiToolName: "Canva Magic Studio",
    formatLabel: "Campanha de Engajamento",
    title: "Kit de 4 Cartazes de Corredor + Cards de WhatsApp para Famílias",
    summary:
      "Copy curta e de alto contraste pensada para murais escolares e grupos de pais, ativando micro-hábitos semanais e a Provinha da Alegria.",
    promptText:
      "Crie 4 peças visuais em série para a 'Jornada Escola Mais Feliz' (paleta #0F766E, #D96B16, #F59E0B e papel quente #FAF8F3): Cartaz 1 (Semana do Sono & Suspiro Fisiológico), Cartaz 2 (Semana das Conexões Reais — 5 min sem tela), Cartaz 3 (Semana da Gratidão Específica — 3 Boas Coisas) e Cartaz 4 (Semana WOOP & Provinha da Alegria com QR Code). Cada cartaz deve ter no máximo 18 palavras, 1 micro-ação de 60 segundos e zero clichês de autoajuda.",
  },
  {
    id: "cp-imagen-hollywood-aula",
    track: "ambos",
    moduleReference: "Direção de Arte Cinematográfica · Todos os 40 Módulos",
    aiToolId: "imagen_whisk",
    aiToolName: "Google Imagen / Whisk",
    formatLabel: "Imagem Hiper-Realista",
    title: "Prompt-Mestre de Fotografia Cinematográfica Estilo Hollywood para Slides",
    summary:
      "Fórmula visual testada para gerar fotografias 16:9 autênticas de escolas brasileiras sem rostos artificiais nem texto quebrado.",
    promptText:
      "Cinematic wide-angle Hollywood editorial photograph of diverse Brazilian high school students and an inspiring teacher engaged in a warm sunlit classroom discussion surrounded by natural timber acoustics and indoor green plants, golden-hour natural sunlight streaming from tall windows creating soft rim light, Leica 35mm lens, shallow depth of field, authentic documentary skin texture and genuine smiles, rich natural color grading, 16:9 aspect ratio, zero text, zero watermarks, zero logos, 8k photorealism.",
  },
  {
    id: "cp-gemini-reuniao-pais",
    track: "bem-estar",
    moduleReference: "Ciência do Bem-Estar · Módulo 04 (Hacks) & Módulo 05 (Hábitos)",
    aiToolId: "gemini",
    aiToolName: "Google Gemini",
    formatLabel: "Encontro com Famílias",
    title: "Roteiro de Reunião de Pais (40 min): Telas, Sono e Ansiedade na Adolescência",
    summary:
      "Roteiro empático e prático para gestores e orientadores conduzirem encontros com famílias sem culpa e com acordos concretos.",
    promptText:
      "Crie um roteiro prático de 40 minutos para encontro presencial com pais e responsáveis sobre 'Sono, Redes Sociais e Saúde Emocional na Adolescência', baseado em evidências da Ciência do Bem-Estar (Killingsworth & Gilbert 2010; Oettingen WOOP; Walker sono). Estruture em: (1) Abertura empática de 5 min que acolhe a exaustão dos pais; (2) 3 achados científicos em linguagem simples; (3) Dinâmica de 8 min em pequenos grupos; (4) 'Acordo Familiar de 3 Combinados' pronto para imprimir e levar para casa.",
  },
  {
    id: "cp-gamma-eixo7-whr",
    track: "felicidade",
    moduleReference: "Formação 7 Eixos · Eixo 07 (World Happiness Report)",
    aiToolId: "gamma",
    aiToolName: "Gamma.app",
    formatLabel: "Deck Executivo Escolar",
    title: "Apresentação para Direção e Secretaria: O que o WHR 2025 ensina à Educação",
    summary:
      "Deck enxuto de 12 a 15 cartões para gestores apresentarem o projeto de Ciência da Felicidade a mantenedores, conselhos escolares ou secretarias municipais.",
    promptText:
      "Estruture um deck executivo limpo no Gamma.app mostrando como os 6 fatores do World Happiness Report (em especial suporte social, confiança e o tema 2025 'Caring and Sharing') fundamentam a implementação gratuita da Ciência da Felicidade na escola. Inclua indicadores mensuráveis via PERMA+V anonimizado, cronograma de 90 dias, conformidade LGPD Art. 14 e benefícios para clima docente e desempenho estudantil.",
  },
  {
    id: "cp-elevenlabs-pratica-sala",
    track: "felicidade",
    moduleReference: "Formação 7 Eixos · Eixo 01 & Laboratório de Respiração",
    aiToolId: "elevenlabs",
    aiToolName: "ElevenLabs",
    formatLabel: "Áudio Guiado (90s)",
    title: "Áudio de Abertura de Aula: Suspiro Fisiológico + Foco Antes de Provas",
    summary:
      "Script pronto para sintetizar em voz acolhedora PT-BR e reproduzir em sala antes de avaliações ou no retorno do recreio.",
    promptText:
      "Olá, turma. Antes de começarmos, vamos fazer um experimento rápido de 60 segundos usado por neurocientistas de Stanford para desacelerar o estresse na hora. [pausa 2s] Apoie os dois pés no chão e solte os ombros. [pausa 2s] Agora puxe o ar pelo nariz... e dê mais uma puxadinha curta no topo. [pausa 1s] Solte bem devagar pela boca, como se soprasse uma vela sem apagar. [pausa 4s] Mais duas vezes no seu ritmo... [pausa 5s] Excelente. Agora sua mente está mais clara e pronta para começar.",
  },
  {
    id: "cp-perplexity-auditoria-paa",
    track: "ambos",
    moduleReference: "Protocolo Anti-Alucinação PAA v4.0 · Checagem Docente",
    aiToolId: "perplexity",
    aiToolName: "Perplexity AI",
    formatLabel: "Verificação de Fontes",
    title: "Prompt de Checagem Científica Antes de Levar Dados para a Sala",
    summary:
      "Template para professores confirmarem DOIs, datas e nuances metodológicas antes de projetar qualquer estatística em apresentações.",
    promptText:
      "Atue como revisor científico rigoroso. Verifique a afirmação '[INSERIR AFIRMAÇÃO OU DADO]' consultando apenas artigos revisados por pares (PubMed, PNAS, Science, Nature, APA) ou relatórios oficiais (OMS, UNESCO, World Happiness Report). Responda em 4 linhas: (1) Veredito (Confirmado / Parcial / Mito); (2) Estudo original com autor, ano e DOI; (3) Limitação importante a explicar aos alunos; (4) Frase exata e segura para colocar no slide.",
  },
  {
    id: "cp-mentimeter-clima-turma",
    track: "ambos",
    moduleReference: "Engajamento Ao Vivo · Slide 03 de Qualquer Módulo",
    aiToolId: "mentimeter",
    aiToolName: "Mentimeter / Kahoot! AI",
    formatLabel: "Dinâmica Ao Vivo",
    title: "Sequência de 3 Interações Anônimas para Quebrar o Gelo em 3 Minutos",
    summary:
      "Perguntas testadas para abrir aulas com adolescentes ou equipes docentes garantindo segurança psicológica.",
    promptText:
      "Crie 3 slides interativos no Mentimeter para abrir uma aula sobre bem-estar e neuroaprendizagem: (1) Nuvem de palavras: 'Em 1 palavra, como chegou sua bateria emocional hoje?'; (2) Múltipla escolha mito vs. fato: 'O que mais protege nossa saúde ao longo de 85 anos segundo o Estudo de Harvard?'; (3) Escala 1–5: 'Quanto você sente que consegue descansar a mente quando sai da escola/trabalho?'.",
  },
];
