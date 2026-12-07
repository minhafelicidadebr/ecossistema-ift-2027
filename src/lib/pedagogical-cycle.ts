// ONDA 2 — Jornada pedagógica institucional do educador, da turma e da direção.
//
// Reúne o catálogo de práticas curriculares aprovadas, o guia de condução em
// 5 etapas (offline/sem dependência de IA), a máquina de estados explícita dos
// encontros, a matriz de permissões por papel e o motor determinístico de
// próximo passo institucional.

import type { MetricGroup } from "@/lib/metric-privacy";
import type { DashboardRole } from "@/lib/role-home";

export type PedagogicalPracticeKey =
    | "gratitude_3_good_things"
    | "breathing_478"
    | "character_strengths";

export type PedagogicalActivityType = "gratitude" | "breathing" | "strengths";

export type ClassEncounterStatus = "draft" | "open" | "closed" | "canceled";

export type ConductionStepKey =
    | "abertura"
    | "orientacao_pratica"
    | "realizacao"
    | "reflexao_opcional"
    | "proximo_passo";

export interface ConductionStep {
    key: ConductionStepKey;
    order: 1 | 2 | 3 | 4 | 5;
    title: string;
    durationHint: string;
    educatorPrompt: string;
    studentAction: string;
}

export interface PedagogicalPracticeTemplate {
    key: PedagogicalPracticeKey;
    title: string;
    subtitle: string;
    moduleId: string;
    moduleLabel: string;
    activityType: PedagogicalActivityType;
    practicePath: string;
    ageRangeLabel: string;
    defaultDurationMinutes: number;
    objective: string;
    scientificBasis: string;
    materialsAndPrep: string[];
    studentActivitySummary: string;
    participationTrackingNote: string;
    conductionSteps: readonly [
        ConductionStep,
        ConductionStep,
        ConductionStep,
        ConductionStep,
        ConductionStep,
    ];
}

