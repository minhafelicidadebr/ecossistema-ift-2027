// ONDA 2 — Testes de componente e integração da Jornada Pedagógica (Educador, Turma, Direção e Estudante).
//
// Cobre:
//   • Cenário A e L: Educador seleciona turma, prepara encontro com prática existente, disponibiliza prática e navega os 5 passos do modo de condução móvel.
//   • Cenário D, F, G, H: Estudante vê encontro aberto no banner com aviso explícito de privacidade e status de conclusão.
//   • Cenário I: Turma com < 5 alunos elegíveis exibe métrica suprimida (SuppressedValue) e nunca mostra 0 concluíram.
//   • Cenário J e K: Turma com >= 5 alunos elegíveis exibe agregados permitidos e próximo passo recomendado para a direção escolar.

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import PedagogicalCycleSection from "./PedagogicalCycleSection";
import StudentClassEncounterBanner from "./StudentClassEncounterBanner";
import type {
    SchoolPedagogicalOverview,
    StudentActiveClassEncounter,
} from "@/lib/pedagogical-cycle";

const SUPPRESSED_OVERVIEW: SchoolPedagogicalOverview = {
    organization_id: "11111111-1111-4111-8111-111111111111",
    school_id: "22222222-2222-4222-8222-222222222222",
    school_name: "Colégio Aurora",
    minimum_group_size: 5,
    generated_at: "2026-11-10T10:00:00Z",
    summary: {
        total_classes: 1,
        open_encounters_count: 1,
        draft_encounters_count: 0,
        closed_encounters_count: 0,
        eligible_students: {
            suppressed: true,
            reason: "below_threshold",
            minimumGroupSize: 5,
        },
        completed_students: {
            suppressed: true,
            reason: "below_threshold",
            minimumGroupSize: 5,
        },
        next_step_code: "expand_participation_to_threshold",
    },
    classes: [
        {
            class_id: "33333333-3333-4333-8333-333333333333",
            class_name: "9º Ano A",
            year: 2026,
            semester: 1,
            school_id: "22222222-2222-4222-8222-222222222222",
            school_name: "Colégio Aurora",
            organization_id: "11111111-1111-4111-8111-111111111111",
            minimum_group_size: 5,
            eligible_students: {
                suppressed: true,
                reason: "below_threshold",
                minimumGroupSize: 5,
            },
            latest_encounter: {
                encounter_id: "44444444-4444-4444-8444-444444444444",
                practice_key: "gratitude_3_good_things",
                module_id: "rewirements",
                activity_type: "gratitude",
                title: "Diário de Gratidão: 3 Coisas Boas",
                objective: "Reconhecer acontecimentos cotidianos positivos",
                duration_minutes: 15,
                status: "open",
                opened_at: "2026-11-10T10:00:00Z",
                closed_at: null,
                canceled_at: null,
                updated_at: "2026-11-10T10:00:00Z",
                completed_students: {
                    suppressed: true,
                    reason: "below_threshold",
                    minimumGroupSize: 5,
                },
            },
        },
    ],
};

const ACTIVE_SCHOOL_OVERVIEW: SchoolPedagogicalOverview = {
    organization_id: "11111111-1111-4111-8111-111111111111",
    school_id: "22222222-2222-4222-8222-222222222222",
    school_name: "Colégio Aurora",
    minimum_group_size: 5,
    generated_at: "2026-11-10T10:00:00Z",
    summary: {
        total_classes: 2,
        open_encounters_count: 0,
        draft_encounters_count: 1,
        closed_encounters_count: 0,
        eligible_students: {
            suppressed: false,
            value: 14,
            count: 14,
            isEmpty: false,
        },
        completed_students: {
            suppressed: false,
            value: 5,
            count: 14,
            isEmpty: false,
        },
        next_step_code: "open_prepared_encounter",
    },
    classes: [
        {
            class_id: "33333333-3333-4333-8333-333333333333",
            class_name: "9º Ano A",
            year: 2026,
            semester: 1,
            school_id: "22222222-2222-4222-8222-222222222222",
            school_name: "Colégio Aurora",
            organization_id: "11111111-1111-4111-8111-111111111111",
            minimum_group_size: 5,
            eligible_students: {
                suppressed: false,
                value: 8,
                count: 8,
                isEmpty: false,
            },
            latest_encounter: {
                encounter_id: "44444444-4444-4444-8444-444444444444",
                practice_key: "gratitude_3_good_things",
                module_id: "rewirements",
                activity_type: "gratitude",
                title: "Diário de Gratidão: 3 Coisas Boas",
                objective: "Reconhecer acontecimentos cotidianos positivos",
                duration_minutes: 15,
                status: "draft",
                opened_at: null,
                closed_at: null,
                canceled_at: null,
                updated_at: "2026-11-10T10:00:00Z",
                completed_students: {
                    suppressed: false,
                    value: 5,
                    count: 8,
                    isEmpty: false,
                },
            },
        },
        {
            class_id: "55555555-5555-4555-8555-555555555555",
            class_name: "9º Ano B",
            year: 2026,
            semester: 1,
            school_id: "22222222-2222-4222-8222-222222222222",
            school_name: "Colégio Aurora",
            organization_id: "11111111-1111-4111-8111-111111111111",
            minimum_group_size: 5,
            eligible_students: {
                suppressed: false,
                value: 6,
                count: 6,
                isEmpty: false,
            },
            latest_encounter: null,
        },
    ],
};

