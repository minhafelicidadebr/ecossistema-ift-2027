// ONDA 2 — Testes unitários e de contrato estático da Jornada Pedagógica Institucional.
//
// Cobre:
//   • Catálogo de práticas reais do currículo e roteiro móvel de 5 passos (6.1, 6.2)
//   • Máquina de estados dos encontros da turma (7.2)
//   • Matriz de permissões por perfil institucional (7.1)
//   • Preservação de supressão (minimum_group_size = 5): grupo suprimido nunca expõe value/count nem vira 0 (Cenário I)
//   • Recomendação determinística de próximo passo para educador e direção (6.4, Cenário K)
//   • Invariantes estáticos da migration #53, types.ts e runbook

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isSuppressed } from "./metric-privacy";
import {
    PEDAGOGICAL_PERMISSION_MATRIX,
    PEDAGOGICAL_PRACTICES,
    canTransitionEncounterStatus,
    getPedagogicalPracticeByKey,
    parseSchoolPedagogicalOverview,
    parseStudentActiveEncounters,
    resolvePedagogicalNextStep,
} from "./pedagogical-cycle";

const read = (path: string) => readFileSync(path, "utf8");

describe("ONDA 2 — Catálogo de Práticas, Roteiro de Condução e Máquina de Estados", () => {
    it("define práticas reais conectadas a rotas e módulos existentes com roteiro móvel de 5 passos", () => {
        expect(PEDAGOGICAL_PRACTICES.length).toBeGreaterThanOrEqual(3);
        const gratitude = getPedagogicalPracticeByKey("gratitude_3_good_things");
        expect(gratitude.practicePath).toBe("/gratitude");
        expect(gratitude.moduleId).toBe("rewirements");
        expect(gratitude.activityType).toBe("gratitude");
        expect(gratitude.conductionSteps).toHaveLength(5);
        expect(gratitude.conductionSteps.map((s) => s.title)).toEqual([
            "Abertura",
            "Orientação da prática",
            "Realização",
            "Reflexão opcional",
            "Próximo passo",
        ]);
    });

    it("valida a máquina de estados dos encontros (draft -> open | canceled, open -> closed | canceled, terminais bloqueados)", () => {
        expect(canTransitionEncounterStatus("draft", "open")).toBe(true);
        expect(canTransitionEncounterStatus("draft", "canceled")).toBe(true);
        expect(canTransitionEncounterStatus("draft", "closed")).toBe(false);

        expect(canTransitionEncounterStatus("open", "closed")).toBe(true);
        expect(canTransitionEncounterStatus("open", "canceled")).toBe(true);
        expect(canTransitionEncounterStatus("open", "draft")).toBe(false);

        // Estados terminais só aceitam auto-transição idempotente
        expect(canTransitionEncounterStatus("closed", "closed")).toBe(true);
        expect(canTransitionEncounterStatus("closed", "open")).toBe(false);
        expect(canTransitionEncounterStatus("closed", "canceled")).toBe(false);

        expect(canTransitionEncounterStatus("canceled", "canceled")).toBe(true);
        expect(canTransitionEncounterStatus("canceled", "open")).toBe(false);
    });

    it("documenta a matriz de permissões explícita para educator, school_admin, org_admin, student e platform_admin", () => {
        const roles = PEDAGOGICAL_PERMISSION_MATRIX.map((r) => r.role);
        expect(roles).toEqual([
            "educator",
            "school_admin",
            "org_admin",
            "student",
            "platform_admin",
        ]);
        for (const entry of PEDAGOGICAL_PERMISSION_MATRIX) {
            expect(entry.forbiddenData.length).toBeGreaterThan(10);
        }
    });
});