export const PEDAGOGICAL_PRACTICES: readonly PedagogicalPracticeTemplate[] = [
    {
        key: "gratitude_3_good_things",
        title: "Diário de Gratidão: 3 Coisas Boas",
        subtitle: "Atenção intencional a acontecimentos positivos cotidianos",
        moduleId: "rewirements",
        moduleLabel: "Módulo Hábitos de Bem-Estar",
        activityType: "gratitude",
        practicePath: "/gratitude",
        ageRangeLabel: "Ensino Fundamental II e Ensino Médio (11–18 anos)",
        defaultDurationMinutes: 15,
        objective:
            "Reconhecer acontecimentos cotidianos positivos e fortalecer a atenção ao que funciona bem na rotina escolar e pessoal.",
        scientificBasis:
            "Inspirado em estudos clássicos de psicologia positiva (Emmons & McCullough, 2003; Seligman et al., 2005) sobre registro estruturado de eventos positivos.",
        materialsAndPrep: [
            "Celular, tablet ou computador com acesso à conta do estudante (ou caderno em apoio presencial).",
            "Ambiente tranquilo por 10 a 15 minutos, sem obrigatoriedade de compartilhar relatos pessoais em voz alta.",
        ],
        studentActivitySummary:
            "Cada estudante escolhe seu estado atual e registra pelo menos um acontecimento específico pelo qual é grato(a) no Diário de Gratidão (/gratitude).",
        participationTrackingNote:
            "A conclusão é registrada somente quando o estudante envia a prática real. O texto escrito no diário e o humor escolhido são estritamente privados e nunca aparecem para educadores ou direção.",
        conductionSteps: [
            {
                key: "abertura",
                order: 1,
                title: "Abertura",
                durationHint: "2 min",
                educatorPrompt:
                    "Contextualize que nosso cérebro nota problemas rapidamente, mas precisa de treino para registrar o que deu certo.",
                studentAction:
                    "Ouvir a proposta do encontro e lembrar um momento simples das últimas 24 horas.",
            },
            {
                key: "orientacao_pratica",
                order: 2,
                title: "Orientação da prática",
                durationHint: "3 min",
                educatorPrompt:
                    "Explique que vale qualquer detalhe concreto (uma conversa, um aprendizado, um gesto gentil) e reforce que o texto é privado.",
                studentAction:
                    "Abrir o card 'Encontro da sua turma' em /alunos ou acessar o Diário de Gratidão.",
            },
            {
                key: "realizacao",
                order: 3,
                title: "Realização",
                durationHint: "5 min",
                educatorPrompt:
                    "Mantenha silêncio acolhedor enquanto a turma escreve e envia o registro no aplicativo.",
                studentAction:
                    "Escrever seu registro pessoal e tocar em Enviar para concluir a prática.",
            },
            {
                key: "reflexao_opcional",
                order: 4,
                title: "Reflexão opcional",
                durationHint: "3 min",
                educatorPrompt:
                    "Convide quem quiser a comentar apenas como foi parar para lembrar de algo bom, sem exigir leitura do texto pessoal.",
                studentAction:
                    "Compartilhar voluntariamente a experiência do exercício, preservando a privacidade do relato.",
            },
            {
                key: "proximo_passo",
                order: 5,
                title: "Próximo passo",
                durationHint: "2 min",
                educatorPrompt:
                    "Combine com a turma observar mais uma coisa boa até o próximo encontro e confira o indicador agregado da turma.",
                studentAction:
                    "Encerrar a atividade com a confirmação de participação registrada na turma.",
            },
        ],
    },
    {
        key: "breathing_478",
        title: "Respiração Consciente 4-7-8",
        subtitle: "Regulação fisiológica e foco antes de atividades exigentes",
        moduleId: "mentiras",
        moduleLabel: "Módulo Regulação e Presença",
        activityType: "breathing",
        practicePath: "/breathing",
        ageRangeLabel: "Ensino Fundamental II e Ensino Médio (11–18 anos)",
        defaultDurationMinutes: 12,
        objective:
            "Regular a ativação fisiológica e treinar foco calmo antes ou durante momentos de pressão acadêmica.",
        scientificBasis:
            "Baseado em protocolos de respiração lenta com expiração prolongada associados à regulação autonômica (Ma et al., 2017; Zaccaro et al., 2018).",
        materialsAndPrep: [
            "Postura confortável na carteira; celulares em modo silencioso.",
            "Orientar que cada estudante respeite seu ritmo respiratório sem forçar o fôlego.",
        ],
        studentActivitySummary:
            "Cada estudante inicia o guia visual em /breathing, completa ao menos um ciclo completo de respiração guiada e finaliza a sessão.",
        participationTrackingNote:
            "A conclusão é registrada apenas após completar pelo menos um ciclo real e pausar/concluir a prática. A escola recebe somente o total agregado de concluintes.",
        conductionSteps: [
            {
                key: "abertura",
                order: 1,
                title: "Abertura",
                durationHint: "2 min",
                educatorPrompt:
                    "Pergunte se a turma percebe a mente acelerada antes de provas ou entregas e apresente a pausa de respiração.",
                studentAction:
                    "Ajustar a postura na cadeira e apoiar os pés no chão.",
            },
            {
                key: "orientacao_pratica",
                order: 2,
                title: "Orientação da prática",
                durationHint: "2 min",
                educatorPrompt:
                    "Mostre os três tempos (inspirar pelo nariz, segurar suavemente e expirar devagar pela boca).",
                studentAction:
                    "Abrir a prática 'Respiração Consciente' pelo card do encontro da turma.",
            },
            {
                key: "realizacao",
                order: 3,
                title: "Realização",
                durationHint: "4 min",
                educatorPrompt:
                    "Conduza de 2 a 3 ciclos junto com a turma em ritmo tranquilo e peça que toquem em Pausar ao terminar.",
                studentAction:
                    "Acompanhar o círculo guia por pelo menos um ciclo completo e finalizar a prática.",
            },
            {
                key: "reflexao_opcional",
                order: 4,
                title: "Reflexão opcional",
                durationHint: "2 min",
                educatorPrompt:
                    "Pergunte de forma leve: 'Alguém notou mudança no ritmo dos ombros ou da atenção?' sem exposição individual.",
                studentAction:
                    "Observar internamente a sensação de calma ou comentar se desejar.",
            },
            {
                key: "proximo_passo",
                order: 5,
                title: "Próximo passo",
                durationHint: "2 min",
                educatorPrompt:
                    "Sugira usar 1 ciclo curto antes da próxima avaliação ou estudo individual.",
                studentAction:
                    "Confirmar o registro de conclusão da prática na turma.",
            },
        ],
    },
    {
        key: "character_strengths",
        title: "Forças de Caráter na Prática",
        subtitle: "Reconhecimento de pontos fortes pessoais na convivência escolar",
        moduleId: "forcas",
        moduleLabel: "Módulo Forças de Caráter",
        activityType: "strengths",
        practicePath: "/strengths",
        ageRangeLabel: "Ensino Fundamental II e Ensino Médio (11–18 anos)",
        defaultDurationMinutes: 20,
        objective:
            "Identificar forças pessoais de caráter e aplicá-las em situações reais de estudo e convivência escolar.",
        scientificBasis:
            "Fundamentado na classificação VIA de Forças de Caráter (Peterson & Seligman, 2004) aplicada ao contexto educacional.",
        materialsAndPrep: [
            "Acesso ao explorador de Forças de Caráter na plataforma.",
            "Exemplos cotidianos de curiosidade, gentileza, perseverança e trabalho em equipe na turma.",
        ],
        studentActivitySummary:
            "Cada estudante explora suas forças principais em /strengths e conclui a atividade prática do módulo.",
        participationTrackingNote:
            "Apenas o evento de conclusão da atividade entra na contagem agregada da turma (com supressão abaixo do limiar de privacidade).",
        conductionSteps: [
            {
                key: "abertura",
                order: 1,
                title: "Abertura",
                durationHint: "3 min",
                educatorPrompt:
                    "Apresente a diferença entre talentos técnicos e forças de caráter que qualquer pessoa pode exercitar.",
                studentAction:
                    "Pensar em uma qualidade que usa quando ajuda um colega ou resolve um desafio.",
            },
            {
                key: "orientacao_pratica",
                order: 2,
                title: "Orientação da prática",
                durationHint: "3 min",
                educatorPrompt:
                    "Explique que não existem forças 'melhores' ou 'piores' e oriente o acesso pelo card da turma.",
                studentAction:
                    "Acessar a prática de Forças de Caráter vinculada ao encontro.",
            },
            {
                key: "realizacao",
                order: 3,
                title: "Realização",
                durationHint: "8 min",
                educatorPrompt:
                    "Apoie dúvidas de vocabulário enquanto os estudantes realizam a atividade individualmente.",
                studentAction:
                    "Selecionar e registrar a aplicação prática de suas forças no aplicativo.",
            },
            {
                key: "reflexao_opcional",
                order: 4,
                title: "Reflexão opcional",
                durationHint: "4 min",
                educatorPrompt:
                    "Convide a turma a citar exemplos de forças vistas no grupo durante a semana.",
                studentAction:
                    "Reconhecer forças coletivas da turma de modo construtivo.",
            },
            {
                key: "proximo_passo",
                order: 5,
                title: "Próximo passo",
                durationHint: "2 min",
                educatorPrompt:
                    "Encerre destacando como as forças apoiam o próximo projeto da turma.",
                studentAction:
                    "Concluir o encontro com participação contabilizada de forma agregada.",
            },
        ],
    },
] as const;