describe("ONDA 2 — PedagogicalCycleSection (Educador e Direção Escolar)", () => {
    const onPrepare = vi.fn().mockResolvedValue(undefined);
    const onTransition = vi.fn().mockResolvedValue(undefined);
    const onRetry = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("Cenário I: exibe aviso de privacidade k-anonimato quando a turma tem menos de 5 alunos elegíveis e nunca converte null em 0", () => {
        render(
            <MemoryRouter>
                <PedagogicalCycleSection
                    role="educator"
                    overview={SUPPRESSED_OVERVIEW}
                    isLoading={false}
                    isError={false}
                    error={null}
                    onRetry={onRetry}
                    onPrepareEncounter={onPrepare}
                    onTransitionStatus={onTransition}
                    isMutating={false}
                    mutationError={null}
                />
            </MemoryRouter>,
        );

        const suppressedValues = screen.getAllByTestId("suppressed-value");
        expect(suppressedValues.length).toBeGreaterThanOrEqual(2);
        expect(suppressedValues[0]).toHaveTextContent(/Amostra insuficiente para exibição segura/i);
        expect(screen.queryByText(/0 concluíram/i)).not.toBeInTheDocument();
    });

    it("Cenários A, J, K e L: permite preparar encontro, abrir para a turma, navegar os 5 passos do roteiro móvel e ver agregados + próximo passo da escola", async () => {
        render(
            <MemoryRouter>
                <PedagogicalCycleSection
                    role="school_admin"
                    overview={ACTIVE_SCHOOL_OVERVIEW}
                    isLoading={false}
                    isError={false}
                    error={null}
                    onRetry={onRetry}
                    onPrepareEncounter={onPrepare}
                    onTransitionStatus={onTransition}
                    isMutating={false}
                    mutationError={null}
                />
            </MemoryRouter>,
        );

        // Cenário J: turma com 8 alunos elegíveis mostra agregados reais (5 concluíram)
        expect(screen.getByTestId("class-completed-metric")).toHaveTextContent("5 concluíram");

        // Cenário K: direção escolar vê próximo passo recomendado da escola
        expect(screen.getByTestId("pedagogical-next-step-card")).toHaveTextContent(
            /Disponibilizar o encontro preparado para os estudantes/i,
        );

        // Cenário A: disponibilizar encontro em rascunho para a turma (draft -> open)
        fireEvent.click(screen.getByTestId("btn-open-encounter"));
        await waitFor(() => {
            expect(onTransition).toHaveBeenCalledWith({
                encounterId: "44444444-4444-4444-8444-444444444444",
                nextStatus: "open",
            });
        });

        // Cenário L: roteiro móvel de condução em 5 passos funciona por clique e por teclado (ArrowRight, ArrowLeft, End, Home)
        const steps = screen.getAllByTestId(/^conduction-step-tab-\d+$/);
        expect(steps).toHaveLength(5);
        fireEvent.keyDown(screen.getByTestId("conduction-step-tab-1"), { key: "ArrowRight" });
        expect(screen.getByTestId("conduction-step-panel")).toHaveTextContent(/2\. Orientação da prática/i);
        fireEvent.keyDown(screen.getByTestId("conduction-step-tab-2"), { key: "End" });
        expect(screen.getByTestId("conduction-step-panel")).toHaveTextContent(/5\. Próximo passo/i);
        fireEvent.keyDown(screen.getByTestId("conduction-step-tab-5"), { key: "Home" });
        expect(screen.getByTestId("conduction-step-panel")).toHaveTextContent(/1\. Abertura/i);
        fireEvent.click(screen.getByTestId("conduction-step-tab-5"));
        expect(screen.getByTestId("conduction-step-panel")).toHaveTextContent(/5\. Próximo passo/i);

        // Selecionar a segunda turma (9º Ano B) e preparar encontro
        fireEvent.change(screen.getByTestId("pedagogical-class-select"), {
            target: { value: "55555555-5555-4555-8555-555555555555" },
        });
        fireEvent.click(screen.getByTestId("btn-prepare-encounter"));
        await waitFor(() => {
            expect(onPrepare).toHaveBeenCalledWith(
                expect.objectContaining({
                    classId: "55555555-5555-4555-8555-555555555555",
                    practiceKey: "gratitude_3_good_things",
                }),
            );
        });
    });

    it("exibe estado de erro explícito com botão de repetição (onRetry) quando a leitura falha e nunca fabrica métricas zeradas", () => {
        render(
            <MemoryRouter>
                <PedagogicalCycleSection
                    role="educator"
                    overview={null}
                    isLoading={false}
                    isError={true}
                    error={new Error("Falha temporária de conexão")}
                    onRetry={onRetry}
                    onPrepareEncounter={onPrepare}
                    onTransitionStatus={onTransition}
                    isMutating={false}
                    mutationError={null}
                />
            </MemoryRouter>,
        );

        expect(screen.getByTestId("dashboard-error")).toHaveTextContent(
            /Falha temporária de conexão/i,
        );
        expect(screen.queryByText(/0 concluíram/i)).not.toBeInTheDocument();
        fireEvent.click(screen.getByRole("button", { name: /Tentar novamente/i }));
        expect(onRetry).toHaveBeenCalledTimes(1);
    });
});

