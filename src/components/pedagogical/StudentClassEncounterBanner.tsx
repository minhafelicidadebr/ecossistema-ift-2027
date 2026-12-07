// ONDA 2 — Card e banner da prática institucional da turma para o estudante (6.3).
//
// Exibido em:
//   • /alunos (DashboardPage): mostra os encontros abertos ('open') da turma do
//     estudante com link direto para a prática real (/gratitude, /breathing ou /strengths).
//   • Páginas de prática (/gratitude, /breathing, /strengths): informa que a
//     conclusão da atividade real registra a participação agregada no encontro da
//     turma sem compartilhar o conteúdo pessoal escrito.

import { Link } from "react-router-dom";
import { BookOpen, CheckCircle2, Clock, Lock, ArrowRight } from "lucide-react";
import type { StudentActiveClassEncounter } from "@/lib/pedagogical-cycle";

interface StudentClassEncounterBannerProps {
    encounters: StudentActiveClassEncounter[];
    variant?: "dashboard" | "practice";
    justCompletedEncounterId?: string | null;
}

export default function StudentClassEncounterBanner({
    encounters,
    variant = "dashboard",
    justCompletedEncounterId = null,
}: StudentClassEncounterBannerProps) {
    if (!encounters.length) {
        return null;
    }

    if (variant === "practice") {
        const active = encounters[0];
        const isDone = active.completed_by_me || justCompletedEncounterId === active.encounter_id;

        return (
            <div
                data-testid="student-practice-encounter-banner"
                className="mb-6 rounded-2xl border border-primary/30 bg-primary/5 p-4 sm:p-5"
            >
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        <span>
                            Encontro da sua turma · {active.class_name} ({active.school_name})
                        </span>
                    </div>
                    {isDone ? (
                        <span
                            data-testid="student-encounter-completed-badge"
                            className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                        >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Participação registrada na turma
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {active.duration_minutes} min
                        </span>
                    )}
                </div>

                <h2 className="mt-1.5 font-display text-base font-bold text-foreground">
                    {active.title}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">{active.objective}</p>

                <div className="mt-3 flex items-start gap-2 rounded-xl border border-border/70 bg-background/80 p-3 text-xs text-muted-foreground">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                        <strong className="text-foreground">Privacidade garantida:</strong> O que
                        você escrever ou sentir aqui é privado e só você vê. Quando concluir a
                        prática real abaixo, sua escola recebe apenas a confirmação agregada de
                        participação da turma.
                    </span>
                </div>
            </div>
        );
    }

    return (
        <section
            aria-labelledby="student-class-encounters-heading"
            data-testid="student-dashboard-encounters"
            className="mb-6 rounded-2xl border border-primary/30 bg-card p-4 sm:p-5"
        >
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Prática disponibilizada pelo seu educador</span>
                </div>
                <span className="text-xs text-muted-foreground">
                    {encounters.length === 1
                        ? "1 encontro aberto na sua turma"
                        : `${encounters.length} encontros abertos`}
                </span>
            </div>

            <h2
                id="student-class-encounters-heading"
                className="mt-1 font-display text-lg font-bold text-foreground"
            >
                Encontro Pedagógico da Sua Turma
            </h2>

            <div className="mt-3 space-y-3">
                {encounters.map((enc) => {
                    const href = `${enc.practice_path}?encounter=${encodeURIComponent(enc.encounter_id)}`;
                    return (
                        <div
                            key={enc.encounter_id}
                            data-testid={`student-encounter-card-${enc.encounter_id}`}
                            className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background/80 p-4 sm:flex-row sm:items-center"
                        >
                            <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs font-semibold text-primary">
                                        {enc.class_name} · {enc.school_name}
                                    </span>
                                    <span className="font-mono text-xs text-muted-foreground">
                                        · {enc.duration_minutes} min
                                    </span>
                                    {enc.completed_by_me && (
                                        <span
                                            data-testid="student-encounter-completed-badge"
                                            className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
                                        >
                                            <CheckCircle2
                                                className="h-3 w-3"
                                                aria-hidden="true"
                                            />
                                            Concluída por você
                                        </span>
                                    )}
                                </div>
                                <h3 className="font-display text-base font-bold text-foreground">
                                    {enc.title}
                                </h3>
                                <p className="text-xs leading-relaxed text-muted-foreground">
                                    {enc.objective}
                                </p>
                                <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                                    <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                                    Suas respostas pessoais são privadas; apenas a conclusão da
                                    atividade é registrada na turma.
                                </p>
                            </div>

                            <Link
                                to={href}
                                data-testid={`student-encounter-cta-${enc.encounter_id}`}
                                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
                            >
                                <span>
                                    {enc.completed_by_me
                                        ? "Reabrir prática"
                                        : "Realizar prática da turma"}
                                </span>
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