export function getPedagogicalPracticeByKey(
    key: string | null | undefined,
): PedagogicalPracticeTemplate {
    return (
        PEDAGOGICAL_PRACTICES.find((item) => item.key === key) ?? PEDAGOGICAL_PRACTICES[0]
    );
}

export const ENCOUNTER_STATUS_LABEL: Record<ClassEncounterStatus, string> = {
    draft: "Preparado",
    open: "Aberto para a turma",
    closed: "Encerrado",
    canceled: "Cancelado",
};

export const ENCOUNTER_STATUS_DESCRIPTION: Record<ClassEncounterStatus, string> = {
    draft: "Roteiro salvo pelo educador. Ainda não aparece para os estudantes.",
    open: "Disponível no painel dos estudantes da turma para realização da prática.",
    closed: "Ciclo concluído. A participação agregada permanece consolidada no histórico.",
    canceled: "Encontro cancelado antes da conclusão do ciclo.",
};

/**
 * Máquina de estados explícita dos encontros pedagógicos:
 *   • draft    -> open | canceled
 *   • open     -> closed | canceled
 *   • closed   -> terminal
 *   • canceled -> terminal
 */
export function canTransitionEncounterStatus(
    current: ClassEncounterStatus,
    next: ClassEncounterStatus,
): boolean {
    if (current === next) return true;
    if (current === "draft") return next === "open" || next === "canceled";
    if (current === "open") return next === "closed" || next === "canceled";
    return false;
}

export interface PedagogicalPermissionEntry {
    role: DashboardRole;
    roleLabel: string;
    allowedContext: string;
    allowedActions: readonly string[];
    visibleData: string;
    forbiddenData: string;
}

