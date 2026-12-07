import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import NetworkDeploymentCenter from "./NetworkDeploymentCenter";
import {
    buildNetworkDeploymentModel,
    type BuildNetworkDeploymentInput,
    type OrganizationSubscriptionSnapshot,
} from "@/lib/network-deployment";
import type { ClassRoom, Invitation, Membership, Organization, School } from "@/hooks/useOrganizationDetail";

const NOW = new Date("2026-11-09T12:00:00.000Z");

const BASE_ORG: Organization = {
    id: "org-1",
    name: "Rede Municipal Aurora",
    slug: "rede-aurora",
    status: "active",
    created_at: "2026-11-01T10:00:00.000Z",
};

const ACTIVE_SUB: OrganizationSubscriptionSnapshot = {
    id: "sub-1",
    organization_name: "Rede Municipal Aurora",
    organization_id: "org-1",
    owner_id: "user-admin",
    status: "active",
    billing_interval: "yearly",
    max_seats: 50,
    current_period_start: "2026-11-01T00:00:00.000Z",
    current_period_end: "2027-11-01T00:00:00.000Z",
};

const ADMIN_MEMBER: Membership = {
    id: "m-admin",
    organization_id: "org-1",
    user_id: "user-admin",
    role: "org_admin",
    status: "active",
    school_id: null,
    class_id: null,
    created_at: "2026-11-01T10:00:00.000Z",
};

const SCHOOL_1: School = {
    id: "sch-1",
    organization_id: "org-1",
    name: "EMEF Castro Alves",
    municipality: "São Paulo",
    state_code: "SP",
    status: "active",
};

const CLASS_1: ClassRoom = {
    id: "cls-1",
    school_id: "sch-1",
    name: "9º Ano A",
    year: 2026,
    semester: 2,
    status: "active",
};

function makeInput(overrides: Partial<BuildNetworkDeploymentInput> = {}): BuildNetworkDeploymentInput {
    return {
        org: BASE_ORG,
        schools: [],
        classes: [],
        members: [ADMIN_MEMBER],
        invitations: [],
        linkedSubscription: ACTIVE_SUB,
        unlinkedSubscriptions: [],
        subscriptionQueryError: null,
        engagement: null,
        engagementLoading: false,
        engagementError: null,
        now: NOW,
        ...overrides,
    };
}

