// ONDA 2 — Seção completa do ciclo pedagógico para Educador e Direção Escolar.
//
// Cobre:
//   • 6.1 Preparação do encontro pelo educador (seleção de turma, prática curricular,
//     objetivo, duração, materiais, atividade dos estudantes e regra de privacidade).
//   • 6.2 Modo Condução mobile-first em 5 etapas (sem dependência de IA).
//   • 6.4 Acompanhamento pelo educador e pela direção (estado do encontro,
//     participação agregada sob limiar k-anon N >= 5 e próximo passo contextual).

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    BookOpen,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Clock,
    Compass,
    ExternalLink,
    Lock,
    PlayCircle,
    ShieldCheck,
    Sparkles,
    StopCircle,
    Users,
    XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardEmptyState from "@/components/dashboard/DashboardEmptyState";
import DashboardErrorState from "@/components/dashboard/DashboardErrorState";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";
import SuppressedValue from "@/components/dashboard/SuppressedValue";
import { isSuppressed } from "@/lib/metric-privacy";
import {
    ENCOUNTER_STATUS_DESCRIPTION,
    ENCOUNTER_STATUS_LABEL,
    PEDAGOGICAL_PRACTICES,
    canManagePedagogicalEncounters,
    canTransitionEncounterStatus,
    getPedagogicalPracticeByKey,
    resolvePedagogicalNextStep,
    type ClassEncounterStatus,
    type PedagogicalClassItem,
    type PedagogicalPracticeKey,
    type SchoolPedagogicalOverview,
} from "@/lib/pedagogical-cycle";
import type { DashboardRole } from "@/lib/role-home";

export interface PedagogicalCycleSectionProps {
    role: DashboardRole;
    overview: SchoolPedagogicalOverview | null;
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
    onRetry: () => void;
    onPrepareEncounter: (input: {
        classId: string;
        practiceKey: PedagogicalPracticeKey;
        title?: string;
        objective?: string;
        durationMinutes?: number;
    }) => Promise<void>;
    onTransitionStatus: (input: {
        encounterId: string;
        nextStatus: Exclude<ClassEncounterStatus, "draft">;
    }) => Promise<void>;
    isMutating?: boolean;
    mutationError?: Error | null;
}

function renderMetricSummary(
    group: SchoolPedagogicalOverview["summary"]["eligible_students"],
    _minimumGroupSize: number,
    unitSingular: string,
    unitPlural: string,
) {
    if (isSuppressed(group)) {
        return <SuppressedValue group={group} />;
    }
    const val = group.value;
    return (
        <span className="font-mono text-xl font-bold tabular-nums text-foreground">
            {val.toLocaleString("pt-BR")}{" "}
            <span className="font-sans text-xs font-normal text-muted-foreground">
                {val === 1 ? unitSingular : unitPlural}
            </span>
        </span>
    );
}