export const PEDAGOGICAL_PERMISSION_MATRIX: readonly PedagogicalPermissionEntry[] = [
    {
        role: "educator",
        roleLabel: "Educador(a) (educator)",
        allowedContext: "Somente turmas/escolas ativas vinculadas à sua membership institucional",
        allowedActions: [
            "Selecionar turma autorizada",
            "Preparar encontro com prática curricular existente (draft)",
            "Abrir encontro para a turma (open), conduzir em 5 etapas e encerrar/cancelar (closed/canceled)",
        ],
        visibleData:
            "Estado do encontro, roteiro pedagógico, contagem agregada de concluintes quando N >= limiar de privacidade e próximo passo da turma",
        forbiddenData:
            "Texto de diário, humor individual, conversa com IA, lista nominal de quais alunos concluíram e turmas de outros educadores/escolas",
    },
    {
        role: "school_admin",
        roleLabel: "Direção / Coordenação Escolar (school_admin)",
        allowedContext: "Somente a escola ativa vinculada (school_id explícito na membership)",
        allowedActions: [
            "Acompanhar encontros e adesão agregada de todas as turmas ativas da escola",
            "Apoiar preparação/abertura/encerramento de encontros nas turmas da escola",
            "Identificar e executar o próximo passo pedagógico da escola",
        ],
        visibleData:
            "Resumo agregado da escola e por turma sob limiar k-anon (N >= 5) com supressão complementar contra inferência por subtração",
        forbiddenData:
            "Relatos pessoais de diário, estado emocional individual, dados financeiros de checkout e outras escolas da rede",
    },
    {
        role: "org_admin",
        roleLabel: "Gestão da Rede (org_admin)",
        allowedContext: "Escolas e turmas ativas da organização ativa que administra",
        allowedActions: [
            "Supervisionar o ciclo pedagógico nas escolas da rede",
            "Preparar ou apoiar encontros em qualquer turma ativa da rede",
            "Coordenar ativação de equipe, vagas e próximo passo institucional",
        ],
        visibleData:
            "Indicadores agregados por escola e turma sob limiar k-anon (N >= 5) e snapshot operacional de implantação",
        forbiddenData:
            "Conteúdo pessoal/emocional de estudantes e identificadores nominais de participação individual",
    },
    {
        role: "student",
        roleLabel: "Estudante (student)",
        allowedContext:
            "Somente encontros abertos (open) da própria turma ativa, com data de nascimento preenchida e consentimento parental válido quando menor de 18 anos",
        allowedActions: [
            "Visualizar o encontro aberto da sua turma em /alunos",
            "Realizar a prática real (/gratitude, /breathing ou /strengths)",
            "Registrar conclusão idempotente ao finalizar a atividade real",
        ],
        visibleData:
            "Objetivo da prática da sua turma, seu próprio status de conclusão e seu histórico pessoal privado",
        forbiddenData:
            "Painéis de gestão escolar/rede, participação de colegas e preparação/encerramento de encontros",
    },
    {
        role: "platform_admin",
        roleLabel: "Administração da Plataforma (platform_admin)",
        allowedContext: "Supervisão técnica multi-tenant auditada (somente leitura agregada)",
        allowedActions: [
            "Inspecionar saúde operacional e visão agregada para apoiar homologação institucional",
        ],
        visibleData: "Agregados operacionais e pedagógicos protegidos pelo mesmo limiar k-anon",
        forbiddenData:
            "Conteúdo íntimo de diário, conversas individuais de estudantes e mutação de encontros de turmas sem vínculo docente/gestor no tenant",
    },
] as const;

export function canManagePedagogicalEncounters(role: DashboardRole): boolean {
    return role === "educator" || role === "school_admin" || role === "org_admin";
}

export type PedagogicalNextStepCode =
    | "create_first_class"
    | "activate_students_in_classes"
    | "prepare_first_encounter"
    | "open_prepared_encounter"
    | "conduct_and_invite_participation"
    | "expand_participation_to_threshold"
    | "consolidate_and_close_encounter"
    | "prepare_next_cycle_encounter";

export interface PedagogicalNextStepRecommendation {
    code: PedagogicalNextStepCode;
    badgeLabel: string;
    title: string;
    description: string;
    roleActionHint: string;
}

