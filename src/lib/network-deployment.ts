import type { ClassRoom, Invitation, Membership, Organization, School } from "@/hooks/useOrganizationDetail";
import type { OrgEngagementSummary } from "@/hooks/useOrgAnalytics";

export type DeploymentStageStatus = "concluído" | "pendente" | "bloqueado" | "indisponível";

export interface OrganizationSubscriptionSnapshot {
    id: string;
    organization_name: string;
    organization_id: string | null;
    owner_id?: string;
    status: string;
    billing_interval: string;
    max_seats: number;
    current_period_start: string | null;
    current_period_end: string | null;
}

export type RpcContractState =
    | "active_linked"
    | "active_contract"
    | "association_pending"
    | "expired_linked"
    | "expired_contract"
    | "missing_contract";

export type InvitationDeliveryState =
    | "queued"
    | "provider_accepted"
    | "delivered"
    | "failed_recoverable"
    | "expired"
    | "accepted";

export const INVITATION_DELIVERY_STATE_LABELS: Record<InvitationDeliveryState, string> = {
    queued: "Comunicação enfileirada",
    provider_accepted: "Envio aceito pelo provedor",
    delivered: "Entrega confirmada",
    failed_recoverable: "Falha recuperável",
    expired: "Convite expirado",
    accepted: "Convite aceito",
};

export interface InvitationPipelineItem {
    invitation_id: string;
    invited_email: string;
    role: string;
    school_id: string | null;
    school_name?: string | null;
    class_id: string | null;
    class_name?: string | null;
    delivery_state: InvitationDeliveryState;
    outbox_status: "pending" | "sent" | "failed" | "missing";
    delivery_error: string | null;
    created_at: string;
    expires_at: string;
    accepted_at: string | null;
    sent_at: string | null;
    can_recover: boolean;
}

export interface ServerInvitationPipelineSnapshot {
    created_total_count: number;
    queued_count: number;
    provider_accepted_count: number;
    delivered_count: number;
    failed_recoverable_count: number;
    expired_count: number;
    accepted_count: number;
    items: InvitationPipelineItem[];
}

export interface InvitationPipelineSummary {
    createdTotalCount: number;
    queuedCount: number;
    providerAcceptedCount: number;
    deliveredCount: number;
    failedRecoverableCount: number;
    expiredCount: number;
    acceptedCount: number;
    items: InvitationPipelineItem[];
    recoverableItems: InvitationPipelineItem[];
    blockerQuestionAnswer: string;
    immediateActionLabel?: string;
    immediateActionId?: DeploymentStageItem["primaryActionId"];
}

export interface ServerDeploymentSnapshot {
    organization_id: string;
    reference_at: string;
    contract_state: RpcContractState;
    has_active_contract: boolean;
    contracted_seats: number;
    occupied_student_seats: number;
    reserved_student_seats: number;
    available_student_seats: number;
    is_quota_full: boolean;
    expired_student_invitations_count: number;
    active_org_admins_count: number;
    active_school_admins_count: number;
    active_educators_count: number;
    valid_staff_invitations_count: number;
    expired_staff_invitations_count: number;
    schools_count: number;
    classes_count: number;
    schools_without_classes_count: number;
    unlinked_active_subscriptions_count: number;
    unlinked_max_seats: number;
    invitation_pipeline?: ServerInvitationPipelineSnapshot | null;
    subscription: OrganizationSubscriptionSnapshot | null;
}

export function normalizeServerContractState(
    state: RpcContractState | null | undefined,
): Exclude<NetworkDeploymentModel["contractState"], "unavailable"> | null {
    if (!state) return null;
    switch (state) {
        case "active_linked":
        case "active_contract":
            return "active_linked";
        case "association_pending":
            return "association_pending";
        case "expired_linked":
        case "expired_contract":
            return "expired_linked";
        case "missing_contract":
            return "missing_contract";
    }
}

export interface SeatAllocationSummary {
    contractedSeats: number;
    occupiedStudentSeats: number;
    reservedStudentSeats: number;
    availableStudentSeats: number;
    expiredStudentInvitations: Invitation[];
    expiredStudentInvitationsCount: number;
    validStudentInvitations: Invitation[];
    isQuotaFull: boolean;
    hasActiveContract: boolean;
}

export interface StaffActivationSummary {
    activeOrgAdmins: number;
    activeSchoolAdmins: number;
    activeEducators: number;
    validStaffInvitations: Invitation[];
    validStaffInvitationsCount: number;
    expiredStaffInvitations: Invitation[];
    expiredStaffInvitationsCount: number;
    hasPedagogicalTeam: boolean;
}

export interface DeploymentStageItem {
    id:
        | "contract_and_association"
        | "network_schools_classes"
        | "seats_and_invitations"
        | "staff_activation"
        | "student_entry_and_activity"
        | "network_readiness";
    stepNumber: number;
    title: string;
    status: DeploymentStageStatus;
    summary: string;
    detail: string;
    primaryActionLabel?: string;
    primaryActionId?:
        | "claim_subscription"
        | "associate_unlinked_subscription"
        | "retry_contract"
        | "open_pricing"
        | "add_school"
        | "add_class"
        | "invite_student"
        | "invite_staff"
        | "reissue_expired_invites"
        | "recover_failed_invites"
        | "retry_engagement"
        | "download_pilot_report"
        | "open_first_school";
}