describe("ONDA 2 — Privacidade, Supressão k-Anonimato (Cenário I & J) e Próximo Passo (Cenário K)", () => {
    it("Cenário I: parseSchoolPedagogicalOverview preserva MetricGroup suprimido (< 5 alunos) e nunca fabrica value = 0", () => {
        const parsed = parseSchoolPedagogicalOverview({
            organization_id: "11111111-1111-4111-8111-111111111111",
            school_id: "22222222-2222-4222-8222-222222222222",
            school_name: "Escola Piloto",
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
                    school_name: "Escola Piloto",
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
                        title: "Diário de Gratidão",
                        objective: "Objetivo claro",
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
        });

        expect(isSuppressed(parsed.classes[0].eligible_students)).toBe(true);
        expect(isSuppressed(parsed.classes[0].latest_encounter!.completed_students)).toBe(true);
        expect(isSuppressed(parsed.summary.completed_students)).toBe(true);
        expect("value" in parsed.classes[0].latest_encounter!.completed_students).toBe(false);

        const nextStep = resolvePedagogicalNextStep(
            parsed.summary.next_step_code,
            "educator",
            parsed.minimum_group_size,
        );
        expect(nextStep.code).toBe("expand_participation_to_threshold");
        expect(nextStep.title).toContain("5 estudantes");
    });

    it("Cenário J & K: turma com >= 5 alunos elegíveis retorna agregados e recomenda próximo passo contextual para direção e educador", () => {
        const parsed = parseSchoolPedagogicalOverview({
            organization_id: "11111111-1111-4111-8111-111111111111",
            school_id: "22222222-2222-4222-8222-222222222222",
            school_name: "Escola Horizonte",
            minimum_group_size: 5,
            generated_at: "2026-11-10T10:20:00Z",
            summary: {
                total_classes: 2,
                open_encounters_count: 1,
                draft_encounters_count: 0,
                closed_encounters_count: 0,
                eligible_students: {
                    suppressed: false,
                    value: 15,
                    count: 15,
                    isEmpty: false,
                },
                completed_students: {
                    suppressed: false,
                    value: 6,
                    count: 15,
                    isEmpty: false,
                },
                next_step_code: "consolidate_and_close_encounter",
            },
            classes: [
                {
                    class_id: "33333333-3333-4333-8333-333333333333",
                    class_name: "1º EM A",
                    year: 2026,
                    semester: 1,
                    school_id: "22222222-2222-4222-8222-222222222222",
                    school_name: "Escola Horizonte",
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
                        title: "Diário de Gratidão",
                        objective: "Objetivo claro",
                        duration_minutes: 15,
                        status: "open",
                        opened_at: "2026-11-10T10:00:00Z",
                        closed_at: null,
                        canceled_at: null,
                        updated_at: "2026-11-10T10:20:00Z",
                        completed_students: {
                            suppressed: false,
                            value: 6,
                            count: 8,
                            isEmpty: false,
                        },
                    },
                },
            ],
        });

        expect(isSuppressed(parsed.classes[0].eligible_students)).toBe(false);
        if (!isSuppressed(parsed.classes[0].latest_encounter!.completed_students)) {
            expect(parsed.classes[0].latest_encounter!.completed_students.value).toBe(6);
        }

        const directionStep = resolvePedagogicalNextStep(
            parsed.summary.next_step_code,
            "school_admin",
            parsed.minimum_group_size,
        );
        expect(directionStep.code).toBe("consolidate_and_close_encounter");
        expect(directionStep.roleActionHint).toContain("educador");

        const educatorStep = resolvePedagogicalNextStep(
            parsed.summary.next_step_code,
            "educator",
            parsed.minimum_group_size,
        );
        expect(educatorStep.code).toBe("consolidate_and_close_encounter");
        expect(educatorStep.roleActionHint).toContain("Encerrar encontro");
    });

    it("parseStudentActiveEncounters valida lista de encontros abertos para o estudante", () => {
        const list = parseStudentActiveEncounters({
            encounters: [
                {
                    encounter_id: "44444444-4444-4444-8444-444444444444",
                    organization_id: "11111111-1111-4111-8111-111111111111",
                    organization_name: "Rede Horizonte",
                    school_id: "22222222-2222-4222-8222-222222222222",
                    school_name: "Escola Horizonte",
                    class_id: "33333333-3333-4333-8333-333333333333",
                    class_name: "1º EM A",
                    practice_key: "gratitude_3_good_things",
                    module_id: "rewirements",
                    activity_type: "gratitude",
                    practice_path: "/gratitude",
                    title: "Diário de Gratidão",
                    objective: "Registrar acontecimentos positivos",
                    duration_minutes: 15,
                    status: "open",
                    opened_at: "2026-11-10T10:00:00Z",
                    completed_by_me: true,
                    completed_at: "2026-11-10T10:05:00Z",
                },
            ],
        });
        expect(list).toHaveLength(1);
        expect(list[0].practice_path).toBe("/gratitude");
        expect(list[0].completed_by_me).toBe(true);
    });
});