export function resolvePedagogicalNextStep(
    code: string | null | undefined,
    role: DashboardRole,
    minimumGroupSize: number,
): PedagogicalNextStepRecommendation {
    const isDirection = role === "school_admin" || role === "org_admin" || role === "platform_admin";

    switch (code) {
        case "create_first_class":
            return {
                code: "create_first_class",
                badgeLabel: "Estrutura pendente",
                title: "Cadastrar a primeira turma ativa da escola",
                description:
                    "Ainda não há turmas ativas vinculadas a este escopo para iniciar o ciclo pedagógico.",
                roleActionHint: isDirection
                    ? "Use a Central da Rede (/org) para criar as turmas da escola e vincular educadores."
                    : "Solicite à coordenação da escola ou gestão da rede o vínculo da sua turma ativa.",
            };
        case "activate_students_in_classes":
            return {
                code: "activate_students_in_classes",
                badgeLabel: "Adesão de estudantes",
                title: "Vincular estudantes ativos às turmas antes da leitura agregada",
                description:
                    "Você já pode preparar o roteiro do encontro, mas as turmas ainda não possuem estudantes ativos vinculados.",
                roleActionHint: isDirection
                    ? "Confira os convites de estudantes e o vínculo de turma para habilitar a participação."
                    : "Prepare o encontro abaixo enquanto a secretaria/direção conclui o aceite dos estudantes na turma.",
            };
        case "prepare_first_encounter":
            return {
                code: "prepare_first_encounter",
                badgeLabel: "Passo 1 do ciclo",
                title: "Preparar o primeiro encontro pedagógico da turma",
                description:
                    "As turmas estão prontas, mas ainda não há encontro preparado com prática curricular selecionada.",
                roleActionHint: isDirection
                    ? "Oriente os educadores a selecionar uma prática curricular ou prepare um encontro modelo para a escola."
                    : "Selecione sua turma, escolha uma prática curricular existente e salve a preparação do encontro.",
            };
        case "open_prepared_encounter":
            return {
                code: "open_prepared_encounter",
                badgeLabel: "Pronto para abrir",
                title: "Disponibilizar o encontro preparado para os estudantes",
                description:
                    "Há encontro(s) no estado Preparado (rascunho). Enquanto não forem abertos, a atividade não aparece em /alunos.",
                roleActionHint: isDirection
                    ? "Alinhe com o educador o início da aula para abrir o encontro e liberar a prática aos estudantes."
                    : "Clique em 'Disponibilizar prática para a turma' no início da aula e use o Modo Condução em 5 etapas.",
            };
        case "conduct_and_invite_participation":
            return {
                code: "conduct_and_invite_participation",
                badgeLabel: "Encontro aberto",
                title: "Conduzir a prática em sala e orientar a conclusão pelos estudantes",
                description:
                    "O encontro está aberto para a turma, mas ainda não há conclusões registradas na atividade selecionada.",
                roleActionHint: isDirection
                    ? "Acompanhe a condução docente e verifique se os estudantes acessaram a prática pelo painel /alunos."
                    : "Siga os 5 passos do Modo Condução no celular e peça que os estudantes enviem a atividade ao concluir.",
            };
        case "expand_participation_to_threshold":
            return {
                code: "expand_participation_to_threshold",
                badgeLabel: "Proteção de privacidade ativa",
                title: `Ampliar a participação até o limiar mínimo de ${minimumGroupSize} estudantes`,
                description:
                    `Já existem participações em andamento, mas a contagem exata permanece oculta até atingir pelo menos ${minimumGroupSize} concluintes na turma.`,
                roleActionHint: isDirection
                    ? "Apoie a continuidade da atividade nas turmas abertas sem expor ou cobrar estudantes individualmente."
                    : "Mantenha o encontro aberto para que mais estudantes concluam a prática antes de encerrar o ciclo.",
            };
        case "consolidate_and_close_encounter":
            return {
                code: "consolidate_and_close_encounter",
                badgeLabel: "Adesão consolidada",
                title: "Realizar a reflexão coletiva e encerrar o encontro atual",
                description:
                    "A turma atingiu o limiar mínimo de privacidade com participação agregada visível. O ciclo está pronto para fechamento.",
                roleActionHint: isDirection
                    ? "Reconheça o avanço pedagógico junto ao educador e planeje a próxima prática da escola."
                    : "Conduza a etapa 4 (Reflexão opcional sem exposição individual) e clique em 'Encerrar encontro'.",
            };
        case "prepare_next_cycle_encounter":
        default:
            return {
                code: "prepare_next_cycle_encounter",
                badgeLabel: "Ciclo concluído",
                title: "Planejar o próximo encontro da sequência pedagógica",
                description:
                    "A escola já possui encontros concluídos no histórico. O próximo passo é selecionar uma nova prática complementar.",
                roleActionHint: isDirection
                    ? "Revise o equilíbrio entre práticas de Gratidão, Respiração e Forças de Caráter nas turmas da escola."
                    : "Escolha a próxima prática curricular para dar continuidade à rotina de bem-estar da turma.",
            };
    }
}