describe("ONDA 2 — StudentClassEncounterBanner (Visão do Estudante e Garantia de Privacidade)", () => {
    const OPEN_ENCOUNTER: StudentActiveClassEncounter = {
        encounter_id: "44444444-4444-4444-8444-444444444444",
        organization_id: "11111111-1111-4111-8111-111111111111",
        organization_name: "Rede Aurora",
        school_id: "22222222-2222-4222-8222-222222222222",
        school_name: "Colégio Aurora",
        class_id: "33333333-3333-4333-8333-333333333333",
        class_name: "9º Ano A",
        practice_key: "gratitude_3_good_things",
        module_id: "rewirements",
        activity_type: "gratitude",
        practice_path: "/gratitude",
        title: "Diário de Gratidão: Três Coisas Boas",
        objective: "Reconhecer acontecimentos positivos do cotidiano",
        duration_minutes: 15,
        status: "open",
        opened_at: "2026-11-10T10:00:00Z",
        completed_by_me: false,
        completed_at: null,
    };

    it("Cenário D e H: exibe o encontro aberto na jornada do aluno com link direto para a prática real e aviso explícito de privacidade", () => {
        render(
            <MemoryRouter initialEntries={["/alunos"]}>
                <Routes>
                    <Route
                        path="/alunos"
                        element={
                            <StudentClassEncounterBanner
                                encounters={[OPEN_ENCOUNTER]}
                                variant="dashboard"
                            />
                        }
                    />
                </Routes>
            </MemoryRouter>,
        );

        expect(screen.getByTestId("student-dashboard-encounters")).toBeInTheDocument();
        expect(
            screen.getByText(/Diário de Gratidão: Três Coisas Boas/i),
        ).toBeInTheDocument();
        expect(
            screen.getByText(/Suas respostas pessoais são privadas/i),
        ).toBeInTheDocument();
        const cta = screen.getByTestId(
            "student-encounter-cta-44444444-4444-4444-8444-444444444444",
        );
        expect(cta).toHaveAttribute(
            "href",
            "/gratitude?encounter=44444444-4444-4444-8444-444444444444",
        );
    });

    it("Cenário F: exibe selo de participação registrada quando concluído pelo estudante", () => {
        render(
            <MemoryRouter>
                <StudentClassEncounterBanner
                    encounters={[OPEN_ENCOUNTER]}
                    variant="practice"
                    justCompletedEncounterId="44444444-4444-4444-8444-444444444444"
                />
            </MemoryRouter>,
        );

        expect(screen.getByTestId("student-encounter-completed-badge")).toHaveTextContent(
            /Participação registrada na turma/i,
        );
    });
});