export interface NetworkDeploymentModel {
    overallStatus: DeploymentStageStatus;
    completedCount: number;
    totalStages: number;
    contractState:
        | "active_linked"
        | "association_pending"
        | "expired_linked"
        | "missing_contract"
        | "unavailable";
    seats: SeatAllocationSummary;
    staff: StaffActivationSummary;
    invitationPipeline: InvitationPipelineSummary;
    schoolsWithoutClasses: School[];
    allExpiredInvitations: Invitation[];
    stages: DeploymentStageItem[];
    nextPriorityTitle: string;
    nextPriorityDescription: string;
    nextPriorityActionId?: DeploymentStageItem["primaryActionId"];
    nextPriorityActionLabel?: string;
}

export interface BuildNetworkDeploymentInput {
    org: Organization | null;
    schools: School[];
    classes: ClassRoom[];
    members: Membership[];
    invitations: Invitation[];
    linkedSubscription: OrganizationSubscriptionSnapshot | null;
    unlinkedSubscriptions: OrganizationSubscriptionSnapshot[];
    serverSnapshot?: ServerDeploymentSnapshot | null;
    activeStudentEmails?: Iterable<string>;
    subscriptionQueryError?: string | null;
    engagement?: OrgEngagementSummary | null;
    engagementLoading?: boolean;
    engagementError?: string | null;
    now?: Date;
}

function normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
}

export function isSubscriptionCurrentlyActive(
    sub: OrganizationSubscriptionSnapshot | null | undefined,
    now: Date = new Date(),
): boolean {
    if (!sub) return false;
    if (sub.status !== "active" && sub.status !== "trialing") return false;
    if (!sub.current_period_end) return true;
    const endMs = new Date(sub.current_period_end).getTime();
    return Number.isFinite(endMs) && endMs > now.getTime();
}

export function computeSeatAllocation(
    members: Membership[],
    invitations: Invitation[],
    linkedSubscription: OrganizationSubscriptionSnapshot | null,
    now: Date = new Date(),
    options?: {
        activeStudentEmails?: Iterable<string>;
        serverSnapshot?: ServerDeploymentSnapshot | null;
    },
): SeatAllocationSummary {
    const snapshot = options?.serverSnapshot ?? null;
    const activeEmailSet = new Set<string>();
    if (options?.activeStudentEmails) {
        for (const email of options.activeStudentEmails) {
            activeEmailSet.add(normalizeEmail(email));
        }
    }

    const effectiveSub = snapshot?.subscription ?? linkedSubscription;
    const hasActiveContract = snapshot
        ? snapshot.has_active_contract
        : isSubscriptionCurrentlyActive(effectiveSub, now);
    const contractedSeats = snapshot
        ? snapshot.contracted_seats
        : hasActiveContract
            ? Math.max(1, effectiveSub?.max_seats ?? 30)
            : 0;

    const activeStudentIds = new Set(
        members
            .filter((m) => m.role === "student" && m.status === "active")
            .map((m) => m.user_id),
    );

    const validStudentInvitations: Invitation[] = [];
    const expiredStudentInvitations: Invitation[] = [];
    const reservedEmails = new Set<string>();

    for (const inv of invitations) {
        if (inv.role !== "student" || inv.accepted_at !== null) continue;
        const expiresMs = new Date(inv.expires_at).getTime();
        const isExpired = !Number.isFinite(expiresMs) || expiresMs <= now.getTime();
        if (isExpired) {
            expiredStudentInvitations.push(inv);
        } else {
            const norm = normalizeEmail(inv.invited_email);
            if (activeEmailSet.has(norm)) {
                continue;
            }
            if (!reservedEmails.has(norm)) {
                reservedEmails.add(norm);
                validStudentInvitations.push(inv);
            }
        }
    }

    const occupiedStudentSeats = snapshot ? snapshot.occupied_student_seats : activeStudentIds.size;
    const reservedStudentSeats = snapshot ? snapshot.reserved_student_seats : reservedEmails.size;
    const expiredStudentInvitationsCount = snapshot
        ? Math.max(expiredStudentInvitations.length, snapshot.expired_student_invitations_count)
        : expiredStudentInvitations.length;

    const usedOrReserved = occupiedStudentSeats + reservedStudentSeats;
    const availableStudentSeats = snapshot
        ? snapshot.available_student_seats
        : hasActiveContract
            ? Math.max(0, contractedSeats - usedOrReserved)
            : 0;
    const isQuotaFull = snapshot
        ? snapshot.is_quota_full
        : hasActiveContract && usedOrReserved >= contractedSeats;

    return {
        contractedSeats,
        occupiedStudentSeats,
        reservedStudentSeats,
        availableStudentSeats,
        expiredStudentInvitations,
        expiredStudentInvitationsCount,
        validStudentInvitations,
        isQuotaFull,
        hasActiveContract,
    };
}