export interface ClassEncounterSnapshot {
    encounter_id: string;
    practice_key: PedagogicalPracticeKey;
    module_id: string;
    activity_type: PedagogicalActivityType;
    title: string;
    objective: string;
    duration_minutes: number;
    status: ClassEncounterStatus;
    opened_at: string | null;
    closed_at: string | null;
    canceled_at: string | null;
    updated_at: string;
    completed_students: MetricGroup;
}

export interface PedagogicalClassItem {
    class_id: string;
    class_name: string;
    year: number;
    semester: number | null;
    school_id: string;
    school_name: string;
    organization_id: string;
    minimum_group_size: number;
    eligible_students: MetricGroup;
    latest_encounter: ClassEncounterSnapshot | null;
}

export interface SchoolPedagogicalSummary {
    total_classes: number;
    open_encounters_count: number;
    draft_encounters_count: number;
    closed_encounters_count: number;
    eligible_students: MetricGroup;
    completed_students: MetricGroup;
    next_step_code: PedagogicalNextStepCode;
}

export interface SchoolPedagogicalOverview {
    school_id: string | null;
    school_name: string | null;
    organization_id: string | null;
    minimum_group_size: number;
    generated_at: string;
    summary: SchoolPedagogicalSummary;
    classes: PedagogicalClassItem[];
}

export interface StudentActiveClassEncounter {
    encounter_id: string;
    organization_id: string;
    organization_name: string;
    school_id: string;
    school_name: string;
    class_id: string;
    class_name: string;
    practice_key: PedagogicalPracticeKey;
    module_id: string;
    activity_type: PedagogicalActivityType;
    practice_path: string;
    title: string;
    objective: string;
    duration_minutes: number;
    status: ClassEncounterStatus;
    opened_at: string | null;
    completed_by_me: boolean;
    completed_at: string | null;
}

function parseMetricGroup(raw: unknown, fallbackMinGroupSize: number): MetricGroup {
    if (!raw || typeof raw !== "object") {
        return {
            suppressed: true,
            reason: "below_threshold",
            minimumGroupSize: fallbackMinGroupSize,
        };
    }
    const obj = raw as Record<string, unknown>;
    if (obj.suppressed === true) {
        return {
            suppressed: true,
            reason: obj.reason === "complementary" ? "complementary" : "below_threshold",
            minimumGroupSize:
                typeof obj.minimumGroupSize === "number" ? obj.minimumGroupSize : fallbackMinGroupSize,
        };
    }
    const value = typeof obj.value === "number" ? obj.value : 0;
    const count = typeof obj.count === "number" ? obj.count : 0;
    return {
        suppressed: false,
        value,
        count,
        isEmpty: typeof obj.isEmpty === "boolean" ? obj.isEmpty : value === 0 && count === 0,
    };
}

