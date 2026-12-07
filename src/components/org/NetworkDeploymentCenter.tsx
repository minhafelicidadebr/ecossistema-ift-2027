import { useState } from "react";
import { Link } from "react-router-dom";
import {
    AlertTriangle,
    ArrowRight,
    CheckCircle2,
    Clock,
    Download,
    KeyRound,
    Link2,
    Lock,
    RefreshCw,
    School as SchoolIcon,
    ShieldCheck,
    UserCheck,
    UserPlus,
    Users,
} from "lucide-react";
import { buildSchoolPath } from "@/lib/role-home";
import {
    INVITATION_DELIVERY_STATE_LABELS,
    type DeploymentStageItem,
    type DeploymentStageStatus,
    type InvitationDeliveryState,
    type InvitationPipelineItem,
    type NetworkDeploymentModel,
} from "@/lib/network-deployment";

const ROLE_LABELS_PT: Record<string, string> = {
    org_admin: "Gestor de Rede",
    school_admin: "Coord. Escolar",
    educator: "Educador",
    student: "Estudante",
    guardian: "Responsável",
};

const DELIVERY_STATE_BADGE: Record<InvitationDeliveryState, string> = {
    queued: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    provider_accepted: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    delivered: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    failed_recoverable: "border-destructive/40 bg-destructive/10 text-destructive",
    expired: "border-border bg-muted/60 text-muted-foreground",
    accepted: "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
};

export interface NetworkDeploymentCenterProps {
    orgId: string;
    orgName: string;
    firstSchoolId?: string | null;
    model: NetworkDeploymentModel;
    canManage: boolean;
    busyAction?: string | null;
    actionError?: string | null;
    actionSuccess?: string | null;
    onClaimByEmail?: () => Promise<void> | void;
    onClaimByToken?: (token: string) => Promise<void> | void;
    onAssociateSubscription?: () => Promise<void> | void;
    onOpenAddSchool?: () => void;
    onOpenAddClass?: () => void;
    onOpenInviteStudent?: () => void;
    onOpenInviteStaff?: () => void;
    onReissueExpiredInvites?: () => Promise<void> | void;
    onRecoverFailedInvites?: () => Promise<void> | void;
    onRecoverSingleInvite?: (item: InvitationPipelineItem) => Promise<void> | void;
    onRetryContract?: () => void;
    onRetryEngagement?: () => void;
    onDownloadReport?: () => Promise<void> | void;
}

const STATUS_META: Record<
    DeploymentStageStatus,
    {
        label: string;
        dotClass: string;
        textClass: string;
        borderClass: string;
        icon: typeof CheckCircle2;
    }
> = {
    concluído: {
        label: "Concluído",
        dotClass: "bg-emerald-500",
        textClass: "text-emerald-600 dark:text-emerald-400",
        borderClass: "border-emerald-500/30 bg-emerald-500/[0.03]",
        icon: CheckCircle2,
    },
    pendente: {
        label: "Pendente",
        dotClass: "bg-amber-500",
        textClass: "text-amber-600 dark:text-amber-400",
        borderClass: "border-border/60 bg-card/60",
        icon: Clock,
    },
    bloqueado: {
        label: "Bloqueado",
        dotClass: "bg-destructive",
        textClass: "text-destructive",
        borderClass: "border-destructive/40 bg-destructive/[0.04]",
        icon: Lock,
    },
    indisponível: {
        label: "Indisponível",
        dotClass: "bg-muted-foreground",
        textClass: "text-muted-foreground",
        borderClass: "border-border/50 bg-muted/20",
        icon: AlertTriangle,
    },
};