export default function PedagogicalCycleSection({
    role,
    overview,
    isLoading,
    isError,
    error,
    onRetry,
    onPrepareEncounter,
    onTransitionStatus,
    isMutating = false,
    mutationError = null,
}: PedagogicalCycleSectionProps) {
    const [selectedClassId, setSelectedClassId] = useState<string>("");
    const [selectedPracticeKey, setSelectedPracticeKey] = useState<PedagogicalPracticeKey>(
        "gratitude_3_good_things",
    );
    const [activeConductionStep, setActiveConductionStep] = useState<number>(0);
    const [actionFeedback, setActionFeedback] = useState<string | null>(null);

    const classes = useMemo(() => overview?.classes ?? [], [overview?.classes]);

    useEffect(() => {
        if (!classes.length) {
            setSelectedClassId("");
            return;
        }
        if (!selectedClassId || !classes.some((item) => item.class_id === selectedClassId)) {
            setSelectedClassId(classes[0].class_id);
        }
    }, [classes, selectedClassId]);

    const selectedClass: PedagogicalClassItem | null = useMemo(
        () => classes.find((item) => item.class_id === selectedClassId) ?? classes[0] ?? null,
        [classes, selectedClassId],
    );

    useEffect(() => {
        if (selectedClass?.latest_encounter?.practice_key) {
            setSelectedPracticeKey(selectedClass.latest_encounter.practice_key);
        }
    }, [selectedClass?.class_id, selectedClass?.latest_encounter?.practice_key]);

    const selectedPractice = useMemo(
        () => getPedagogicalPracticeByKey(selectedPracticeKey),
        [selectedPracticeKey],
    );

    if (isLoading) {
        return (
            <section
                aria-label="Carregando jornada pedagógica das turmas"
                className="mb-6 rounded-2xl border border-border bg-card p-4 sm:p-5"
            >
                <DashboardSkeleton
                    variant="metrics"
                    label="Carregando encontros pedagógicos e participação agregada"
                />
            </section>
        );
    }

    if (isError) {
        return (
            <section
                aria-label="Erro na jornada pedagógica"
                className="mb-6 rounded-2xl border border-border bg-card p-4 sm:p-5"
            >
                <DashboardErrorState
                    title="Não conseguimos carregar o ciclo pedagógico das turmas"
                    description="A leitura dos encontros falhou. Nenhuma preparação ou participação foi alterada."
                    detail={error?.message ?? null}
                    onRetry={onRetry}
                />
            </section>
        );
    }

    if (!overview) {
        return null;
    }

    const minimumGroupSize = overview.minimum_group_size;
    const nextStep = resolvePedagogicalNextStep(
        overview.summary.next_step_code,
        role,
        minimumGroupSize,
    );
    const canManage = canManagePedagogicalEncounters(role);
    const currentEncounter = selectedClass?.latest_encounter ?? null;
    const conductionStep =
        selectedPractice.conductionSteps[activeConductionStep] ??
        selectedPractice.conductionSteps[0];

    const handlePrepare = async () => {
        if (!selectedClass) return;
        setActionFeedback(null);
        await onPrepareEncounter({
            classId: selectedClass.class_id,
            practiceKey: selectedPractice.key,
            title: selectedPractice.title,
            objective: selectedPractice.objective,
            durationMinutes: selectedPractice.defaultDurationMinutes,
        });
        setActionFeedback(
            `Encontro preparado para a turma ${selectedClass.class_name} (${selectedPractice.title}).`,
        );
    };

    const handleTransition = async (nextStatus: Exclude<ClassEncounterStatus, "draft">) => {
        if (!currentEncounter) return;
        setActionFeedback(null);
        await onTransitionStatus({
            encounterId: currentEncounter.encounter_id,
            nextStatus,
        });
        if (nextStatus === "open") {
            setActionFeedback(
                "Prática disponibilizada! Os estudantes da turma já podem realizá-la em /alunos.",
            );
        } else if (nextStatus === "closed") {
            setActionFeedback("Encontro encerrado com sucesso. Participação agregada consolidada.");
        } else {
            setActionFeedback("Encontro cancelado.");
        }
    };

    return (
        <section
            aria-labelledby="pedagogical-cycle-heading"
            data-testid="pedagogical-cycle-section"
            className="mb-6 space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6"
        >
            {/* Cabeçalho + Próximo Passo Institucional */}
            <div className="flex flex-col gap-3 border-b border-border pb-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ciclo Pedagógico Institucional · Onda 2</span>
                    </div>
                    <h2
                        id="pedagogical-cycle-heading"
                        className="mt-1 font-display text-lg font-bold tracking-tight sm:text-xl"
                    >
                        Jornada do Educador, da Turma e da Direção
                    </h2>
                    <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                        Prepare o encontro com conteúdo curricular aprovado, conduza em 5 etapas no
                        celular e acompanhe a adesão agregada com proteção de privacidade (N mínimo ={" "}
                        <span className="font-mono tabular-nums">{minimumGroupSize}</span>).
                    </p>
                </div>

                {/* Card de Próximo Passo Contextual (Educador vs. Direção) */}
                <div
                    data-testid="pedagogical-next-step-card"
                    className="w-full rounded-xl border border-primary/25 bg-primary/5 p-3.5 lg:max-w-md"
                >
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                            Próximo passo · {nextStep.badgeLabel}
                        </span>
                        <Compass className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="mt-1 font-display text-sm font-bold text-foreground">
                        {nextStep.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {nextStep.description}
                    </p>
                    <p className="mt-2 border-t border-primary/15 pt-2 text-xs font-medium text-foreground">
                        <strong>Orientação para seu perfil:</strong> {nextStep.roleActionHint}
                    </p>
                </div>
            </div>

            {/* Resumo Agregado da Escola / Escopo */}
            <div
                aria-label="Resumo pedagógico agregado"
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
                <div className="rounded-xl border border-border bg-background/60 p-3.5">
                    <div className="text-xs font-medium text-muted-foreground">Turmas no escopo</div>
                    <div className="mt-1 font-mono text-xl font-bold tabular-nums">
                        {overview.summary.total_classes}{" "}
                        <span className="font-sans text-xs font-normal text-muted-foreground">
                            {overview.summary.total_classes === 1 ? "turma ativa" : "turmas ativas"}
                        </span>
                    </div>
                </div>

                <div className="rounded-xl border border-border bg-background/60 p-3.5">
                    <div className="text-xs font-medium text-muted-foreground">
                        Encontros por estado
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-foreground">
                        {overview.summary.open_encounters_count} abertos ·{" "}
                        {overview.summary.draft_encounters_count} preparados ·{" "}
                        {overview.summary.closed_encounters_count} encerrados
                    </div>
                </div>

                <div
                    className="rounded-xl border border-border bg-background/60 p-3.5"
                    data-testid="pedagogical-summary-eligible"
                >
                    <div className="text-xs font-medium text-muted-foreground">
                        Estudantes elegíveis nas turmas
                    </div>
                    <div className="mt-1">
                        {renderMetricSummary(
                            overview.summary.eligible_students,
                            minimumGroupSize,
                            "estudante",
                            "estudantes",
                        )}
                    </div>
                </div>

                <div
                    className="rounded-xl border border-border bg-background/60 p-3.5"
                    data-testid="pedagogical-summary-completed"
                >
                    <div className="text-xs font-medium text-muted-foreground">
                        Concluintes nos encontros atuais
                    </div>
                    <div className="mt-1">
                        {renderMetricSummary(
                            overview.summary.completed_students,
                            minimumGroupSize,
                            "concluinte",
                            "concluintes",
                        )}
                    </div>
                </div>
            </div>

            {classes.length === 0 ? (
                <DashboardEmptyState
                    variant="empty"
                    title="Nenhuma turma ativa vinculada ao seu escopo"
                    description="Assim que a gestão da rede ou direção escolar vincular turmas ativas ao seu perfil, você poderá preparar encontros e acompanhar a participação agregada aqui."
                    icon={Users}
                />
            ) : (
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* Coluna 1 (5 cols): Seleção de Turma + Estado Atual e Participação Agregada */}
                    <div className="space-y-4 lg:col-span-5">
                        <div>
                            <label
                                htmlFor="pedagogical-class-select"
                                className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
                            >
                                1. Turma selecionada
                            </label>
                            <select
                                id="pedagogical-class-select"
                                data-testid="pedagogical-class-select"
                                value={selectedClass?.class_id ?? ""}
                                onChange={(e) => setSelectedClassId(e.target.value)}
                                className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                {classes.map((cls) => (
                                    <option key={cls.class_id} value={cls.class_id}>
                                        {cls.class_name} — {cls.school_name} ({cls.year}
                                        {cls.semester ? `/${cls.semester}º sem` : ""})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Cartão de Status do Encontro da Turma Selecionada */}
                        {selectedClass && (
                            <div
                                data-testid="selected-class-encounter-card"
                                className="space-y-3 rounded-xl border border-border bg-background/80 p-4"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                        <span className="text-xs text-muted-foreground">
                                            {selectedClass.school_name}
                                        </span>
                                        <h3 className="font-display text-base font-bold">
                                            {selectedClass.class_name}
                                        </h3>
                                    </div>
                                    <span
                                        data-testid="selected-class-encounter-status"
                                        className="rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-semibold text-foreground"
                                    >
                                        {currentEncounter
                                            ? ENCOUNTER_STATUS_LABEL[currentEncounter.status]
                                            : "Sem encontro"}
                                    </span>
                                </div>

                                <p className="text-xs text-muted-foreground">
                                    {currentEncounter
                                        ? ENCOUNTER_STATUS_DESCRIPTION[currentEncounter.status]
                                        : "Nenhum encontro preparado ainda para esta turma. Selecione uma prática ao lado para preparar."}
                                </p>

                                {/* Métricas da turma com supressão k-anon */}
                                <div className="grid grid-cols-1 gap-2.5 border-t border-border pt-3 sm:grid-cols-2">
                                    <div data-testid="class-eligible-metric">
                                        <div className="text-[11px] text-muted-foreground">
                                            Estudantes ativos na turma
                                        </div>
                                        <div className="mt-0.5">
                                            {renderMetricSummary(
                                                selectedClass.eligible_students,
                                                selectedClass.minimum_group_size,
                                                "estudante",
                                                "estudantes",
                                            )}
                                        </div>
                                    </div>

                                    <div data-testid="class-completed-metric">
                                        <div className="text-[11px] text-muted-foreground">
                                            Participação na prática atual
                                        </div>
                                        <div className="mt-0.5">
                                            {currentEncounter ? (
                                                renderMetricSummary(
                                                    currentEncounter.completed_students,
                                                    selectedClass.minimum_group_size,
                                                    "concluiu",
                                                    "concluíram",
                                                )
                                            ) : (
                                                <span className="text-xs text-muted-foreground">
                                                    Aguardando abertura de prática
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Controles de Transição de Estado do Encontro */}
                                {canManage && currentEncounter && (
                                    <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                                        {canTransitionEncounterStatus(
                                            currentEncounter.status,
                                            "open",
                                        ) &&
                                            currentEncounter.status !== "open" && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    disabled={isMutating}
                                                    data-testid="btn-open-encounter"
                                                    onClick={() => void handleTransition("open")}
                                                    className="min-h-10 gap-1.5"
                                                >
                                                    <PlayCircle
                                                        className="h-4 w-4"
                                                        aria-hidden="true"
                                                    />
                                                    Disponibilizar prática para a turma
                                                </Button>
                                            )}

                                        {canTransitionEncounterStatus(
                                            currentEncounter.status,
                                            "closed",
                                        ) &&
                                            currentEncounter.status === "open" && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="secondary"
                                                    disabled={isMutating}
                                                    data-testid="btn-close-encounter"
                                                    onClick={() => void handleTransition("closed")}
                                                    className="min-h-10 gap-1.5"
                                                >
                                                    <StopCircle
                                                        className="h-4 w-4"
                                                        aria-hidden="true"
                                                    />
                                                    Encerrar encontro
                                                </Button>
                                            )}

                                        {canTransitionEncounterStatus(
                                            currentEncounter.status,
                                            "canceled",
                                        ) &&
                                            (currentEncounter.status === "draft" ||
                                                currentEncounter.status === "open") && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    disabled={isMutating}
                                                    data-testid="btn-cancel-encounter"
                                                    onClick={() =>
                                                        void handleTransition("canceled")
                                                    }
                                                    className="min-h-10 gap-1.5"
                                                >
                                                    <XCircle
                                                        className="h-4 w-4"
                                                        aria-hidden="true"
                                                    />
                                                    Cancelar
                                                </Button>
                                            )}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Visão rápida de todas as turmas para Direção/Coordenação */}
                        {classes.length > 1 && (
                            <div className="rounded-xl border border-border bg-background/50 p-3.5">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                    Todas as turmas no escopo ({classes.length})
                                </h4>
                                <ul className="mt-2 divide-y divide-border text-xs">
                                    {classes.map((cls) => {
                                        const enc = cls.latest_encounter;
                                        return (
                                            <li
                                                key={cls.class_id}
                                                className="flex items-center justify-between gap-2 py-2"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedClassId(cls.class_id)}
                                                    className="text-left font-medium text-foreground hover:underline"
                                                >
                                                    {cls.class_name}
                                                </button>
                                                <span className="font-mono text-[11px] text-muted-foreground">
                                                    {enc
                                                        ? ENCOUNTER_STATUS_LABEL[enc.status]
                                                        : "Sem encontro"}
                                                </span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Coluna 2 (7 cols): Preparação da Prática + Modo Condução em 5 Etapas */}
                    <div className="space-y-4 lg:col-span-7">
                        {/* Seletor de Prática Curricular Existente */}
                        <div className="rounded-xl border border-border bg-background/80 p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <label
                                    htmlFor="pedagogical-practice-select"
                                    className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
                                >
                                    2. Prática curricular do encontro
                                </label>
                                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                    Duração sugerida:{" "}
                                    <strong className="font-mono tabular-nums text-foreground">
                                        {selectedPractice.defaultDurationMinutes} min
                                    </strong>
                                </span>
                            </div>

                            <select
                                id="pedagogical-practice-select"
                                data-testid="pedagogical-practice-select"
                                value={selectedPractice.key}
                                onChange={(e) => {
                                    setSelectedPracticeKey(
                                        e.target.value as PedagogicalPracticeKey,
                                    );
                                    setActiveConductionStep(0);
                                }}
                                className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                {PEDAGOGICAL_PRACTICES.map((practice) => (
                                    <option key={practice.key} value={practice.key}>
                                        {practice.title} ({practice.defaultDurationMinutes} min ·{" "}
                                        {practice.moduleLabel})
                                    </option>
                                ))}
                            </select>

                            {/* Ficha Pedagógica da Prática (6.1) */}
                            <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                                <div className="rounded-lg border border-border/70 bg-card p-3">
                                    <div className="font-semibold text-foreground">
                                        Objetivo educacional ({selectedPractice.ageRangeLabel})
                                    </div>
                                    <p className="mt-0.5 text-muted-foreground">
                                        {selectedPractice.objective}
                                    </p>
                                    <p className="mt-1 text-[11px] text-muted-foreground/90">
                                        Base: {selectedPractice.scientificBasis}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                    <div className="rounded-lg border border-border/70 bg-card p-3">
                                        <div className="font-semibold text-foreground">
                                            Preparação e materiais
                                        </div>
                                        <ul className="mt-1 list-disc space-y-1 pl-4 text-muted-foreground">
                                            {selectedPractice.materialsAndPrep.map((item) => (
                                                <li key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="rounded-lg border border-border/70 bg-card p-3">
                                        <div className="font-semibold text-foreground">
                                            Atividade que os estudantes farão
                                        </div>
                                        <p className="mt-1 text-muted-foreground">
                                            {selectedPractice.studentActivitySummary}
                                        </p>
                                        <Link
                                            to={selectedPractice.practicePath}
                                            className="mt-2 inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                                        >
                                            <span>Visualizar tela da prática</span>
                                            <ExternalLink
                                                className="h-3 w-3"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2 rounded-lg border border-border/70 bg-muted/40 p-3 text-muted-foreground">
                                    <Lock
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                                        aria-hidden="true"
                                    />
                                    <span>
                                        <strong className="text-foreground">
                                            Como a participação é acompanhada:
                                        </strong>{" "}
                                        {selectedPractice.participationTrackingNote}
                                    </span>
                                </div>
                            </div>

                            {canManage && selectedClass && (
                                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                                    <Button
                                        type="button"
                                        disabled={isMutating}
                                        data-testid="btn-prepare-encounter"
                                        onClick={() => void handlePrepare()}
                                        className="min-h-10 gap-1.5"
                                    >
                                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                                        {currentEncounter?.status === "draft"
                                            ? "Atualizar preparação do encontro"
                                            : "Preparar encontro para a turma"}
                                    </Button>

                                    {actionFeedback && (
                                        <span
                                            role="status"
                                            data-testid="pedagogical-action-feedback"
                                            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400"
                                        >
                                            <CheckCircle2
                                                className="h-4 w-4 shrink-0"
                                                aria-hidden="true"
                                            />
                                            {actionFeedback}
                                        </span>
                                    )}
                                </div>
                            )}

                            {mutationError && (
                                <p
                                    role="alert"
                                    className="mt-2 text-xs font-medium text-destructive"
                                >
                                    Não foi possível salvar a operação: {mutationError.message}
                                </p>
                            )}
                        </div>

                        {/* 6.2 Modo Condução Mobile-First em 5 Etapas (funciona sem IA) */}
                        <div
                            data-testid="conduction-mode-card"
                            className="rounded-xl border border-border bg-background/80 p-4"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                                        3. Modo Condução em Sala (5 etapas · Mobile-First)
                                    </span>
                                    <h3 className="font-display text-sm font-bold sm:text-base">
                                        Roteiro rápido para conduzir sem depender de IA
                                    </h3>
                                </div>
                                <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
                                    Etapa {conductionStep.order} de 5 · {conductionStep.durationHint}
                                </span>
                            </div>

                            {/* Seletor de etapas responsivo para 360px e acessível por teclado */}
                            <div
                                role="tablist"
                                aria-label="Etapas de condução do encontro"
                                className="mt-3 grid grid-cols-5 gap-1.5"
                            >
                                {selectedPractice.conductionSteps.map((step, index) => {
                                    const active = index === activeConductionStep;
                                    const totalSteps = selectedPractice.conductionSteps.length;
                                    return (
                                        <button
                                            key={step.key}
                                            id={`conduction-step-tab-${step.order}`}
                                            type="button"
                                            role="tab"
                                            aria-selected={active}
                                            aria-controls="conduction-step-panel"
                                            tabIndex={active ? 0 : -1}
                                            data-testid={`conduction-step-tab-${step.order}`}
                                            onClick={() => setActiveConductionStep(index)}
                                            onKeyDown={(e) => {
                                                if (e.key === "ArrowRight") {
                                                    e.preventDefault();
                                                    setActiveConductionStep(
                                                        (index + 1) % totalSteps,
                                                    );
                                                } else if (e.key === "ArrowLeft") {
                                                    e.preventDefault();
                                                    setActiveConductionStep(
                                                        (index - 1 + totalSteps) % totalSteps,
                                                    );
                                                } else if (e.key === "Home") {
                                                    e.preventDefault();
                                                    setActiveConductionStep(0);
                                                } else if (e.key === "End") {
                                                    e.preventDefault();
                                                    setActiveConductionStep(totalSteps - 1);
                                                }
                                            }}
                                            className={`min-h-10 rounded-lg border px-2 py-1.5 text-center text-xs font-semibold transition-colors ${
                                                active
                                                    ? "border-primary bg-primary text-primary-foreground"
                                                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                                            }`}
                                        >
                                            <span className="block font-mono">{step.order}</span>
                                            <span className="hidden truncate sm:block">
                                                {step.title}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Conteúdo da etapa ativa */}
                            <div
                                id="conduction-step-panel"
                                role="tabpanel"
                                aria-labelledby={`conduction-step-tab-${conductionStep.order}`}
                                data-testid="conduction-step-panel"
                                className="mt-3 rounded-xl border border-border bg-card p-3.5"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <h4 className="font-display text-sm font-bold text-foreground">
                                        {conductionStep.order}. {conductionStep.title}
                                    </h4>
                                    <span className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                                        {conductionStep.durationHint}
                                    </span>
                                </div>

                                <div className="mt-2 space-y-2 text-xs leading-relaxed">
                                    <p className="text-foreground">
                                        <strong>Fala/ação do educador:</strong>{" "}
                                        {conductionStep.educatorPrompt}
                                    </p>
                                    <p className="text-muted-foreground">
                                        <strong>O que a turma faz:</strong>{" "}
                                        {conductionStep.studentAction}
                                    </p>
                                </div>

                                <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        disabled={activeConductionStep === 0}
                                        onClick={() =>
                                            setActiveConductionStep((prev) => Math.max(0, prev - 1))
                                        }
                                        className="min-h-9 gap-1 text-xs"
                                    >
                                        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                                        Etapa anterior
                                    </Button>

                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        disabled={
                                            activeConductionStep ===
                                            selectedPractice.conductionSteps.length - 1
                                        }
                                        onClick={() =>
                                            setActiveConductionStep((prev) =>
                                                Math.min(
                                                    selectedPractice.conductionSteps.length - 1,
                                                    prev + 1,
                                                ),
                                            )
                                        }
                                        className="min-h-9 gap-1 text-xs"
                                    >
                                        Próxima etapa
                                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Rodapé de Governança e Privacidade */}
            <div className="flex items-start gap-2.5 rounded-xl border border-border/80 bg-muted/30 p-3 text-xs text-muted-foreground">
                <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                />
                <div>
                    <strong className="text-foreground">
                        Fronteira de privacidade pedagógica:
                    </strong>{" "}
                    Educadores e direção visualizam apenas o estado do encontro e a contagem
                    agregada de concluintes quando a turma possui ao menos {minimumGroupSize}{" "}
                    participantes. Relatos de diário, humor e interações com IA permanecem
                    exclusivamente no espaço privado do estudante.
                </div>
            </div>
        </section>
    );
}