export function computeStaffActivation(
    members: Membership[],
    invitations: Invitation[],
    now: Date = new Date(),
    serverSnapshot?: ServerDeploymentSnapshot | null,
): StaffActivationSummary {
    const activeMembers = members.filter((m) => m.status === "active");
    const clientOrgAdmins = new Set(
        activeMembers.filter((m) => m.role === "org_admin").map((m) => m.user_id),
    ).size;
    const clientSchoolAdmins = new Set(
        activeMembers.filter((m) => m.role === "school_admin").map((m) => m.user_id),
    ).size;
    const clientEducators = new Set(
        activeMembers.filter((m) => m.role === "educator").map((m) => m.user_id),
    ).size;

    const validStaffInvitations: Invitation[] = [];
    const expiredStaffInvitations: Invitation[] = [];

    for (const inv of invitations) {
        if (!["org_admin", "school_admin", "educator"].includes(inv.role) || inv.accepted_at !== null) {
            continue;
        }
        const expiresMs = new Date(inv.expires_at).getTime();
        if (!Number.isFinite(expiresMs) || expiresMs <= now.getTime()) {
            expiredStaffInvitations.push(inv);
        } else {
            validStaffInvitations.push(inv);
        }
    }

    const activeOrgAdmins = serverSnapshot ? serverSnapshot.active_org_admins_count : clientOrgAdmins;
    const activeSchoolAdmins = serverSnapshot
        ? serverSnapshot.active_school_admins_count
        : clientSchoolAdmins;
    const activeEducators = serverSnapshot ? serverSnapshot.active_educators_count : clientEducators;
    const validStaffInvitationsCount = serverSnapshot
        ? Math.max(validStaffInvitations.length, serverSnapshot.valid_staff_invitations_count)
        : validStaffInvitations.length;
    const expiredStaffInvitationsCount = serverSnapshot
        ? Math.max(expiredStaffInvitations.length, serverSnapshot.expired_staff_invitations_count)
        : expiredStaffInvitations.length;

    return {
        activeOrgAdmins,
        activeSchoolAdmins,
        activeEducators,
        validStaffInvitations,
        validStaffInvitationsCount,
        expiredStaffInvitations,
        expiredStaffInvitationsCount,
        hasPedagogicalTeam: activeSchoolAdmins + activeEducators > 0,
    };
}

export function computeInvitationPipeline(input: {
    invitations: Invitation[];
    schools: School[];
    classes: ClassRoom[];
    now: Date;
    serverSnapshot?: ServerDeploymentSnapshot | null;
    contractState: NetworkDeploymentModel["contractState"];
    schoolsCount: number;
    classesCount: number;
    hasPedagogicalTeam: boolean;
    occupiedStudentSeats: number;
}): InvitationPipelineSummary {
    const {
        invitations,
        schools,
        classes,
        now,
        serverSnapshot,
        contractState,
        schoolsCount,
        classesCount,
        hasPedagogicalTeam,
        occupiedStudentSeats,
    } = input;

    const schoolMap = new Map(schools.map((s) => [s.id, s.name]));
    const classMap = new Map(classes.map((c) => [c.id, c.name]));

    const serverPipe = serverSnapshot?.invitation_pipeline ?? null;
    let items: InvitationPipelineItem[] = [];

    if (serverPipe && Array.isArray(serverPipe.items)) {
        items = serverPipe.items.map((item) => ({
            ...item,
            school_name: item.school_name ?? (item.school_id ? schoolMap.get(item.school_id) ?? null : null),
            class_name: item.class_name ?? (item.class_id ? classMap.get(item.class_id) ?? null : null),
        }));
    } else {
        items = invitations.map((inv) => {
            const expiresMs = new Date(inv.expires_at).getTime();
            const isExpired = !Number.isFinite(expiresMs) || expiresMs <= now.getTime();
            const deliveryState: InvitationDeliveryState =
                inv.accepted_at !== null
                    ? "accepted"
                    : isExpired
                        ? "expired"
                        : "queued";
            return {
                invitation_id: inv.id,
                invited_email: normalizeEmail(inv.invited_email),
                role: inv.role,
                school_id: inv.school_id ?? null,
                school_name: inv.school_id ? schoolMap.get(inv.school_id) ?? null : null,
                class_id: inv.class_id ?? null,
                class_name: inv.class_id ? classMap.get(inv.class_id) ?? null : null,
                delivery_state: deliveryState,
                outbox_status: deliveryState === "queued" ? "pending" : "sent",
                delivery_error: null,
                created_at: inv.created_at ?? now.toISOString(),
                expires_at: inv.expires_at,
                accepted_at: inv.accepted_at,
                sent_at: null,
                can_recover: deliveryState === "expired",
            };
        });
    }

    const queuedCount = serverPipe
        ? serverPipe.queued_count
        : items.filter((i) => i.delivery_state === "queued").length;
    const providerAcceptedCount = serverPipe
        ? serverPipe.provider_accepted_count
        : items.filter((i) => i.delivery_state === "provider_accepted").length;
    const deliveredCount = serverPipe
        ? serverPipe.delivered_count
        : items.filter((i) => i.delivery_state === "delivered").length;
    const failedRecoverableCount = serverPipe
        ? serverPipe.failed_recoverable_count
        : items.filter((i) => i.delivery_state === "failed_recoverable").length;
    const expiredCount = serverPipe
        ? serverPipe.expired_count
        : items.filter((i) => i.delivery_state === "expired").length;
    const acceptedCount = serverPipe
        ? serverPipe.accepted_count
        : items.filter((i) => i.delivery_state === "accepted").length;
    const createdTotalCount = serverPipe ? serverPipe.created_total_count : items.length;

    const recoverableItems = items.filter(
        (i) => i.delivery_state === "failed_recoverable" || i.delivery_state === "expired",
    );

    let blockerQuestionAnswer =
        "Nenhum bloqueio de comunicação detectado. Todos os convites estão ativos ou já foram aceitos.";
    let immediateActionLabel: string | undefined;
    let immediateActionId: DeploymentStageItem["primaryActionId"];

    if (contractState === "association_pending") {
        blockerQuestionAnswer =
            "Há assinatura escolar ativa aguardando vínculo com esta organização antes de liberar vagas de estudantes.";
        immediateActionLabel = "Vincular assinatura a esta rede";
        immediateActionId = "associate_unlinked_subscription";
    } else if (contractState === "missing_contract" || contractState === "expired_linked") {
        blockerQuestionAnswer =
            "A organização ainda não possui assinatura escolar ativa vinculada para alocar vagas de estudantes.";
        immediateActionLabel = "Verificar pagamento aprovado";
        immediateActionId = "claim_subscription";
    } else if (schoolsCount === 0) {
        blockerQuestionAnswer =
            "Nenhuma escola foi cadastrada ainda. Cadastre a primeira escola antes de alocar turmas e convites.";
        immediateActionLabel = "Cadastrar primeira escola";
        immediateActionId = "add_school";
    } else if (classesCount === 0) {
        blockerQuestionAnswer =
            "A escola ainda não possui turmas ativas para vincular educadores e estudantes.";
        immediateActionLabel = "Criar primeira turma";
        immediateActionId = "add_class";
    } else if (failedRecoverableCount > 0) {
        blockerQuestionAnswer = `${failedRecoverableCount} convite(s) apresentaram falha recuperável no envio e não chegaram aos destinatários. Reenfileire a entrega mantendo escola, turma e papel.`;
        immediateActionLabel = `Recuperar envios com falha (${failedRecoverableCount})`;
        immediateActionId = "recover_failed_invites";
    } else if (expiredCount > 0) {
        blockerQuestionAnswer = `${expiredCount} convite(s) expiraram sem aceite. Reemita os convites preservando escola, turma e papel.`;
        immediateActionLabel = `Reemitir expirados (${expiredCount})`;
        immediateActionId = "reissue_expired_invites";
    } else if (!hasPedagogicalTeam) {
        blockerQuestionAnswer =
            queuedCount + providerAcceptedCount + deliveredCount > 0
                ? "Os convites para a equipe pedagógica foram enviados e aguardam o aceite do educador ou coordenador."
                : "Falta convidar ao menos um educador ou coordenador escolar para conduzir os encontros nas turmas.";
        immediateActionLabel = "Convidar educador ou coordenador";
        immediateActionId = "invite_staff";
    } else if (occupiedStudentSeats === 0) {
        blockerQuestionAnswer =
            queuedCount + providerAcceptedCount + deliveredCount > 0
                ? "Os convites de estudantes já foram disparados (enfileirados ou aceitos pelo provedor) e aguardam o primeiro acesso dos alunos."
                : "A estrutura e a equipe estão prontas; envie convites aos estudantes da turma para iniciar o piloto.";
        immediateActionLabel = "Convidar estudantes";
        immediateActionId = "invite_student";
    }

    return {
        createdTotalCount,
        queuedCount,
        providerAcceptedCount,
        deliveredCount,
        failedRecoverableCount,
        expiredCount,
        acceptedCount,
        items,
        recoverableItems,
        blockerQuestionAnswer,
        immediateActionLabel,
        immediateActionId,
    };
}