export function parseSchoolPedagogicalOverview(raw: unknown): SchoolPedagogicalOverview {
    if (!raw || typeof raw !== "object") {
        throw new Error("Invalid school pedagogical overview payload");
    }
    const obj = raw as Record<string, unknown>;
    const min = typeof obj.minimum_group_size === "number" ? obj.minimum_group_size : 5;
    const summaryRaw = (obj.summary ?? {}) as Record<string, unknown>;
    const classesRaw = Array.isArray(obj.classes) ? obj.classes : [];

    const classes: PedagogicalClassItem[] = classesRaw
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
        .map((item) => {
            const classMin =
                typeof item.minimum_group_size === "number" ? item.minimum_group_size : min;
            const latestRaw =
                item.latest_encounter && typeof item.latest_encounter === "object"
                    ? (item.latest_encounter as Record<string, unknown>)
                    : null;

            const latestEncounter: ClassEncounterSnapshot | null = latestRaw
                ? {
                      encounter_id: String(latestRaw.encounter_id ?? ""),
                      practice_key: (latestRaw.practice_key as PedagogicalPracticeKey) ?? "gratitude_3_good_things",
                      module_id: String(latestRaw.module_id ?? "rewirements"),
                      activity_type: (latestRaw.activity_type as PedagogicalActivityType) ?? "gratitude",
                      title: String(latestRaw.title ?? ""),
                      objective: String(latestRaw.objective ?? ""),
                      duration_minutes:
                          typeof latestRaw.duration_minutes === "number"
                              ? latestRaw.duration_minutes
                              : 15,
                      status: (latestRaw.status as ClassEncounterStatus) ?? "draft",
                      opened_at: typeof latestRaw.opened_at === "string" ? latestRaw.opened_at : null,
                      closed_at: typeof latestRaw.closed_at === "string" ? latestRaw.closed_at : null,
                      canceled_at:
                          typeof latestRaw.canceled_at === "string" ? latestRaw.canceled_at : null,
                      updated_at:
                          typeof latestRaw.updated_at === "string" ? latestRaw.updated_at : "",
                      completed_students: parseMetricGroup(latestRaw.completed_students, classMin),
                  }
                : null;

            return {
                class_id: String(item.class_id ?? ""),
                class_name: String(item.class_name ?? ""),
                year: typeof item.year === "number" ? item.year : new Date().getFullYear(),
                semester: typeof item.semester === "number" ? item.semester : null,
                school_id: String(item.school_id ?? ""),
                school_name: String(item.school_name ?? ""),
                organization_id: String(item.organization_id ?? ""),
                minimum_group_size: classMin,
                eligible_students: parseMetricGroup(item.eligible_students, classMin),
                latest_encounter: latestEncounter,
            };
        });

    return {
        school_id: typeof obj.school_id === "string" ? obj.school_id : null,
        school_name: typeof obj.school_name === "string" ? obj.school_name : null,
        organization_id: typeof obj.organization_id === "string" ? obj.organization_id : null,
        minimum_group_size: min,
        generated_at: typeof obj.generated_at === "string" ? obj.generated_at : "",
        summary: {
            total_classes:
                typeof summaryRaw.total_classes === "number"
                    ? summaryRaw.total_classes
                    : classes.length,
            open_encounters_count:
                typeof summaryRaw.open_encounters_count === "number"
                    ? summaryRaw.open_encounters_count
                    : 0,
            draft_encounters_count:
                typeof summaryRaw.draft_encounters_count === "number"
                    ? summaryRaw.draft_encounters_count
                    : 0,
            closed_encounters_count:
                typeof summaryRaw.closed_encounters_count === "number"
                    ? summaryRaw.closed_encounters_count
                    : 0,
            eligible_students: parseMetricGroup(summaryRaw.eligible_students, min),
            completed_students: parseMetricGroup(summaryRaw.completed_students, min),
            next_step_code:
                (summaryRaw.next_step_code as PedagogicalNextStepCode) ??
                "prepare_first_encounter",
        },
        classes,
    };
}

export function parseStudentActiveEncounters(raw: unknown): StudentActiveClassEncounter[] {
    if (!raw || typeof raw !== "object") return [];
    const obj = raw as Record<string, unknown>;
    const list = Array.isArray(obj.encounters) ? obj.encounters : [];
    return list
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
        .map((item) => ({
            encounter_id: String(item.encounter_id ?? ""),
            organization_id: String(item.organization_id ?? ""),
            organization_name: String(item.organization_name ?? ""),
            school_id: String(item.school_id ?? ""),
            school_name: String(item.school_name ?? ""),
            class_id: String(item.class_id ?? ""),
            class_name: String(item.class_name ?? ""),
            practice_key:
                (item.practice_key as PedagogicalPracticeKey) ?? "gratitude_3_good_things",
            module_id: String(item.module_id ?? "rewirements"),
            activity_type: (item.activity_type as PedagogicalActivityType) ?? "gratitude",
            practice_path: String(item.practice_path ?? "/gratitude"),
            title: String(item.title ?? ""),
            objective: String(item.objective ?? ""),
            duration_minutes:
                typeof item.duration_minutes === "number" ? item.duration_minutes : 15,
            status: (item.status as ClassEncounterStatus) ?? "open",
            opened_at: typeof item.opened_at === "string" ? item.opened_at : null,
            completed_by_me: Boolean(item.completed_by_me),
            completed_at: typeof item.completed_at === "string" ? item.completed_at : null,
        }));
}