describe("Central de Implantação da Rede — 7 cenários operacionais obrigatórios", () => {
    it("Cenário 1: Rede recém-criada sem escolas orienta cadastro da primeira escola", () => {
        const onOpenAddSchool = vi.fn();
        const model = buildNetworkDeploymentModel(makeInput({ schools: [], classes: [] }));

        expect(model.stages[0].status).toBe("concluído");
        expect(model.stages[1].status).toBe("pendente");
        expect(model.stages[1].primaryActionId).toBe("add_school");

        render(
            <MemoryRouter>
                <NetworkDeploymentCenter
                    orgId={BASE_ORG.id}
                    orgName={BASE_ORG.name}
                    model={model}
                    canManage={true}
                    onOpenAddSchool={onOpenAddSchool}
                />
            </MemoryRouter>,
        );

        expect(screen.getByText("Nenhuma escola cadastrada na rede")).toBeInTheDocument();
        fireEvent.click(screen.getByTestId("stage-action-network_schools_classes"));
        expect(onOpenAddSchool).toHaveBeenCalledTimes(1);
    });

    it("Cenário 2: Rede com 1 escola e 0 turmas orienta criação da primeira turma", () => {
        const onOpenAddClass = vi.fn();
        const model = buildNetworkDeploymentModel(
            makeInput({
                schools: [SCHOOL_1],
                classes: [],
            }),
        );

        expect(model.stages[1].status).toBe("pendente");
        expect(model.stages[1].summary).toContain("1 escola cadastrada · 0 turmas");
        expect(model.stages[1].primaryActionId).toBe("add_class");

        render(
            <MemoryRouter>
                <NetworkDeploymentCenter
                    orgId={BASE_ORG.id}
                    orgName={BASE_ORG.name}
                    firstSchoolId={SCHOOL_1.id}
                    model={model}
                    canManage={true}
                    onOpenAddClass={onOpenAddClass}
                />
            </MemoryRouter>,
        );

        fireEvent.click(screen.getByTestId("stage-action-network_schools_classes"));
        expect(onOpenAddClass).toHaveBeenCalledTimes(1);
    });

    it("Cenário 3: Convites pendentes, expirados e aceitos contabilizam vagas sem dupla contagem e permitem reemissão", () => {
        const onReissue = vi.fn();
        const activeStudent: Membership = {
            id: "m-stu-1",
            organization_id: "org-1",
            user_id: "user-stu-1",
            role: "student",
            status: "active",
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
            created_at: "2026-11-02T10:00:00.000Z",
        };
        const pendingValidInvite: Invitation = {
            id: "inv-valid",
            organization_id: "org-1",
            invited_email: "aluno-valido@escola.br",
            role: "student",
            token: "tok-val",
            expires_at: "2026-11-15T12:00:00.000Z",
            accepted_at: null,
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
        };
        const expiredInvite: Invitation = {
            id: "inv-exp",
            organization_id: "org-1",
            invited_email: "aluno-expirado@escola.br",
            role: "student",
            token: "tok-exp",
            expires_at: "2026-11-05T12:00:00.000Z",
            accepted_at: null,
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
        };

        const model = buildNetworkDeploymentModel(
            makeInput({
                schools: [SCHOOL_1],
                classes: [CLASS_1],
                members: [ADMIN_MEMBER, activeStudent],
                invitations: [pendingValidInvite, expiredInvite],
                linkedSubscription: { ...ACTIVE_SUB, max_seats: 10 },
            }),
        );

        // 10 contratadas, 1 ocupada (aceita), 1 reservada (válida), 1 expirada (não reserva vaga) => 8 disponíveis
        expect(model.seats.contractedSeats).toBe(10);
        expect(model.seats.occupiedStudentSeats).toBe(1);
        expect(model.seats.reservedStudentSeats).toBe(1);
        expect(model.seats.availableStudentSeats).toBe(8);
        expect(model.seats.expiredStudentInvitations).toHaveLength(1);
        expect(model.stages[2].primaryActionId).toBe("reissue_expired_invites");

        render(
            <MemoryRouter>
                <NetworkDeploymentCenter
                    orgId={BASE_ORG.id}
                    orgName={BASE_ORG.name}
                    firstSchoolId={SCHOOL_1.id}
                    model={model}
                    canManage={true}
                    onReissueExpiredInvites={onReissue}
                />
            </MemoryRouter>,
        );

        expect(screen.getByTestId("seats-contracted-card")).toHaveTextContent("10");
        expect(screen.getByTestId("seats-occupied-card")).toHaveTextContent("1");
        expect(screen.getByTestId("seats-reserved-card")).toHaveTextContent("1");
        expect(screen.getByTestId("seats-available-card")).toHaveTextContent("8");

        fireEvent.click(screen.getByTestId("stage-action-seats_and_invitations"));
        expect(onReissue).toHaveBeenCalledTimes(1);
    });

    it("Cenário 4: Cota de vagas disponível vs cota esgotada bloqueia novos alunos mas preserva convite de equipe", () => {
        const pendingInvite1: Invitation = {
            id: "inv-1",
            organization_id: "org-1",
            invited_email: "b1@escola.br",
            role: "student",
            token: "t1",
            expires_at: "2026-11-16T00:00:00.000Z",
            accepted_at: null,
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
        };
        const pendingInvite2: Invitation = {
            id: "inv-2",
            organization_id: "org-1",
            invited_email: "b2@escola.br",
            role: "student",
            token: "t2",
            expires_at: "2026-11-16T00:00:00.000Z",
            accepted_at: null,
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
        };

        const fullModel = buildNetworkDeploymentModel(
            makeInput({
                schools: [SCHOOL_1],
                classes: [CLASS_1],
                invitations: [pendingInvite1, pendingInvite2],
                linkedSubscription: { ...ACTIVE_SUB, max_seats: 2 },
            }),
        );

        expect(fullModel.seats.isQuotaFull).toBe(true);
        expect(fullModel.seats.availableStudentSeats).toBe(0);
        // Com 0 alunos ativos e 2/2 vagas reservadas, a Etapa 3 alerta cota máxima e sugere convidar equipe docente
        expect(fullModel.stages[2].status).toBe("bloqueado");
        expect(fullModel.stages[2].summary).toContain("Cota máxima atingida: 0 ocupadas + 2 reservadas de 2 contratadas");
        expect(fullModel.stages[2].primaryActionId).toBe("invite_staff");
    });

    it("Cenário 5: Pagamento aprovado com associação pendente (association_pending) orienta vínculo explícito", () => {
        const onAssociate = vi.fn();
        const unlinkedSub: OrganizationSubscriptionSnapshot = {
            ...ACTIVE_SUB,
            id: "sub-unlinked",
            organization_id: null,
            max_seats: 80,
        };

        const model = buildNetworkDeploymentModel(
            makeInput({
                linkedSubscription: null,
                unlinkedSubscriptions: [unlinkedSub],
            }),
        );

        expect(model.contractState).toBe("association_pending");
        expect(model.stages[0].status).toBe("pendente");
        expect(model.stages[0].primaryActionId).toBe("associate_unlinked_subscription");
        // Enquanto não vinculada à organização, alocação de assentos na Etapa 3 fica bloqueada
        expect(model.stages[2].status).toBe("bloqueado");

        render(
            <MemoryRouter>
                <NetworkDeploymentCenter
                    orgId={BASE_ORG.id}
                    orgName={BASE_ORG.name}
                    model={model}
                    canManage={true}
                    onAssociateSubscription={onAssociate}
                />
            </MemoryRouter>,
        );

        fireEvent.click(screen.getByTestId("stage-action-contract_and_association"));
        expect(onAssociate).toHaveBeenCalledTimes(1);
    });

    it("Cenário 6: Usuário sem permissão administrativa vê estado somente leitura sem botões de mutação", () => {
        const model = buildNetworkDeploymentModel(makeInput({ schools: [], classes: [] }));

        render(
            <MemoryRouter>
                <NetworkDeploymentCenter
                    orgId={BASE_ORG.id}
                    orgName={BASE_ORG.name}
                    model={model}
                    canManage={false}
                />
            </MemoryRouter>,
        );

        expect(screen.queryByTestId("deployment-priority-cta")).not.toBeInTheDocument();
        expect(screen.queryByTestId("stage-action-network_schools_classes")).not.toBeInTheDocument();
        expect(screen.getAllByText("Somente leitura para seu perfil").length).toBeGreaterThan(0);
    });

    it("Cenário 7: Erro recuperável de backend marca etapa afetada como indisponível e permite tentar novamente", () => {
        const onRetryEngagement = vi.fn();
        const activeStudent: Membership = {
            id: "m-stu-1",
            organization_id: "org-1",
            user_id: "user-stu-1",
            role: "student",
            status: "active",
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
            created_at: "2026-11-02T10:00:00.000Z",
        };
        const activeEducator: Membership = {
            id: "m-edu-1",
            organization_id: "org-1",
            user_id: "user-edu-1",
            role: "educator",
            status: "active",
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
            created_at: "2026-11-02T10:00:00.000Z",
        };

        const model = buildNetworkDeploymentModel(
            makeInput({
                schools: [SCHOOL_1],
                classes: [CLASS_1],
                members: [ADMIN_MEMBER, activeEducator, activeStudent],
                engagementError: "Timeout na leitura de get_org_engagement_summary",
            }),
        );

        expect(model.stages[4].status).toBe("indisponível");
        expect(model.stages[4].primaryActionId).toBe("retry_engagement");

        render(
            <MemoryRouter>
                <NetworkDeploymentCenter
                    orgId={BASE_ORG.id}
                    orgName={BASE_ORG.name}
                    firstSchoolId={SCHOOL_1.id}
                    model={model}
                    canManage={true}
                    actionError="Falha temporária na sincronização."
                    onRetryEngagement={onRetryEngagement}
                />
            </MemoryRouter>,
        );

        expect(screen.getByTestId("deployment-action-error")).toHaveTextContent(
            "Falha temporária na sincronização.",
        );
        fireEvent.click(screen.getByTestId("stage-action-student_entry_and_activity"));
        expect(onRetryEngagement).toHaveBeenCalledTimes(1);
    });

    it("Cenário 8 (Critério 8.H): Falha na leitura contratual (subscriptionQueryError) aparece como indisponível — nunca como 'sem contrato' ou '0 vagas contratadas'", () => {
        const onRetryContract = vi.fn();

        const model = buildNetworkDeploymentModel(
            makeInput({
                schools: [SCHOOL_1],
                classes: [CLASS_1],
                linkedSubscription: null,
                unlinkedSubscriptions: [],
                subscriptionQueryError: "Falha de rede em get_org_deployment_snapshot",
            }),
        );

        expect(model.contractState).toBe("unavailable");
        expect(model.stages[0].status).toBe("indisponível");
        expect(model.stages[0].primaryActionId).toBe("retry_contract");
        expect(model.stages[2].status).toBe("indisponível");
        expect(model.stages[2].primaryActionId).toBe("retry_contract");
        expect(model.stages[4].status).toBe("indisponível");
        expect(model.stages[5].status).toBe("indisponível");

        render(
            <MemoryRouter>
                <NetworkDeploymentCenter
                    orgId={BASE_ORG.id}
                    orgName={BASE_ORG.name}
                    firstSchoolId={SCHOOL_1.id}
                    model={model}
                    canManage={true}
                    onRetryContract={onRetryContract}
                />
            </MemoryRouter>,
        );

        expect(screen.getByText("Estado contratual indisponível no momento")).toBeInTheDocument();
        expect(screen.queryByText("Nenhuma assinatura ativa vinculada a esta organização")).not.toBeInTheDocument();
        expect(screen.getByTestId("seats-contracted-card")).toHaveTextContent("—");
        expect(screen.getByTestId("seats-contracted-card")).toHaveTextContent("Leitura contratual indisponível");
        expect(screen.getByTestId("seats-available-card")).toHaveTextContent("—");

        fireEvent.click(screen.getByTestId("stage-action-contract_and_association"));
        expect(onRetryContract).toHaveBeenCalledTimes(1);
    });

    it("Cenário 9 (Critério 8.D): ServerDeploymentSnapshot autoritativo prevalece sobre listas client-side truncadas (>1.000 linhas) e exclui e-mails de alunos já ativos", () => {
        const duplicatePendingForActiveStudent: Invitation = {
            id: "inv-dup-active",
            organization_id: "org-1",
            invited_email: "aluno-ja-ativo@escola.br",
            role: "student",
            token: "tok-dup",
            expires_at: "2026-11-20T00:00:00.000Z",
            accepted_at: null,
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
        };

        const model = buildNetworkDeploymentModel(
            makeInput({
                schools: [SCHOOL_1],
                classes: [CLASS_1],
                // Simula lista client-side truncada (apenas 1 membro carregado na página local)
                members: [ADMIN_MEMBER],
                invitations: [duplicatePendingForActiveStudent],
                // Snapshot autoritativo do servidor com 1.250 alunos ocupados e 15 reservados reais
                serverSnapshot: {
                    organization_id: BASE_ORG.id,
                    reference_at: NOW.toISOString(),
                    contract_state: "active_linked",
                    has_active_contract: true,
                    contracted_seats: 1500,
                    occupied_student_seats: 1250,
                    reserved_student_seats: 15,
                    available_student_seats: 235,
                    is_quota_full: false,
                    expired_student_invitations_count: 18,
                    active_educators_count: 42,
                    active_school_admins_count: 6,
                    active_org_admins_count: 2,
                    valid_staff_invitations_count: 3,
                    expired_staff_invitations_count: 1,
                    schools_count: 8,
                    classes_count: 45,
                    schools_without_classes_count: 0,
                    unlinked_active_subscriptions_count: 0,
                    unlinked_max_seats: 0,
                    subscription: {
                        ...ACTIVE_SUB,
                        max_seats: 1500,
                    },
                },
            }),
        );

        expect(model.contractState).toBe("active_linked");
        expect(model.seats.contractedSeats).toBe(1500);
        expect(model.seats.occupiedStudentSeats).toBe(1250);
        expect(model.seats.reservedStudentSeats).toBe(15);
        expect(model.seats.availableStudentSeats).toBe(235);
        expect(model.seats.expiredStudentInvitationsCount).toBe(18);
        expect(model.staff.activeEducators).toBe(42);
        expect(model.staff.activeSchoolAdmins).toBe(6);
        expect(model.staff.activeOrgAdmins).toBe(2);
        expect(model.staff.validStaffInvitationsCount).toBe(3);

        // E no fallback puro (sem serverSnapshot), activeStudentEmails evita contar convite pendente de aluno já ativo:
        const fallbackModel = buildNetworkDeploymentModel(
            makeInput({
                schools: [SCHOOL_1],
                classes: [CLASS_1],
                members: [
                    ADMIN_MEMBER,
                    {
                        id: "m-stu-active",
                        organization_id: "org-1",
                        user_id: "u-stu-active",
                        role: "student",
                        status: "active",
                        school_id: SCHOOL_1.id,
                        class_id: CLASS_1.id,
                        created_at: "2026-11-01T10:00:00.000Z",
                    },
                ],
                invitations: [duplicatePendingForActiveStudent],
                activeStudentEmails: ["aluno-ja-ativo@escola.br"],
                linkedSubscription: { ...ACTIVE_SUB, max_seats: 10 },
            }),
        );

        expect(fallbackModel.seats.occupiedStudentSeats).toBe(1);
        expect(fallbackModel.seats.reservedStudentSeats).toBe(0);
        expect(fallbackModel.seats.availableStudentSeats).toBe(9);
    });

    it("Cenário 10 (Critério 8.I): Métrica agregada suprimida por k-anonimato é exibida como sob proteção de privacidade e não como zero", () => {
        const activeStudent: Membership = {
            id: "m-stu-1",
            organization_id: "org-1",
            user_id: "user-stu-1",
            role: "student",
            status: "active",
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
            created_at: "2026-11-02T10:00:00.000Z",
        };
        const activeEducator: Membership = {
            id: "m-edu-1",
            organization_id: "org-1",
            user_id: "user-edu-1",
            role: "educator",
            status: "active",
            school_id: SCHOOL_1.id,
            class_id: CLASS_1.id,
            created_at: "2026-11-02T10:00:00.000Z",
        };

        const model = buildNetworkDeploymentModel(
            makeInput({
                schools: [SCHOOL_1],
                classes: [CLASS_1],
                members: [ADMIN_MEMBER, activeEducator, activeStudent],
                engagement: {
                    organization_id: BASE_ORG.id,
                    generated_at: NOW.toISOString(),
                    period_days: 30,
                    minimum_group_size: 5,
                    analytics_suppressed: true,
                    suppressed_metrics: [
                        "total_sessions",
                        "total_exercises",
                        "total_ai_interactions",
                        "active_users_7d",
                        "active_users_30d",
                    ],
                    eligible_universe: 1,
                    total_sessions: null,
                    total_exercises: null,
                    total_ai_interactions: null,
                    active_users_7d: null,
                    active_users_30d: null,
                    nps_avg: null,
                    nps_count: null,
                    nps_promoters: null,
                    nps_detractors: null,
                },
            }),
        );

        expect(model.stages[4].status).toBe("concluído");
        expect(model.stages[4].summary).toContain("atividade inicial registrada sob proteção de privacidade");
        expect(model.stages[4].detail).toContain("mínimo de 5 participantes distintos (anonimato k)");
        expect(model.stages[5].status).toBe("concluído");
    });

    it("Cenário 11 (Onda 3 Seção 7): Pipeline de convites até a entrada distingue 'Envio aceito pelo provedor' de 'Entrega confirmada', responde o que impede a implantação e recupera falhas preservando escopo", () => {
        const onRecoverFailed = vi.fn();
        const onRecoverSingle = vi.fn();

        const model = buildNetworkDeploymentModel(
            makeInput({
                schools: [SCHOOL_1],
                classes: [CLASS_1],
                members: [ADMIN_MEMBER],
                serverSnapshot: {
                    organization_id: BASE_ORG.id,
                    reference_at: NOW.toISOString(),
                    contract_state: "active_linked",
                    has_active_contract: true,
                    contracted_seats: 50,
                    occupied_student_seats: 2,
                    reserved_student_seats: 4,
                    available_student_seats: 44,
                    is_quota_full: false,
                    expired_student_invitations_count: 1,
                    active_org_admins_count: 1,
                    active_school_admins_count: 1,
                    active_educators_count: 1,
                    valid_staff_invitations_count: 1,
                    expired_staff_invitations_count: 0,
                    schools_count: 1,
                    classes_count: 1,
                    schools_without_classes_count: 0,
                    unlinked_active_subscriptions_count: 0,
                    unlinked_max_seats: 0,
                    subscription: ACTIVE_SUB,
                    invitation_pipeline: {
                        created_total_count: 7,
                        queued_count: 1,
                        provider_accepted_count: 2,
                        delivered_count: 0,
                        failed_recoverable_count: 1,
                        expired_count: 1,
                        accepted_count: 2,
                        items: [
                            {
                                invitation_id: "inv-failed-1",
                                invited_email: "prof-falha@escola.br",
                                role: "educator",
                                school_id: SCHOOL_1.id,
                                school_name: SCHOOL_1.name,
                                class_id: CLASS_1.id,
                                class_name: CLASS_1.name,
                                delivery_state: "failed_recoverable",
                                outbox_status: "failed",
                                delivery_error: "Resend error 503: temporary upstream failure",
                                created_at: "2026-11-09T10:00:00.000Z",
                                expires_at: "2026-11-16T10:00:00.000Z",
                                accepted_at: null,
                                sent_at: null,
                                can_recover: true,
                            },
                            {
                                invitation_id: "inv-provider-1",
                                invited_email: "aluno-aceito-provedor@escola.br",
                                role: "student",
                                school_id: SCHOOL_1.id,
                                school_name: SCHOOL_1.name,
                                class_id: CLASS_1.id,
                                class_name: CLASS_1.name,
                                delivery_state: "provider_accepted",
                                outbox_status: "sent",
                                delivery_error: null,
                                created_at: "2026-11-09T10:05:00.000Z",
                                expires_at: "2026-11-16T10:05:00.000Z",
                                accepted_at: null,
                                sent_at: "2026-11-09T10:06:00.000Z",
                                can_recover: false,
                            },
                        ],
                    },
                },
            }),
        );

        expect(model.invitationPipeline.createdTotalCount).toBe(7);
        expect(model.invitationPipeline.failedRecoverableCount).toBe(1);
        expect(model.invitationPipeline.providerAcceptedCount).toBe(2);
        expect(model.invitationPipeline.deliveredCount).toBe(0);
        expect(model.invitationPipeline.immediateActionId).toBe("recover_failed_invites");
        expect(model.invitationPipeline.blockerQuestionAnswer).toContain(
            "1 convite(s) apresentaram falha recuperável no envio",
        );

        render(
            <MemoryRouter>
                <NetworkDeploymentCenter
                    orgId={BASE_ORG.id}
                    orgName={BASE_ORG.name}
                    firstSchoolId={SCHOOL_1.id}
                    model={model}
                    canManage={true}
                    onRecoverFailedInvites={onRecoverFailed}
                    onRecoverSingleInvite={onRecoverSingle}
                />
            </MemoryRouter>,
        );

        expect(screen.getByTestId("invitation-pipeline-panel")).toBeInTheDocument();
        expect(screen.getByTestId("deployment-blocker-answer")).toHaveTextContent(
            "1 convite(s) apresentaram falha recuperável no envio",
        );
        expect(screen.getByTestId("pipeline-count-created")).toHaveTextContent("7");
        expect(screen.getByTestId("pipeline-count-queued")).toHaveTextContent("1");
        expect(screen.getByTestId("pipeline-count-provider-accepted")).toHaveTextContent(
            "Envio aceito pelo provedor",
        );
        expect(screen.getByTestId("pipeline-count-provider-accepted")).toHaveTextContent(
            "Aceito pelo provedor ≠ entrega confirmada",
        );
        expect(screen.getByTestId("pipeline-count-failed")).toHaveTextContent("1");
        expect(screen.getByTestId("pipeline-count-expired")).toHaveTextContent("1");
        expect(screen.getByTestId("pipeline-count-accepted")).toHaveTextContent("2");

        expect(screen.getByTestId("pipeline-item-state-inv-failed-1")).toHaveTextContent(
            "Falha recuperável",
        );
        expect(screen.getByTestId("pipeline-item-state-inv-provider-1")).toHaveTextContent(
            "Envio aceito pelo provedor",
        );

        fireEvent.click(screen.getByTestId("invitation-pipeline-immediate-action"));
        expect(onRecoverFailed).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByTestId("pipeline-recover-inv-failed-1"));
        expect(onRecoverSingle).toHaveBeenCalledWith(
            expect.objectContaining({
                invitation_id: "inv-failed-1",
                invited_email: "prof-falha@escola.br",
                role: "educator",
                school_id: SCHOOL_1.id,
                class_id: CLASS_1.id,
            }),
        );
    });
});