describe("ONDA 2 — Invariantes Estáticos da Migration #53, Types e Segurança", () => {
    const migration = read(
        "supabase/migrations/20261110120000_onda2_pedagogical_encounters_and_class_journey.sql",
    );
    const types = read("src/integrations/supabase/types.ts");
    const runbook = read("docs/security-invariants-runbook.md");

    it("registra a migration #53 no runbook e mantém SECURITY DEFINER com SET search_path = public e REVOKE EXECUTE de PUBLIC/anon", () => {
        expect(runbook).toContain(
            "53. `supabase/migrations/20261110120000_onda2_pedagogical_encounters_and_class_journey.sql`",
        );
        expect(migration).toContain("CREATE TABLE IF NOT EXISTS public.class_encounters");
        expect(migration).toContain(
            "CREATE TABLE IF NOT EXISTS public.class_encounter_participations",
        );
        expect(migration).toContain(
            "REVOKE ALL ON TABLE public.class_encounters FROM PUBLIC, anon, authenticated;",
        );
        expect(migration).toContain(
            "REVOKE ALL ON TABLE public.class_encounter_participations FROM PUBLIC, anon, authenticated;",
        );

        for (const fn of [
            "public.can_access_pedagogical_class(uuid)",
            "public.prepare_class_encounter(uuid, text, text, text, integer)",
            "public.transition_class_encounter_status(uuid, text)",
            "public.get_my_active_class_encounters()",
            "public.complete_class_encounter_practice(uuid, text, text)",
            "public.get_school_pedagogical_overview(uuid)",
        ]) {
            expect(migration).toContain(
                `REVOKE EXECUTE ON FUNCTION ${fn} FROM PUBLIC, anon, authenticated;`,
            );
            expect(migration).toContain(`GRANT EXECUTE ON FUNCTION ${fn} TO authenticated`);
        }
    });

    it("sincroniza class_encounters, class_encounter_participations e as 6 RPCs da Onda 2 em src/integrations/supabase/types.ts", () => {
        expect(types).toContain("class_encounter_participations: {");
        expect(types).toContain("class_encounters: {");
        expect(types).toContain("can_access_pedagogical_class: {");
        expect(types).toContain("complete_class_encounter_practice: {");
        expect(types).toContain("get_my_active_class_encounters: {");
        expect(types).toContain("get_school_pedagogical_overview: {");
        expect(types).toContain("prepare_class_encounter: {");
        expect(types).toContain("transition_class_encounter_status: {");
    });

    it("Cenários G e H: páginas de prática (/gratitude, /breathing, /strengths) só registram conclusão após submissão/ciclo real e nunca enviam texto pessoal ou humor para a RPC institucional", () => {
        const gratitudePage = read("src/pages/GratitudePage.tsx");
        const breathingPage = read("src/pages/BreathingPage.tsx");
        const strengthsPage = read("src/pages/SignatureStrengthsPage.tsx");

        expect(gratitudePage).toContain("if (!text.trim()) return;");
        expect(gratitudePage).toContain("completeEncounterPractice({");
        expect(breathingPage).toContain("if (cycles > 0) {");
        expect(breathingPage).toContain("completeEncounterPractice({");
        expect(strengthsPage).toContain("handleCompleteWithoutAi");

        expect(migration).not.toMatch(/ADD COLUMN.*(?:journal|diary|diary_text|mood|text_content|free_text)/i);
        expect(gratitudePage).not.toMatch(
            /completeEncounterPractice\(\{[^}]*(?:text|mood|prompt)/,
        );
    });

    it("Fechamento Técnico Onda 2: aplica gate canônico has_valid_guardian_consent (< 18 anos) nas RPCs de leitura e conclusão do estudante, sem chaves inexistentes", () => {
        expect(migration).toContain("OR to_regprocedure('public.has_valid_guardian_consent(uuid)') IS NULL");
        const matches = migration.match(/public\.has_valid_guardian_consent\(_uid\)/g) ?? [];
        expect(matches.length).toBeGreaterThanOrEqual(2);
        expect(migration).not.toContain("needs_birth_date");
        expect(migration).not.toContain("needs_consent");
    });

    it("Fechamento Técnico Onda 2: get_my_profile() mapeia apenas educator -> teacher e student -> student, bloqueia auto-atribuição de platform_admin e mantém platform_admin somente leitura nos encontros", async () => {
        const { canManagePedagogicalEncounters } = await import("./pedagogical-cycle");
        expect(canManagePedagogicalEncounters("educator")).toBe(true);
        expect(canManagePedagogicalEncounters("school_admin")).toBe(true);
        expect(canManagePedagogicalEncounters("org_admin")).toBe(true);
        expect(canManagePedagogicalEncounters("platform_admin")).toBe(false);
        expect(canManagePedagogicalEncounters("student")).toBe(false);

        expect(migration).not.toMatch(/WHEN\s+'school_admin'[\s\S]{0,80}THEN\s+'manager'/i);
        expect(migration).not.toMatch(/IN\s*\([^)]*'school_admin'[^)]*\)\s*THEN\s*'manager'/i);
        expect(migration).toContain("CREATE TRIGGER trg_prevent_client_platform_admin_escalation");
        expect(migration).toContain("AND role <> 'platform_admin'");
    });

    it("Consolidação Onda 2.1: migration #54 converge upgrade incremental e clean install com identidade de serviço confiável, supressão complementar em completed_students e guarda contra respostas fora de ordem", () => {
        const migration54 = read(
            "supabase/migrations/20261110150000_onda2_1_security_and_consent_convergence.sql",
        );
        const hookSource = read("src/hooks/usePedagogicalCycle.ts");

        expect(runbook).toContain(
            "54. `supabase/migrations/20261110150000_onda2_1_security_and_consent_convergence.sql`",
        );

        for (const sqlDoc of [migration, migration54]) {
            expect(sqlDoc).toContain(
                "current_user IN ('postgres', 'supabase_admin', 'service_role')",
            );
            expect(sqlDoc).toContain(
                "session_user IN ('postgres', 'supabase_admin', 'service_role')",
            );
            expect(sqlDoc).toContain("_classes_with_suppressed_completed");
            expect(sqlDoc).toContain("ELSIF _classes_with_suppressed_completed = 1 AND _total_classes >= 2 THEN");
            expect(sqlDoc).toContain("'count', _total_completed_latest");
        }

        expect(hookSource).toContain("const requestIdRef = useRef(0);");
        expect(hookSource).toContain("if (!mountedRef.current || reqId !== requestIdRef.current) return;");
    });

    it("Homologação Onda 3: restringe allowedHosts no Vite, define enforce_no_client_platform_admin_mutation como SECURITY INVOKER (#53/#54/#55) e entrega pipeline de convites sem expor token", () => {
        const viteConfig = read("vite.config.ts");
        const migration54 = read(
            "supabase/migrations/20261110150000_onda2_1_security_and_consent_convergence.sql",
        );
        const migration55 = read(
            "supabase/migrations/20261110180000_onda3_pilot_homologation_and_invite_pipeline.sql",
        );

        expect(viteConfig).not.toContain("allowedHosts: true");
        expect(viteConfig).toContain('const ALLOWED_HOSTS = ["localhost", "127.0.0.1"];');

        expect(runbook).toContain(
            "55. `supabase/migrations/20261110180000_onda3_pilot_homologation_and_invite_pipeline.sql`",
        );

        for (const sqlDoc of [migration, migration54, migration55]) {
            expect(sqlDoc).toMatch(
                /FUNCTION public\.enforce_no_client_platform_admin_mutation\(\)[\s\S]{0,120}SECURITY INVOKER/,
            );
            expect(sqlDoc).not.toMatch(
                /FUNCTION public\.enforce_no_client_platform_admin_mutation\(\)[\s\S]{0,120}SECURITY DEFINER/,
            );
            expect(sqlDoc).toContain("_has_jwt_context");
            expect(sqlDoc).toContain("AND _jwt_role = 'service_role'");
        }

        expect(migration55).toContain("'invitation_pipeline', _invitation_pipeline");
        expect(migration55).toContain("'provider_accepted_count'");
        expect(migration55).toContain("'delivered_count'");
        expect(migration55).toContain("'failed_recoverable_count'");
        expect(migration55).toContain("recover_failed_invite_delivery");
        expect(migration55).not.toContain("ws.token");
    });
});