export default function NetworkDeploymentCenter({
    orgName,
    firstSchoolId,
    model,
    canManage,
    busyAction = null,
    actionError = null,
    actionSuccess = null,
    onClaimByEmail,
    onClaimByToken,
    onAssociateSubscription,
    onOpenAddSchool,
    onOpenAddClass,
    onOpenInviteStudent,
    onOpenInviteStaff,
    onReissueExpiredInvites,
    onRecoverFailedInvites,
    onRecoverSingleInvite,
    onRetryContract,
    onRetryEngagement,
    onDownloadReport,
}: NetworkDeploymentCenterProps) {
    const [showTokenClaim, setShowTokenClaim] = useState(false);
    const [claimTokenInput, setClaimTokenInput] = useState("");

    const overallMeta = STATUS_META[model.overallStatus];
    const { seats, staff, invitationPipeline } = model;
    const isContractUnavailable = model.contractState === "unavailable";
    const seatUsagePct =
        seats.contractedSeats > 0
            ? Math.min(
                  100,
                  Math.round(
                      ((seats.occupiedStudentSeats + seats.reservedStudentSeats) /
                          seats.contractedSeats) *
                          100,
                  ),
              )
            : 0;

    const handleStageAction = (actionId?: DeploymentStageItem["primaryActionId"]) => {
        if (!actionId) return;
        switch (actionId) {
            case "claim_subscription":
                void onClaimByEmail?.();
                break;
            case "associate_unlinked_subscription":
                void onAssociateSubscription?.();
                break;
            case "retry_contract":
                onRetryContract?.();
                break;
            case "add_school":
                onOpenAddSchool?.();
                break;
            case "add_class":
                onOpenAddClass?.();
                break;
            case "invite_student":
                onOpenInviteStudent?.();
                break;
            case "invite_staff":
                onOpenInviteStaff?.();
                break;
            case "reissue_expired_invites":
                void onReissueExpiredInvites?.();
                break;
            case "recover_failed_invites":
                void (onRecoverFailedInvites ?? onReissueExpiredInvites)?.();
                break;
            case "retry_engagement":
                onRetryEngagement?.();
                break;
            case "download_pilot_report":
                void onDownloadReport?.();
                break;
            default:
                break;
        }
    };

    const handleTokenSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = claimTokenInput.trim();
        if (!trimmed || !onClaimByToken) return;
        void onClaimByToken(trimmed);
    };

    return (
        <section
            aria-label="Central de Implantação da Rede"
            data-testid="network-deployment-center"
            className="mb-8 rounded-2xl border border-border/60 bg-card/70 p-5 sm:p-6"
        >
            {/* Cabeçalho operacional da Central */}
            <div className="flex flex-col gap-4 border-b border-border/50 pb-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-semibold uppercase tracking-wider text-foreground">
                            Central de Implantação da Rede
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1.5 font-medium">
                            <span
                                className={`h-2 w-2 rounded-full ${overallMeta.dotClass}`}
                                aria-hidden="true"
                            />
                            <span className={overallMeta.textClass} data-testid="deployment-overall-status">
                                Status geral: {overallMeta.label}
                            </span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums font-medium">
                            {model.completedCount} de {model.totalStages} etapas concluídas
                        </span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-foreground sm:text-xl">
                        Jornada operacional — {orgName}
                    </h2>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                        Próximo passo prioritário:{" "}
                        <strong className="font-semibold text-foreground">
                            {model.nextPriorityTitle}
                        </strong>{" "}
                        — {model.nextPriorityDescription}
                    </p>
                </div>

                {/* Ações rápidas de implantação */}
                {canManage && (
                    <div className="flex flex-wrap items-center gap-2">
                        {model.nextPriorityActionId && model.nextPriorityActionLabel && (
                            <button
                                type="button"
                                onClick={() => handleStageAction(model.nextPriorityActionId)}
                                disabled={Boolean(busyAction)}
                                data-testid="deployment-priority-cta"
                                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                {model.nextPriorityActionLabel}
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => setShowTokenClaim((prev) => !prev)}
                            data-testid="toggle-token-claim"
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border/60 bg-background px-3.5 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                            Usar código de ativação
                        </button>
                    </div>
                )}
            </div>

            {/* Feedback de operação (erro recuperável ou confirmação explícita) */}
            {actionError && (
                <div
                    role="alert"
                    data-testid="deployment-action-error"
                    className="mt-4 flex items-start gap-2.5 rounded-xl border border-destructive/40 bg-destructive/10 p-3.5 text-xs text-destructive"
                >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div className="flex-1">
                        <p className="font-bold">Não foi possível concluir a operação</p>
                        <p className="mt-0.5 text-destructive/90">{actionError}</p>
                    </div>
                </div>
            )}

            {actionSuccess && (
                <div
                    role="status"
                    data-testid="deployment-action-success"
                    className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 dark:text-emerald-300"
                >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div className="flex-1">
                        <p className="font-bold">Etapa atualizada com sucesso</p>
                        <p className="mt-0.5">{actionSuccess}</p>
                    </div>
                </div>
            )}

            {/* Formulário opcional de associação por claim_token (quando o e-mail de compra difere do login) */}
            {showTokenClaim && canManage && (
                <form
                    onSubmit={handleTokenSubmit}
                    data-testid="token-claim-form"
                    className="mt-4 flex flex-col gap-2.5 rounded-xl border border-border/60 bg-background/80 p-4 sm:flex-row sm:items-center"
                >
                    <div className="flex-1">
                        <label
                            htmlFor="deployment-claim-token"
                            className="block text-xs font-semibold text-foreground"
                        >
                            Código de reivindicação da assinatura escolar (UUID)
                        </label>
                        <p className="text-[11px] text-muted-foreground">
                            Use quando a compra foi realizada com um e-mail diferente do seu login atual.
                        </p>
                    </div>
                    <input
                        id="deployment-claim-token"
                        type="text"
                        value={claimTokenInput}
                        onChange={(e) => setClaimTokenInput(e.target.value)}
                        placeholder="00000000-0000-0000-0000-000000000000"
                        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/50 sm:w-72"
                    />
                    <button
                        type="submit"
                        disabled={Boolean(busyAction) || !claimTokenInput.trim()}
                        className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground disabled:opacity-50"
                    >
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {busyAction === "claim_token" ? "Validando…" : "Associar"}
                    </button>
                </form>
            )}

            {/* Painel de Assentos de Estudantes e Equipe (tabular-nums) */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div
                    className="rounded-xl border border-border/50 bg-background/60 p-3.5"
                    data-testid="seats-contracted-card"
                >
                    <p className="text-[11px] font-medium text-muted-foreground">
                        Vagas de estudantes contratadas
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold tabular-nums text-foreground">
                        {isContractUnavailable ? "—" : seats.contractedSeats}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {isContractUnavailable
                            ? "Leitura contratual indisponível"
                            : seats.hasActiveContract
                                ? `Ocupação + reserva: ${seatUsagePct}%`
                                : "Requer contrato ativo vinculado"}
                    </p>
                </div>

                <div
                    className="rounded-xl border border-border/50 bg-background/60 p-3.5"
                    data-testid="seats-occupied-card"
                >
                    <p className="text-[11px] font-medium text-muted-foreground">
                        Ocupadas (estudantes ativos)
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold tabular-nums text-foreground">
                        {isContractUnavailable ? "—" : seats.occupiedStudentSeats}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                        Membros com papel estudante ativo
                    </p>
                </div>

                <div
                    className="rounded-xl border border-border/50 bg-background/60 p-3.5"
                    data-testid="seats-reserved-card"
                >
                    <p className="text-[11px] font-medium text-muted-foreground">
                        Reservadas (convites válidos)
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold tabular-nums text-foreground">
                        {isContractUnavailable ? "—" : seats.reservedStudentSeats}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {seats.expiredStudentInvitationsCount > 0
                            ? `${seats.expiredStudentInvitationsCount} expirado(s) não reservam vaga`
                            : "Dentro do prazo de validade"}
                    </p>
                </div>

                <div
                    className="rounded-xl border border-border/50 bg-background/60 p-3.5"
                    data-testid="seats-available-card"
                >
                    <p className="text-[11px] font-medium text-muted-foreground">
                        Vagas disponíveis para convite
                    </p>
                    <p
                        className={`mt-1 font-display text-2xl font-bold tabular-nums ${
                            seats.isQuotaFull ? "text-amber-600 dark:text-amber-400" : "text-foreground"
                        }`}
                    >
                        {isContractUnavailable ? "—" : seats.availableStudentSeats}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {isContractUnavailable
                            ? "Aguardando sincronização contratual"
                            : seats.isQuotaFull
                                ? "Limite de alunos atingido · equipe livre"
                                : `Equipe ativa: ${staff.activeOrgAdmins + staff.activeSchoolAdmins + staff.activeEducators}`}
                    </p>
                </div>
            </div>

            {/* Grade das 6 Etapas de Implantação */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                {model.stages.map((stage) => {
                    const meta = STATUS_META[stage.status];
                    const StatusIcon = meta.icon;
                    return (
                        <article
                            key={stage.id}
                            data-stage-id={stage.id}
                            data-stage-status={stage.status}
                            className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${meta.borderClass}`}
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2 text-[11px]">
                                    <span className="font-semibold uppercase tracking-wider text-muted-foreground tabular-nums">
                                        Etapa {stage.stepNumber}
                                    </span>
                                    <span
                                        className={`inline-flex items-center gap-1 font-semibold ${meta.textClass}`}
                                    >
                                        <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                        {meta.label}
                                    </span>
                                </div>

                                <h3 className="mt-2 font-display text-sm font-bold text-foreground">
                                    {stage.title}
                                </h3>

                                <p className="mt-1 text-xs font-medium text-foreground/90 tabular-nums">
                                    {stage.summary}
                                </p>

                                <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                                    {stage.detail}
                                </p>
                            </div>

                            {/* Ações concretas da etapa */}
                            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/40 pt-3">
                                {stage.primaryActionId === "open_first_school" && firstSchoolId ? (
                                    <Link
                                        to={buildSchoolPath(firstSchoolId)}
                                        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border/60 bg-background px-3 py-1.5 text-xs font-bold text-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <SchoolIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                        {stage.primaryActionLabel}
                                    </Link>
                                ) : stage.primaryActionId && stage.primaryActionLabel && canManage ? (
                                    <button
                                        type="button"
                                        onClick={() => handleStageAction(stage.primaryActionId)}
                                        disabled={Boolean(busyAction)}
                                        data-testid={`stage-action-${stage.id}`}
                                        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border/60 bg-background px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-muted disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        {(stage.primaryActionId === "reissue_expired_invites" ||
                                            stage.primaryActionId === "recover_failed_invites") && (
                                            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                                        )}
                                        {stage.primaryActionId === "download_pilot_report" && (
                                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                                        )}
                                        {(stage.primaryActionId === "invite_student" ||
                                            stage.primaryActionId === "invite_staff") && (
                                            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                                        )}
                                        {stage.primaryActionLabel}
                                    </button>
                                ) : null}

                                {stage.id === "contract_and_association" &&
                                    stage.status !== "concluído" && (
                                        <Link
                                            to="/escolas"
                                            className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground hover:underline"
                                        >
                                            Ver planos escolares
                                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                        </Link>
                                    )}

                                {stage.id === "seats_and_invitations" &&
                                    seats.hasActiveContract &&
                                    !seats.isQuotaFull &&
                                    stage.primaryActionId !== "invite_student" &&
                                    canManage && (
                                        <button
                                            type="button"
                                            onClick={onOpenInviteStudent}
                                            className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground hover:underline"
                                        >
                                            <Users className="h-3.5 w-3.5" aria-hidden="true" />
                                            Convidar estudante
                                        </button>
                                    )}

                                {stage.status === "concluído" && !stage.primaryActionId && (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                        Requisito validado no servidor
                                    </span>
                                )}

                                {!canManage && stage.status !== "concluído" && (
                                    <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                                        <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                        Somente leitura para seu perfil
                                    </span>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>

            {/* Acompanhamento de Convites até a Entrada (Onda 3 Seção 7) */}
            <div
                data-testid="invitation-pipeline-panel"
                className="mt-5 rounded-xl border border-border/60 bg-background/60 p-4"
            >
                <div className="flex flex-col gap-3 border-b border-border/40 pb-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Acompanhamento de Convites até a Entrada
                        </p>
                        <h3 className="font-display text-sm font-bold text-foreground">
                            O que está impedindo minha implantação e qual ação posso executar agora?
                        </h3>
                        <p
                            data-testid="deployment-blocker-answer"
                            className="text-xs text-muted-foreground"
                        >
                            {invitationPipeline.blockerQuestionAnswer}
                        </p>
                    </div>
                    {canManage &&
                        invitationPipeline.immediateActionId &&
                        invitationPipeline.immediateActionLabel && (
                            <button
                                type="button"
                                onClick={() => handleStageAction(invitationPipeline.immediateActionId)}
                                disabled={Boolean(busyAction)}
                                data-testid="invitation-pipeline-immediate-action"
                                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary transition-colors hover:bg-primary/20 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                                {invitationPipeline.immediateActionLabel}
                            </button>
                        )}
                </div>

                {/* Contagens autoritativas por estado do ciclo de vida do convite */}
                <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                    <div
                        data-testid="pipeline-count-created"
                        className="rounded-lg border border-border/50 bg-card/60 p-2.5"
                    >
                        <p className="text-[11px] font-medium text-muted-foreground">Convite criado</p>
                        <p className="mt-0.5 font-display text-lg font-bold tabular-nums text-foreground">
                            {invitationPipeline.createdTotalCount}
                        </p>
                    </div>
                    <div
                        data-testid="pipeline-count-queued"
                        className="rounded-lg border border-border/50 bg-card/60 p-2.5"
                    >
                        <p className="text-[11px] font-medium text-muted-foreground">
                            {INVITATION_DELIVERY_STATE_LABELS.queued}
                        </p>
                        <p className="mt-0.5 font-display text-lg font-bold tabular-nums text-foreground">
                            {invitationPipeline.queuedCount}
                        </p>
                    </div>
                    <div
                        data-testid="pipeline-count-provider-accepted"
                        className="rounded-lg border border-border/50 bg-card/60 p-2.5"
                    >
                        <p className="text-[11px] font-medium text-muted-foreground">
                            {invitationPipeline.deliveredCount > 0
                                ? INVITATION_DELIVERY_STATE_LABELS.delivered
                                : INVITATION_DELIVERY_STATE_LABELS.provider_accepted}
                        </p>
                        <p className="mt-0.5 font-display text-lg font-bold tabular-nums text-foreground">
                            {invitationPipeline.providerAcceptedCount + invitationPipeline.deliveredCount}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                            {invitationPipeline.deliveredCount > 0
                                ? `${invitationPipeline.deliveredCount} confirmada(s) · ${invitationPipeline.providerAcceptedCount} aceita(s) pelo provedor`
                                : "Aceito pelo provedor ≠ entrega confirmada"}
                        </p>
                    </div>
                    <div
                        data-testid="pipeline-count-failed"
                        className="rounded-lg border border-border/50 bg-card/60 p-2.5"
                    >
                        <p className="text-[11px] font-medium text-muted-foreground">
                            {INVITATION_DELIVERY_STATE_LABELS.failed_recoverable}
                        </p>
                        <p
                            className={`mt-0.5 font-display text-lg font-bold tabular-nums ${
                                invitationPipeline.failedRecoverableCount > 0
                                    ? "text-destructive"
                                    : "text-foreground"
                            }`}
                        >
                            {invitationPipeline.failedRecoverableCount}
                        </p>
                    </div>
                    <div
                        data-testid="pipeline-count-expired"
                        className="rounded-lg border border-border/50 bg-card/60 p-2.5"
                    >
                        <p className="text-[11px] font-medium text-muted-foreground">
                            {INVITATION_DELIVERY_STATE_LABELS.expired}
                        </p>
                        <p
                            className={`mt-0.5 font-display text-lg font-bold tabular-nums ${
                                invitationPipeline.expiredCount > 0
                                    ? "text-amber-600 dark:text-amber-400"
                                    : "text-foreground"
                            }`}
                        >
                            {invitationPipeline.expiredCount}
                        </p>
                    </div>
                    <div
                        data-testid="pipeline-count-accepted"
                        className="rounded-lg border border-border/50 bg-card/60 p-2.5"
                    >
                        <p className="text-[11px] font-medium text-muted-foreground">
                            {INVITATION_DELIVERY_STATE_LABELS.accepted}
                        </p>
                        <p className="mt-0.5 font-display text-lg font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                            {invitationPipeline.acceptedCount}
                        </p>
                    </div>
                </div>

                {/* Lista priorizada de convites com ação de recuperação preservando escopo */}
                {invitationPipeline.items.length > 0 && (
                    <div className="mt-3.5 space-y-2" data-testid="invitation-pipeline-items">
                        {invitationPipeline.items.slice(0, 8).map((item) => (
                            <div
                                key={item.invitation_id}
                                data-testid={`pipeline-item-${item.invitation_id}`}
                                className="flex flex-col gap-2 rounded-lg border border-border/50 bg-card/50 px-3 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="min-w-0 space-y-0.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="truncate font-semibold text-foreground">
                                            {item.invited_email}
                                        </span>
                                        <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                                            {ROLE_LABELS_PT[item.role] ?? item.role}
                                        </span>
                                        {(item.school_name || item.class_name) && (
                                            <span className="text-[11px] text-muted-foreground">
                                                {[item.school_name, item.class_name]
                                                    .filter(Boolean)
                                                    .join(" · ")}
                                            </span>
                                        )}
                                    </div>
                                    {item.delivery_error && (
                                        <p className="text-[11px] text-destructive">
                                            Detalhe: {item.delivery_error}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <span
                                        data-testid={`pipeline-item-state-${item.invitation_id}`}
                                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                                            DELIVERY_STATE_BADGE[item.delivery_state]
                                        }`}
                                    >
                                        {INVITATION_DELIVERY_STATE_LABELS[item.delivery_state]}
                                    </span>

                                    {canManage && item.can_recover && onRecoverSingleInvite && (
                                        <button
                                            type="button"
                                            onClick={() => void onRecoverSingleInvite(item)}
                                            disabled={Boolean(busyAction)}
                                            data-testid={`pipeline-recover-${item.invitation_id}`}
                                            className="inline-flex min-h-8 items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-[11px] font-bold text-primary hover:bg-muted disabled:opacity-50"
                                        >
                                            <RefreshCw className="h-3 w-3" aria-hidden="true" />
                                            {item.delivery_state === "failed_recoverable"
                                                ? "Recuperar envio"
                                                : "Reemitir convite"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