export function buildNetworkDeploymentModel(input: BuildNetworkDeploymentInput): NetworkDeploymentModel {
    const snapshot = input.serverSnapshot ?? null;
    const now =
        input.now ??
        (snapshot?.reference_at ? new Date(snapshot.reference_at) : new Date());
    const {
        org,
        schools,
        classes,
        members,
        invitations,
        linkedSubscription,
        unlinkedSubscriptions,
        subscriptionQueryError,
        engagement,
        engagementLoading = false,
        engagementError = null,
    } = input;

    const effectiveLinkedSub = snapshot?.subscription ?? linkedSubscription;
    const seats = computeSeatAllocation(members, invitations, effectiveLinkedSub, now, {
        activeStudentEmails: input.activeStudentEmails,
        serverSnapshot: snapshot,
    });
    const staff = computeStaffActivation(members, invitations, now, snapshot);
    const schoolsWithoutClasses = schools.filter(
        (school) => !classes.some((cls) => cls.school_id === school.id),
    );
    const schoolsCount = snapshot ? snapshot.schools_count : schools.length;
    const classesCount = snapshot ? snapshot.classes_count : classes.length;
    const schoolsWithoutClassesCount = snapshot
        ? snapshot.schools_without_classes_count
        : schoolsWithoutClasses.length;
    const unlinkedCount = snapshot
        ? snapshot.unlinked_active_subscriptions_count
        : unlinkedSubscriptions.length;
    const unlinkedMaxSeats = snapshot
        ? snapshot.unlinked_max_seats
        : (unlinkedSubscriptions[0]?.max_seats ?? 30);

    const allExpiredInvitations = [
        ...seats.expiredStudentInvitations,
        ...staff.expiredStaffInvitations,
    ];

    // ── Etapa 1: Contrato e associação da organização ────────────────────────
    const normalizedSnapshotContractState = normalizeServerContractState(snapshot?.contract_state);
    let contractState: NetworkDeploymentModel["contractState"] =
        normalizedSnapshotContractState ?? "missing_contract";
    let stage1Status: DeploymentStageStatus = "bloqueado";
    let stage1Summary = "Nenhuma assinatura ativa vinculada a esta organização";
    let stage1Detail =
        "Para liberar convites e vagas de estudantes nesta rede, reivindique um pagamento aprovado ou contrate o plano escolar.";
    let stage1ActionLabel: string | undefined = "Verificar pagamento aprovado";
    let stage1ActionId: DeploymentStageItem["primaryActionId"] = "claim_subscription";

    if (!org || subscriptionQueryError) {
        contractState = "unavailable";
        stage1Status = "indisponível";
        stage1Summary = "Estado contratual indisponível no momento";
        stage1Detail =
            subscriptionQueryError || "Não foi possível consultar o contrato desta organização.";
        stage1ActionLabel = "Tentar novamente";
        stage1ActionId = "retry_contract";
    } else if (
        seats.hasActiveContract &&
        (effectiveLinkedSub || normalizedSnapshotContractState === "active_linked")
    ) {
        contractState = "active_linked";
        stage1Status = "concluído";
        const intervalLabel = effectiveLinkedSub?.billing_interval === "yearly" ? "anual" : "mensal";
        const periodEndLabel = effectiveLinkedSub?.current_period_end
            ? new Date(effectiveLinkedSub.current_period_end).toLocaleDateString("pt-BR")
            : "vigente";
        stage1Summary = `Plano Escolar ativo (${intervalLabel}) · ${seats.contractedSeats} vagas contratadas`;
        stage1Detail = `Assinatura vinculada à organização ${org.name} · vigência até ${periodEndLabel}.`;
        stage1ActionLabel = undefined;
        stage1ActionId = undefined;
    } else if (unlinkedCount > 0 || normalizedSnapshotContractState === "association_pending") {
        contractState = "association_pending";
        stage1Status = "pendente";
        stage1Summary = `Assinatura ativa aguardando vínculo com a rede (${unlinkedMaxSeats} vagas)`;
        stage1Detail =
            unlinkedCount === 1
                ? `Identificamos 1 contrato escolar pago em sua conta ainda sem organização vinculada. Vincule-o explicitamente a "${org.name}" para liberar as vagas.`
                : `Identificamos ${unlinkedCount} contratos sem vínculo automático. Associe a assinatura correta para liberar os assentos de estudantes.`;
        stage1ActionLabel = "Vincular assinatura a esta rede";
        stage1ActionId = "associate_unlinked_subscription";
    } else if (effectiveLinkedSub || normalizedSnapshotContractState === "expired_linked") {
        contractState = "expired_linked";
        stage1Status = "bloqueado";
        const endedAt = effectiveLinkedSub?.current_period_end
            ? new Date(effectiveLinkedSub.current_period_end).toLocaleDateString("pt-BR")
            : "encerrada";
        stage1Summary = `Assinatura vinculada expirada ou inativa (${endedAt})`;
        stage1Detail =
            "Novos convites de estudantes e acessos pagos estão pausados até a renovação ou reivindicação de novo pagamento aprovado.";
        stage1ActionLabel = "Renovar ou reivindicar pagamento";
        stage1ActionId = "claim_subscription";
    }

    const stage1: DeploymentStageItem = {
        id: "contract_and_association",
        stepNumber: 1,
        title: "Contrato e associação da organização",
        status: stage1Status,
        summary: stage1Summary,
        detail: stage1Detail,
        primaryActionLabel: stage1ActionLabel,
        primaryActionId: stage1ActionId,
    };

    // ── Etapa 2: Configuração da rede, escolas e turmas ──────────────────────
    let stage2Status: DeploymentStageStatus = "pendente";
    let stage2Summary = "";
    let stage2Detail = "";
    let stage2ActionLabel: string | undefined;
    let stage2ActionId: DeploymentStageItem["primaryActionId"];

    if (!org) {
        stage2Status = "indisponível";
        stage2Summary = "Estrutura escolar indisponível";
        stage2Detail = "Aguardando carregamento da organização.";
    } else if (schoolsCount === 0) {
        stage2Status = "pendente";
        stage2Summary = "Nenhuma escola cadastrada na rede";
        stage2Detail =
            "Cadastre ao menos uma unidade escolar para organizar turmas, educadores e estudantes.";
        stage2ActionLabel = "Cadastrar primeira escola";
        stage2ActionId = "add_school";
    } else if (classesCount === 0) {
        stage2Status = "pendente";
        stage2Summary = `${schoolsCount} ${schoolsCount === 1 ? "escola cadastrada" : "escolas cadastradas"} · 0 turmas`;
        stage2Detail = schools[0]
            ? `Crie a primeira turma em "${schools[0].name}" para alocar estudantes e educadores.`
            : "Crie a primeira turma na escola cadastrada para alocar estudantes e educadores.";
        stage2ActionLabel = "Criar primeira turma";
        stage2ActionId = "add_class";
    } else {
        stage2Status = "concluído";
        stage2Summary = `${schoolsCount} ${schoolsCount === 1 ? "escola" : "escolas"} · ${classesCount} ${classesCount === 1 ? "turma ativa" : "turmas ativas"}`;
        stage2Detail =
            schoolsWithoutClassesCount > 0
                ? `${schoolsWithoutClassesCount} ${schoolsWithoutClassesCount === 1 ? "escola ainda não possui" : "escolas ainda não possuem"} turmas cadastradas${schoolsWithoutClasses.length > 0 ? ` (${schoolsWithoutClasses.map((s) => s.name).join(", ")})` : ""}.`
                : "Todas as escolas ativas contam com turmas configuradas.";
        if (schoolsWithoutClassesCount > 0) {
            stage2ActionLabel = "Adicionar turma pendente";
            stage2ActionId = "add_class";
        }
    }

    const stage2: DeploymentStageItem = {
        id: "network_schools_classes",
        stepNumber: 2,
        title: "Configuração da rede, escolas e turmas",
        status: stage2Status,
        summary: stage2Summary,
        detail: stage2Detail,
        primaryActionLabel: stage2ActionLabel,
        primaryActionId: stage2ActionId,
    };

    // ── Etapa 3: Convites e vagas (contratadas, ocupadas e reservadas) ───────
    let stage3Status: DeploymentStageStatus = "pendente";
    let stage3Summary = "";
    let stage3Detail = "";
    let stage3ActionLabel: string | undefined;
    let stage3ActionId: DeploymentStageItem["primaryActionId"];

    if (!org || contractState === "unavailable") {
        stage3Status = "indisponível";
        stage3Summary = "Controle de vagas indisponível no momento";
        stage3Detail = subscriptionQueryError
            ? "Não foi possível confirmar o saldo contratual de vagas devido a uma falha temporária de leitura."
            : "Aguardando carregamento da organização.";
        if (subscriptionQueryError) {
            stage3ActionLabel = "Tentar novamente";
            stage3ActionId = "retry_contract";
        }
    } else if (!seats.hasActiveContract) {
        stage3Status = "bloqueado";
        stage3Summary = `0 vagas contratadas ativas · ${seats.occupiedStudentSeats} ocupadas · ${seats.reservedStudentSeats} reservadas`;
        stage3Detail =
            "A alocação de vagas de estudantes exige assinatura escolar ativa e vinculada na Etapa 1. Convites para equipe pedagógica continuam liberados.";
        stage3ActionLabel = stage1ActionLabel;
        stage3ActionId = stage1ActionId;
    } else if (seats.isQuotaFull) {
        stage3Status = seats.occupiedStudentSeats > 0 ? "concluído" : "bloqueado";
        stage3Summary = `Cota máxima atingida: ${seats.occupiedStudentSeats} ocupadas + ${seats.reservedStudentSeats} reservadas de ${seats.contractedSeats} contratadas (0 livres)`;
        stage3Detail =
            seats.expiredStudentInvitationsCount > 0
                ? `Todas as ${seats.contractedSeats} vagas de estudantes estão ocupadas ou reservadas. Há ${seats.expiredStudentInvitationsCount} convite(s) expirado(s) que não ocupam vaga.`
                : `Todas as ${seats.contractedSeats} vagas de estudantes estão ocupadas ou reservadas por convites pendentes válidos. Convites para educadores continuam liberados.`;
        if (seats.expiredStudentInvitationsCount > 0) {
            stage3ActionLabel = `Reemitir expirados (${seats.expiredStudentInvitationsCount})`;
            stage3ActionId = "reissue_expired_invites";
        } else if (seats.occupiedStudentSeats === 0) {
            stage3ActionLabel = "Convidar equipe docente";
            stage3ActionId = "invite_staff";
        }
    } else if (seats.occupiedStudentSeats === 0 && seats.reservedStudentSeats === 0) {
        stage3Status = "pendente";
        stage3Summary = `${seats.contractedSeats} contratadas · 0 ocupadas · 0 reservadas · ${seats.availableStudentSeats} disponíveis`;
        stage3Detail =
            seats.expiredStudentInvitationsCount > 0
                ? `Existem ${seats.expiredStudentInvitationsCount} convite(s) de estudante expirado(s) que liberaram reserva. Reemita-os ou convide novos alunos.`
                : "Envie os primeiros convites para estudantes reservarem e ativarem suas vagas na rede.";
        stage3ActionLabel =
            seats.expiredStudentInvitationsCount > 0
                ? `Reemitir expirados (${seats.expiredStudentInvitationsCount})`
                : "Convidar estudantes";
        stage3ActionId =
            seats.expiredStudentInvitationsCount > 0
                ? "reissue_expired_invites"
                : "invite_student";
    } else {
        stage3Status = seats.occupiedStudentSeats > 0 ? "concluído" : "pendente";
        stage3Summary = `${seats.contractedSeats} contratadas · ${seats.occupiedStudentSeats} ocupadas · ${seats.reservedStudentSeats} reservadas · ${seats.availableStudentSeats} disponíveis`;
        stage3Detail =
            seats.expiredStudentInvitationsCount > 0
                ? `${seats.expiredStudentInvitationsCount} convite(s) de estudante expiraram e liberaram vaga automaticamente.`
                : seats.occupiedStudentSeats > 0
                    ? "Vagas de estudantes ativas e contabilizadas dentro do limite contratado."
                    : "Convites de estudantes enviados e dentro do prazo de validade; aguardando primeiro aceite.";
        stage3ActionLabel =
            seats.expiredStudentInvitationsCount > 0
                ? `Reemitir expirados (${seats.expiredStudentInvitationsCount})`
                : "Convidar mais estudantes";
        stage3ActionId =
            seats.expiredStudentInvitationsCount > 0
                ? "reissue_expired_invites"
                : "invite_student";
    }

    const stage3: DeploymentStageItem = {
        id: "seats_and_invitations",
        stepNumber: 3,
        title: "Convites e vagas (contratadas, ocupadas e reservadas)",
        status: stage3Status,
        summary: stage3Summary,
        detail: stage3Detail,
        primaryActionLabel: stage3ActionLabel,
        primaryActionId: stage3ActionId,
    };

    // ── Etapa 4: Ativação de gestores e educadores ───────────────────────────
    let stage4Status: DeploymentStageStatus = "pendente";
    let stage4Summary = "";
    let stage4Detail = "";
    let stage4ActionLabel: string | undefined;
    let stage4ActionId: DeploymentStageItem["primaryActionId"];

    if (!org) {
        stage4Status = "indisponível";
        stage4Summary = "Equipe institucional indisponível";
        stage4Detail = "Aguardando carregamento da organização.";
    } else if (staff.hasPedagogicalTeam) {
        stage4Status = "concluído";
        stage4Summary = `${staff.activeOrgAdmins} gestor(es) · ${staff.activeSchoolAdmins} coord. escolar(es) · ${staff.activeEducators} educador(es) ativos`;
        stage4Detail =
            staff.validStaffInvitationsCount > 0
                ? `${staff.validStaffInvitationsCount} convite(s) adicional(is) para a equipe aguardando aceite.`
                : "Equipe pedagógica ativa e habilitada para conduzir atividades nas escolas.";
        stage4ActionLabel = "Convidar membro da equipe";
        stage4ActionId = "invite_staff";
    } else {
        stage4Status = "pendente";
        stage4Summary = `${staff.activeOrgAdmins} gestor(es) ativo(s) · 0 coordenadores ou educadores ativos`;
        stage4Detail =
            staff.validStaffInvitationsCount > 0
                ? `${staff.validStaffInvitationsCount} convite(s) para educador/coordenador enviado(s) e aguardando aceite.`
                : "Convide ao menos um coordenador escolar ou educador para acompanhar as turmas no dia a dia.";
        stage4ActionLabel = "Convidar educador ou coordenador";
        stage4ActionId = "invite_staff";
    }

    const stage4: DeploymentStageItem = {
        id: "staff_activation",
        stepNumber: 4,
        title: "Ativação de gestores e educadores",
        status: stage4Status,
        summary: stage4Summary,
        detail: stage4Detail,
        primaryActionLabel: stage4ActionLabel,
        primaryActionId: stage4ActionId,
    };

    // ── Etapa 5: Entrada dos alunos e atividade inicial ──────────────────────
    let stage5Status: DeploymentStageStatus = "pendente";
    let stage5Summary = "";
    let stage5Detail = "";
    let stage5ActionLabel: string | undefined;
    let stage5ActionId: DeploymentStageItem["primaryActionId"];

    if (!org || contractState === "unavailable") {
        stage5Status = "indisponível";
        stage5Summary = "Dados de entrada de estudantes indisponíveis";
        stage5Detail = subscriptionQueryError
            ? "A verificação de estudantes depende da leitura do contrato da organização."
            : "Aguardando carregamento da organização.";
    } else if (!seats.hasActiveContract) {
        stage5Status = "bloqueado";
        stage5Summary = "Entrada de estudantes aguardando contrato ativo";
        stage5Detail =
            "Assim que o contrato estiver ativo e vinculado na Etapa 1, os estudantes convidados poderão entrar e iniciar a jornada.";
    } else if (engagementError) {
        stage5Status = "indisponível";
        stage5Summary = `${seats.occupiedStudentSeats} estudante(s) ativo(s) · leitura de atividade indisponível`;
        stage5Detail = `Não foi possível consultar o resumo agregado de engajamento (${engagementError}).`;
        stage5ActionLabel = "Tentar novamente";
        stage5ActionId = "retry_engagement";
    } else if (seats.occupiedStudentSeats === 0) {
        stage5Status = "pendente";
        stage5Summary = "Nenhum estudante ativo na rede até o momento";
        stage5Detail =
            seats.reservedStudentSeats > 0
                ? `${seats.reservedStudentSeats} estudante(s) possuem convite válido pendente de aceite.`
                : "Envie convites de estudante na Etapa 3 para iniciar a entrada nas turmas.";
        if (!seats.isQuotaFull) {
            stage5ActionLabel = "Convidar estudantes";
            stage5ActionId = "invite_student";
        }
    } else if (engagementLoading || !engagement) {
        stage5Status = "pendente";
        stage5Summary = `${seats.occupiedStudentSeats} estudante(s) ativo(s) · verificando atividade agregada`;
        stage5Detail = "Consultando registros agregados dos últimos 30 dias.";
    } else {
        const suppressed = new Set(engagement.suppressed_metrics ?? []);
        const totalSessions =
            typeof engagement.total_sessions === "number" ? engagement.total_sessions : 0;
        const totalExercises =
            typeof engagement.total_exercises === "number" ? engagement.total_exercises : 0;
        const active7d =
            typeof engagement.active_users_7d === "number" ? engagement.active_users_7d : 0;
        const hasRecordedActivity =
            totalSessions > 0 || totalExercises > 0 || active7d > 0 || suppressed.size > 0;

        if (hasRecordedActivity) {
            stage5Status = "concluído";
            if (suppressed.size > 0 && totalSessions === 0) {
                stage5Summary = `${seats.occupiedStudentSeats} estudante(s) ativo(s) · atividade inicial registrada sob proteção de privacidade`;
                stage5Detail = `Há participação registrada, mas os valores numéricos permanecem ocultos até atingir o mínimo de ${engagement.minimum_group_size} participantes distintos (anonimato k).`;
            } else {
                stage5Summary = `${seats.occupiedStudentSeats} estudante(s) ativo(s) · ${totalSessions} sessões e ${totalExercises} exercícios (30d)`;
                stage5Detail =
                    "Atividade inicial dos estudantes confirmada em formato estritamente agregado e não clínico.";
            }
        } else {
            stage5Status = "pendente";
            stage5Summary = `${seats.occupiedStudentSeats} estudante(s) ativo(s) · aguardando primeira atividade`;
            stage5Detail =
                "Os estudantes já aceitaram o convite. Oriente a equipe pedagógica a conduzir a primeira atividade em turma.";
        }
    }

    const stage5: DeploymentStageItem = {
        id: "student_entry_and_activity",
        stepNumber: 5,
        title: "Entrada dos alunos e atividade inicial",
        status: stage5Status,
        summary: stage5Summary,
        detail: stage5Detail,
        primaryActionLabel: stage5ActionLabel,
        primaryActionId: stage5ActionId,
    };

    // ── Etapa 6: Confirmação de prontidão da rede e próximos passos ──────────
    let stage6Status: DeploymentStageStatus = "pendente";
    let stage6Summary = "";
    let stage6Detail = "";
    let stage6ActionLabel: string | undefined;
    let stage6ActionId: DeploymentStageItem["primaryActionId"];

    const coreReady =
        stage1.status === "concluído" &&
        stage2.status === "concluído" &&
        stage4.status === "concluído" &&
        seats.occupiedStudentSeats > 0;

    if (!org || contractState === "unavailable") {
        stage6Status = "indisponível";
        stage6Summary = "Diagnóstico de prontidão indisponível";
        stage6Detail = subscriptionQueryError
            ? "Restabelecendo leitura do contrato da organização para calcular a prontidão."
            : "Aguardando carregamento da organização.";
        if (subscriptionQueryError) {
            stage6ActionLabel = "Tentar novamente";
            stage6ActionId = "retry_contract";
        }
    } else if (stage1.status === "bloqueado") {
        stage6Status = "bloqueado";
        stage6Summary = "Implantação bloqueada por pendência contratual";
        stage6Detail =
            "Regularize ou vincule a assinatura escolar na Etapa 1 para destravar a operação completa com estudantes.";
        stage6ActionLabel = stage1.primaryActionLabel;
        stage6ActionId = stage1.primaryActionId;
    } else if (coreReady && stage5.status === "concluído") {
        stage6Status = "concluído";
        stage6Summary = "Rede pronta e em operação com estudantes e equipe ativa";
        stage6Detail =
            "Contrato vinculado, escolas e turmas estruturadas, equipe pedagógica habilitada e atividade inicial registrada. Acompanhe os indicadores agregados e exporte o relatório do piloto quando desejar.";
        stage6ActionLabel = "Baixar relatório do piloto (PDF)";
        stage6ActionId = "download_pilot_report";
    } else if (coreReady) {
        stage6Status = "pendente";
        stage6Summary = "Estrutura e acessos prontos · aguardando primeira atividade dos alunos";
        stage6Detail =
            "Contrato, escolas, turmas, educadores e estudantes já estão ativos. O próximo passo é realizar a primeira sessão pedagógica nas turmas.";
        stage6ActionLabel = schools.length > 0 ? "Abrir painel da escola" : undefined;
        stage6ActionId = schools.length > 0 ? "open_first_school" : undefined;
    } else {
        stage6Status = "pendente";
        const firstIncomplete = [stage1, stage2, stage4, stage3, stage5].find(
            (s) => s.status !== "concluído",
        );
        stage6Summary = `Implantação em andamento · foco atual: ${firstIncomplete?.title ?? "configuração inicial"}`;
        stage6Detail =
            firstIncomplete?.detail ??
            "Conclua as etapas anteriores para confirmar a prontidão operacional da rede.";
        stage6ActionLabel = firstIncomplete?.primaryActionLabel;
        stage6ActionId = firstIncomplete?.primaryActionId;
    }

    const stage6: DeploymentStageItem = {
        id: "network_readiness",
        stepNumber: 6,
        title: "Prontidão da rede e próximos passos do gestor",
        status: stage6Status,
        summary: stage6Summary,
        detail: stage6Detail,
        primaryActionLabel: stage6ActionLabel,
        primaryActionId: stage6ActionId,
    };

    const stages = [stage1, stage2, stage3, stage4, stage5, stage6];
    const completedCount = stages.filter((s) => s.status === "concluído").length;

    const firstActionableStage =
        stages.find((s) => s.status === "bloqueado") ??
        stages.find((s) => s.status === "indisponível") ??
        stages.find((s) => s.status === "pendente") ??
        stage6;

    const overallStatus: DeploymentStageStatus =
        stages.every((s) => s.status === "concluído")
            ? "concluído"
            : contractState === "unavailable"
                ? "indisponível"
                : stages.some((s) => s.status === "bloqueado")
                    ? "bloqueado"
                    : stages.some((s) => s.status === "indisponível") && completedCount === 0
                        ? "indisponível"
                        : "pendente";

    const invitationPipeline = computeInvitationPipeline({
        invitations,
        schools,
        classes,
        now,
        serverSnapshot: snapshot,
        contractState,
        schoolsCount,
        classesCount,
        hasPedagogicalTeam: staff.hasPedagogicalTeam,
        occupiedStudentSeats: seats.occupiedStudentSeats,
    });

    return {
        overallStatus,
        completedCount,
        totalStages: stages.length,
        contractState,
        seats,
        staff,
        invitationPipeline,
        schoolsWithoutClasses,
        allExpiredInvitations,
        stages,
        nextPriorityTitle: firstActionableStage.title,
        nextPriorityDescription: firstActionableStage.detail,
        nextPriorityActionId: firstActionableStage.primaryActionId,
        nextPriorityActionLabel: firstActionableStage.primaryActionLabel,
    };
}
