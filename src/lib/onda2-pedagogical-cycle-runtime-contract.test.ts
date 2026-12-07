// ONDA 2 — Contratos de runtime contra PostgreSQL real para a Jornada Pedagógica Institucional:
// Cenários A a K da especificação + Fechamento Técnico Pré-Homologação (Consentimento < 18 e Matriz RBAC):
//   1. Cenários A, B, C e K: permissões por turma/escola/tenant, máquina de estados do encontro e ponte de menor privilégio em get_my_profile().
//   2. Cenários D, E, F, H, I, J e K: realização pelo aluno menor com consentimento válido, bloqueio entre turmas/consentimento ausente, idempotência e supressão k-anonimato (< 5 vs >= 5).
//   3. Regra real de consentimento (< 18 anos, TRUST-1.6): fronteira exata 18 vs 17 anos, birth_date NULL, consentimento ausente/pendente/recusado/revogado/política antiga e tentativa direta via RPC (leitura e escrita).
//   4. Matriz de autorização multi-tenant (2 redes × 2 escolas × 2 turmas): separação estrita de leitura vs escrita para educator, school_admin, org_admin, platform_admin e student, isolamento das funções administrativas globais e bloqueio de auto-escalonamento para platform_admin.

import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { beforeAll, describe, expect, it } from "vitest";

const CONTAINER = "supabase_db_ctjwyybmlwhynherikqy";
const DB_TIMEOUT = 120_000;

function sql(statement: string): string {
    return execFileSync(
        "docker",
        [
            "exec",
            "-i",
            CONTAINER,
            "psql",
            "-U",
            "postgres",
            "-d",
            "postgres",
            "-q",
            "-t",
            "-A",
            "-v",
            "ON_ERROR_STOP=1",
            "-c",
            statement,
        ],
        { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
    ).trim();
}

function localDbAvailable(): boolean {
    try {
        return Number(sql("SELECT count(*) FROM supabase_migrations.schema_migrations;")) > 0;
    } catch {
        return false;
    }
}

function asAuthenticatedCommit(uid: string, statement: string): string {
    return sql(`BEGIN;
    SET LOCAL ROLE authenticated;
    SET LOCAL request.jwt.claims = '{"sub":"${uid}","role":"authenticated"}';
    ${statement};
    COMMIT;`);
}

function asAnonCommit(statement: string): string {
    return sql(`BEGIN;
    SET LOCAL ROLE anon;
    ${statement};
    COMMIT;`);
}

function expectAuthenticatedFailure(
    uid: string,
    statement: string,
    expectedMessage: RegExp,
): void {
    let failed = false;
    try {
        asAuthenticatedCommit(uid, statement);
    } catch (err) {
        failed = true;
        const msg =
            err instanceof Error
                ? `${err.message}\n${(err as { stderr?: string }).stderr ?? ""}`
                : String(err);
        expect(msg).toMatch(expectedMessage);
    }
    expect(failed).toBe(true);
}

const available = localDbAvailable();
const rawSuite = available ? describe : describe.skip;
const suite = (name: string, fn: () => void) => rawSuite(name, { timeout: DB_TIMEOUT }, fn);
if (!available) {
    console.warn(
        "[ONDA2_PEDAGOGICAL_CYCLE_RUNTIME_CONTRACT] PULADO: Postgres local indisponível.",
    );
}

function createAuthUser(
    uid: string,
    email: string,
    birthDate: string | null = "1990-05-10",
): void {
    sql(`
    INSERT INTO auth.users (
      id, instance_id, aud, role, email, email_confirmed_at, created_at, updated_at
    )
    VALUES (
      '${uid}',
      '00000000-0000-0000-0000-000000000000',
      'authenticated',
      'authenticated',
      '${email}',
      now(),
      now(),
      now()
    );
    UPDATE public.profiles
    SET full_name = 'Pessoa Onda2',
        birth_date = ${birthDate === null ? "NULL" : `'${birthDate}'`}
    WHERE user_id = '${uid}';
  `);
}

function createAuthUserWithSqlBirthDate(
    uid: string,
    email: string,
    birthDateSqlExpr: string,
): void {
    sql(`
    INSERT INTO auth.users (
      id, instance_id, aud, role, email, email_confirmed_at, created_at, updated_at
    )
    VALUES (
      '${uid}',
      '00000000-0000-0000-0000-000000000000',
      'authenticated',
      'authenticated',
      '${email}',
      now(),
      now(),
      now()
    );
    UPDATE public.profiles
    SET full_name = 'Estudante Fronteira Etaria',
        birth_date = (${birthDateSqlExpr})
    WHERE user_id = '${uid}';
  `);
}

function grantVerifiableGuardianConsent(studentUid: string, guardianEmail: string): string {
    const req = JSON.parse(
        asAuthenticatedCommit(
            studentUid,
            `SELECT public.create_guardian_consent_request('Responsável Verificado', '${guardianEmail}')::text`,
        ),
    ) as { request_id: string; policy_version: string };
    expect(req.policy_version).toBe("2026.2");

    const token = sql(
        `SELECT payload->>'token' FROM public.notification_outbox WHERE dedupe_key = 'guardian_consent:${req.request_id}';`,
    );
    expect(token).toMatch(/^[0-9a-f]{64}$/);

    asAnonCommit(`SELECT public.decide_guardian_consent('${token}', 'granted')::text`);
    expect(sql(`SELECT public.has_valid_guardian_consent('${studentUid}');`)).toBe("t");
    return req.request_id;
}

let advancedPlanId = "";

beforeAll(() => {
    if (!available) return;
    advancedPlanId = sql(
        "SELECT id::text FROM public.subscription_plans WHERE slug = 'advanced' AND is_active = true LIMIT 1;",
    );
    expect(advancedPlanId).toMatch(/^[0-9a-f-]{36}$/i);
});

suite("ONDA 2 — Jornada Pedagógica do Educador, da Turma e da Direção (PostgreSQL Runtime)", () => {
    it("1. Cenários A, B, C e K: permissões por turma/escola/tenant, máquina de estados do encontro e ponte de menor privilégio em get_my_profile()", () => {
        const orgAdminA = randomUUID();
        const schoolAdminA = randomUUID();
        const educatorClass1 = randomUUID();
        const educatorClass2 = randomUUID();
        const outsiderOrgB = randomUUID();

        createAuthUser(orgAdminA, `o2-org-a-${orgAdminA}@example.invalid`, "1985-01-10");
        createAuthUser(schoolAdminA, `o2-sch-a-${schoolAdminA}@example.invalid`, "1986-02-10");
        createAuthUser(educatorClass1, `o2-edu-c1-${educatorClass1}@example.invalid`, "1990-03-10");
        createAuthUser(educatorClass2, `o2-edu-c2-${educatorClass2}@example.invalid`, "1991-04-10");
        createAuthUser(outsiderOrgB, `o2-org-b-${outsiderOrgB}@example.invalid`, "1984-05-10");

        const orgA = JSON.parse(
            asAuthenticatedCommit(
                orgAdminA,
                `SELECT public.create_organization('Rede Onda 2 A', 'rede-onda2-a-${orgAdminA}')::text`,
            ),
        ) as { organization_id: string };

        asAuthenticatedCommit(
            outsiderOrgB,
            `SELECT public.create_organization('Rede Onda 2 B', 'rede-onda2-b-${outsiderOrgB}')::text`,
        );

        const school1Id = randomUUID();
        const school2Id = randomUUID();
        const class1Id = randomUUID();
        const class2Id = randomUUID();
        const classOtherSchoolId = randomUUID();

        sql(`
      INSERT INTO public.schools (id, organization_id, name, slug, status)
      VALUES
        ('${school1Id}', '${orgA.organization_id}', 'Escola Aurora Onda 2', 'escola-aurora-${school1Id}', 'active'),
        ('${school2Id}', '${orgA.organization_id}', 'Escola Horizonte Onda 2', 'escola-horizonte-${school2Id}', 'active');

      INSERT INTO public.classes (id, school_id, name, year, semester, status)
      VALUES
        ('${class1Id}', '${school1Id}', '9º Ano A', 2026, 1, 'active'),
        ('${class2Id}', '${school1Id}', '9º Ano B', 2026, 1, 'active'),
        ('${classOtherSchoolId}', '${school2Id}', '1º EM A', 2026, 1, 'active');

      INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
      VALUES
        ('${orgA.organization_id}', '${school1Id}', NULL, '${schoolAdminA}', 'school_admin', 'active'),
        ('${orgA.organization_id}', '${school1Id}', '${class1Id}', '${educatorClass1}', 'educator', 'active'),
        ('${orgA.organization_id}', '${school1Id}', '${class2Id}', '${educatorClass2}', 'educator', 'active');
    `);

        // Ponte de menor privilégio em get_my_profile():
        // • educador institucional ativo recebe apenas 'teacher' (nunca 'manager');
        // • school_admin institucional NÃO recebe 'manager' (evita promoção indevida para org_admin em /org).
        const eduProfile = JSON.parse(
            asAuthenticatedCommit(educatorClass1, "SELECT public.get_my_profile()::text"),
        ) as { roles: string[] };
        expect(eduProfile.roles).toContain("teacher");
        expect(eduProfile.roles).not.toContain("manager");

        const dirProfile = JSON.parse(
            asAuthenticatedCommit(schoolAdminA, "SELECT public.get_my_profile()::text"),
        ) as { roles: string[] };
        expect(dirProfile.roles).not.toContain("manager");
        expect(dirProfile.roles).not.toContain("teacher");

        // Se a turma vinculada do educador for arquivada, get_my_profile() deixa de conceder 'teacher'
        sql(`UPDATE public.classes SET status = 'archived' WHERE id = '${class2Id}';`);
        const archivedClassEduProfile = JSON.parse(
            asAuthenticatedCommit(educatorClass2, "SELECT public.get_my_profile()::text"),
        ) as { roles: string[] };
        expect(archivedClassEduProfile.roles).not.toContain("teacher");
        sql(`UPDATE public.classes SET status = 'active' WHERE id = '${class2Id}';`);

        // Cenário B: educador da Turma 1 NÃO pode preparar encontro para a Turma 2 nem para outra escola
        expectAuthenticatedFailure(
            educatorClass1,
            `SELECT public.prepare_class_encounter('${class2Id}', 'gratitude_3_good_things')::text`,
            /Class not available for this account/i,
        );
        expectAuthenticatedFailure(
            educatorClass1,
            `SELECT public.prepare_class_encounter('${classOtherSchoolId}', 'gratitude_3_good_things')::text`,
            /Class not available for this account/i,
        );

        // Cenário C: gestor de outra organização (orgB) NÃO pode preparar encontro nem ler visão pedagógica da Escola 1
        expectAuthenticatedFailure(
            outsiderOrgB,
            `SELECT public.prepare_class_encounter('${class1Id}', 'gratitude_3_good_things')::text`,
            /Class not available for this account/i,
        );
        expectAuthenticatedFailure(
            outsiderOrgB,
            `SELECT public.get_school_pedagogical_overview('${school1Id}')::text`,
            /School not available for this account/i,
        );

        // Cenário A: educador autorizado da Turma 1 prepara encontro em draft e abre para a turma
        const prepared = JSON.parse(
            asAuthenticatedCommit(
                educatorClass1,
                `SELECT public.prepare_class_encounter('${class1Id}', 'gratitude_3_good_things', 'Encontro 9ºA: Três Coisas Boas', 'Reconhecer acontecimentos cotidianos positivos', 15)::text`,
            ),
        ) as {
            encounter_id: string;
            status: string;
            practice_key: string;
            activity_type: string;
            module_id: string;
        };
        expect(prepared.status).toBe("draft");
        expect(prepared.practice_key).toBe("gratitude_3_good_things");
        expect(prepared.activity_type).toBe("gratitude");
        expect(prepared.module_id).toBe("rewirements");

        // Transição inválida: draft -> closed direto é bloqueada
        expectAuthenticatedFailure(
            educatorClass1,
            `SELECT public.transition_class_encounter_status('${prepared.encounter_id}', 'closed')::text`,
            /Invalid state transition from draft to closed/i,
        );

        // Transição válida: draft -> open
        const opened = JSON.parse(
            asAuthenticatedCommit(
                educatorClass1,
                `SELECT public.transition_class_encounter_status('${prepared.encounter_id}', 'open')::text`,
            ),
        ) as { status: string; previous_status: string; idempotent: boolean };
        expect(opened.previous_status).toBe("draft");
        expect(opened.status).toBe("open");
        expect(opened.idempotent).toBe(false);

        // Transição idempotente: open -> open
        const openedAgain = JSON.parse(
            asAuthenticatedCommit(
                educatorClass1,
                `SELECT public.transition_class_encounter_status('${prepared.encounter_id}', 'open')::text`,
            ),
        ) as { status: string; idempotent: boolean };
        expect(openedAgain.status).toBe("open");
        expect(openedAgain.idempotent).toBe(true);
    });

    it("2. Cenários D, E, F, H, I, J e K: realização pelo estudante menor com consentimento válido, bloqueio entre turmas/consentimento ausente, idempotência e supressão k-anonimato (< 5 vs >= 5)", () => {
        const orgAdmin = randomUUID();
        const schoolAdmin = randomUUID();
        const educator = randomUUID();
        const studentOtherClass = randomUUID();
        const studentRevoked = randomUUID();
        const studentMinorNoConsent = randomUUID();
        const studentsClass1 = Array.from({ length: 5 }, () => randomUUID());

        createAuthUser(orgAdmin, `o2-adm-${orgAdmin}@example.invalid`, "1980-01-01");
        createAuthUser(schoolAdmin, `o2-dir-${schoolAdmin}@example.invalid`, "1982-02-02");
        createAuthUser(educator, `o2-edu-${educator}@example.invalid`, "1988-03-03");
        createAuthUser(studentOtherClass, `o2-stu-other-${studentOtherClass}@example.invalid`, "2011-04-04");
        createAuthUser(studentRevoked, `o2-stu-rev-${studentRevoked}@example.invalid`, "2011-05-05");
        // Estudante menor (< 18 anos: adolescente de 15 anos) SEM consentimento parental verificado
        createAuthUser(studentMinorNoConsent, `o2-stu-noconsent-${studentMinorNoConsent}@example.invalid`, "2011-06-06");
        for (const sid of studentsClass1) {
            createAuthUser(sid, `o2-stu-${sid}@example.invalid`, "2011-07-07");
        }

        // Concede consentimento parental verificável (policy 2026.2) aos estudantes elegíveis, exceto studentMinorNoConsent
        grantVerifiableGuardianConsent(studentOtherClass, `resp-other-${studentOtherClass}@example.invalid`);
        grantVerifiableGuardianConsent(studentRevoked, `resp-rev-${studentRevoked}@example.invalid`);
        for (const sid of studentsClass1) {
            grantVerifiableGuardianConsent(sid, `resp-${sid}@example.invalid`);
        }

        const org = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.create_organization('Rede Ciclo Completo Onda 2', 'rede-ciclo-${orgAdmin}')::text`,
            ),
        ) as { organization_id: string };

        const subId = randomUUID();
        const schoolId = randomUUID();
        const class1Id = randomUUID();
        const class2Id = randomUUID();

        sql(`
      INSERT INTO public.organization_subscriptions (
        id, organization_name, organization_id, plan_id, owner_id, status, billing_interval, max_seats, current_period_end
      )
      VALUES (
        '${subId}', 'Rede Ciclo Completo Onda 2', '${org.organization_id}', '${advancedPlanId}', '${orgAdmin}', 'active', 'yearly', 50, now() + interval '180 days'
      );

      INSERT INTO public.schools (id, organization_id, name, slug, status)
      VALUES ('${schoolId}', '${org.organization_id}', 'Colégio Bem-Estar', 'colegio-bem-estar-${schoolId}', 'active');

      INSERT INTO public.classes (id, school_id, name, year, semester, status)
      VALUES
        ('${class1Id}', '${schoolId}', '1º Ano EM A', 2026, 1, 'active'),
        ('${class2Id}', '${schoolId}', '1º Ano EM B', 2026, 1, 'active');

      INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
      VALUES
        ('${org.organization_id}', '${schoolId}', NULL, '${schoolAdmin}', 'school_admin', 'active'),
        ('${org.organization_id}', '${schoolId}', '${class1Id}', '${educator}', 'educator', 'active'),
        ('${org.organization_id}', '${schoolId}', '${class2Id}', '${studentOtherClass}', 'student', 'active'),
        ('${org.organization_id}', '${schoolId}', '${class1Id}', '${studentRevoked}', 'student', 'revoked'),
        ('${org.organization_id}', '${schoolId}', '${class1Id}', '${studentMinorNoConsent}', 'student', 'active');
    `);

        // Inicialmente colocamos apenas 3 alunos adicionais (total 4 com studentMinorNoConsent) na Turma 1 para testar Cenário I (< 5)
        for (const sid of studentsClass1.slice(0, 3)) {
            sql(`
        INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
        VALUES ('${org.organization_id}', '${schoolId}', '${class1Id}', '${sid}', 'student', 'active');
      `);
        }

        // Educador prepara e abre o encontro na Turma 1
        const prep = JSON.parse(
            asAuthenticatedCommit(
                educator,
                `SELECT public.prepare_class_encounter('${class1Id}', 'gratitude_3_good_things', 'Encontro Gratidão 1º EM A', 'Registrar três acontecimentos positivos', 15)::text`,
            ),
        ) as { encounter_id: string };

        asAuthenticatedCommit(
            educator,
            `SELECT public.transition_class_encounter_status('${prep.encounter_id}', 'open')::text`,
        );

        // Cenário E: aluno de outra turma, aluno revogado e adolescente menor (< 18) sem consentimento parental NÃO veem nem concluem o encontro
        const otherClassEncounters = JSON.parse(
            asAuthenticatedCommit(studentOtherClass, "SELECT public.get_my_active_class_encounters()::text"),
        ) as { encounters: unknown[] };
        expect(otherClassEncounters.encounters).toHaveLength(0);

        expectAuthenticatedFailure(
            studentOtherClass,
            `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'gratitude', 'rewirements')::text`,
            /Encounter not available for this student account/i,
        );

        expectAuthenticatedFailure(
            studentRevoked,
            `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'gratitude', 'rewirements')::text`,
            /Encounter not available for this student account/i,
        );

        expectAuthenticatedFailure(
            studentMinorNoConsent,
            "SELECT public.get_my_active_class_encounters()::text",
            /Guardian consent or birth date verification required/i,
        );

        expectAuthenticatedFailure(
            studentMinorNoConsent,
            `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'gratitude', 'rewirements')::text`,
            /Guardian consent or birth date verification required/i,
        );

        // Cenário D & F: Aluno 1 da Turma 1 (menor com consentimento válido) vê o encontro aberto e conclui a prática de forma idempotente
        const student0Active = JSON.parse(
            asAuthenticatedCommit(studentsClass1[0], "SELECT public.get_my_active_class_encounters()::text"),
        ) as { encounters: Array<{ encounter_id: string; completed_by_me: boolean; practice_path: string }> };
        expect(student0Active.encounters).toHaveLength(1);
        expect(student0Active.encounters[0].encounter_id).toBe(prep.encounter_id);
        expect(student0Active.encounters[0].completed_by_me).toBe(false);
        expect(student0Active.encounters[0].practice_path).toBe("/gratitude");

        const firstCompletion = JSON.parse(
            asAuthenticatedCommit(
                studentsClass1[0],
                `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'gratitude', 'rewirements')::text`,
            ),
        ) as { completed: boolean; already_completed: boolean };
        expect(firstCompletion.completed).toBe(true);
        expect(firstCompletion.already_completed).toBe(false);

        const duplicateCompletion = JSON.parse(
            asAuthenticatedCommit(
                studentsClass1[0],
                `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'gratitude', 'rewirements')::text`,
            ),
        ) as { completed: boolean; already_completed: boolean };
        expect(duplicateCompletion.completed).toBe(true);
        expect(duplicateCompletion.already_completed).toBe(true);

        const participationCount = Number(
            sql(
                `SELECT count(*) FROM public.class_encounter_participations WHERE encounter_id = '${prep.encounter_id}' AND student_user_id = '${studentsClass1[0]}';`,
            ),
        );
        expect(participationCount).toBe(1);

        // Cenário I: Com 4 alunos ativos na turma (< 5), a visão do educador suprime os agregados da turma
        const overviewBelow5 = JSON.parse(
            asAuthenticatedCommit(
                educator,
                `SELECT public.get_school_pedagogical_overview('${schoolId}')::text`,
            ),
        ) as {
            minimum_group_size: number;
            classes: Array<{
                class_id: string;
                eligible_students: { suppressed: boolean; value?: number };
                latest_encounter: {
                    completed_students: { suppressed: boolean; value?: number };
                };
            }>;
        };
        expect(overviewBelow5.minimum_group_size).toBe(5);
        expect(overviewBelow5.classes).toHaveLength(1);
        expect(overviewBelow5.classes[0].class_id).toBe(class1Id);
        expect(overviewBelow5.classes[0].eligible_students.suppressed).toBe(true);
        expect(overviewBelow5.classes[0].eligible_students.value).toBeUndefined();
        expect(overviewBelow5.classes[0].latest_encounter.completed_students.suppressed).toBe(true);
        expect(overviewBelow5.classes[0].latest_encounter.completed_students.value).toBeUndefined();

        // Cenário J & K: Adicionamos os alunos restantes na Turma 1 (total >= 5) e 5 alunos elegíveis concluem a prática
        for (const sid of studentsClass1.slice(3)) {
            sql(`
        INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
        VALUES ('${org.organization_id}', '${schoolId}', '${class1Id}', '${sid}', 'student', 'active');
      `);
        }

        for (const sid of studentsClass1.slice(1)) {
            asAuthenticatedCommit(
                sid,
                `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'gratitude', 'rewirements')::text`,
            );
        }

        const overviewAt5 = JSON.parse(
            asAuthenticatedCommit(
                schoolAdmin,
                `SELECT public.get_school_pedagogical_overview('${schoolId}')::text`,
            ),
        ) as {
            classes: Array<{
                class_id: string;
                eligible_students: { suppressed: boolean; value?: number };
                latest_encounter: {
                    completed_students: { suppressed: boolean; value?: number };
                } | null;
            }>;
            summary: {
                total_classes: number;
                open_encounters_count: number;
                completed_students: { suppressed: boolean; value?: number };
                next_step_code: string;
            };
        };

        expect(overviewAt5.classes).toHaveLength(2);
        const class1Summary = overviewAt5.classes.find((c) => c.class_id === class1Id)!;
        expect(class1Summary.eligible_students.suppressed).toBe(false);
        expect(class1Summary.eligible_students.value).toBe(6);
        expect(class1Summary.latest_encounter?.completed_students.suppressed).toBe(false);
        expect(class1Summary.latest_encounter?.completed_students.value).toBe(5);

        expect(overviewAt5.summary.total_classes).toBe(2);
        expect(overviewAt5.summary.open_encounters_count).toBe(1);
        expect(overviewAt5.summary.completed_students.suppressed).toBe(false);
        expect(overviewAt5.summary.completed_students.value).toBe(5);
        expect(overviewAt5.summary.next_step_code).toBe("consolidate_and_close_encounter");

        // Cenário H: Nenhum campo nominal ou textual livre existe no JSON retornado pela RPC
        const serializedOverview = JSON.stringify(overviewAt5);
        expect(serializedOverview).not.toMatch(/student_user_id|full_name|email|mood|promptUsed/i);

        // Fechamento do encontro (open -> closed) e bloqueio de reabertura (closed -> open)
        const closed = JSON.parse(
            asAuthenticatedCommit(
                educator,
                `SELECT public.transition_class_encounter_status('${prep.encounter_id}', 'closed')::text`,
            ),
        ) as { status: string; previous_status: string };
        expect(closed.previous_status).toBe("open");
        expect(closed.status).toBe("closed");

        expectAuthenticatedFailure(
            educator,
            `SELECT public.transition_class_encounter_status('${prep.encounter_id}', 'open')::text`,
            /Invalid state transition from closed to open/i,
        );
    });

    it("3. Regra técnica de consentimento (< 18 anos): fronteira 18 vs 17 anos, birth_date NULL, consentimento ausente/recusado/revogado/política antiga e chamada direta via RPC", () => {
        const orgAdmin = randomUUID();
        const educator = randomUUID();
        const studentAdult18 = randomUUID();
        const studentMinor17 = randomUUID();
        const studentNullBirth = randomUUID();
        const studentMinorLifecycle = randomUUID();

        createAuthUser(orgAdmin, `o2-c-adm-${orgAdmin}@example.invalid`, "1983-01-15");
        createAuthUser(educator, `o2-c-edu-${educator}@example.invalid`, "1989-06-20");

        // Fronteira exata calculada pelo relógio do banco:
        // • studentAdult18: exatamente 18 anos completos hoje -> liberado sem consentimento parental
        // • studentMinor17: 18 anos menos 1 dia (17 anos e 364 dias) -> bloqueado sem consentimento (comprova regra < 18, não < 13)
        createAuthUserWithSqlBirthDate(
            studentAdult18,
            `o2-c-18-${studentAdult18}@example.invalid`,
            "(now()::date - interval '18 years')::date",
        );
        createAuthUserWithSqlBirthDate(
            studentMinor17,
            `o2-c-17-${studentMinor17}@example.invalid`,
            "(now()::date - interval '18 years' + interval '1 day')::date",
        );
        createAuthUser(studentNullBirth, `o2-c-null-${studentNullBirth}@example.invalid`, null);
        createAuthUser(studentMinorLifecycle, `o2-c-life-${studentMinorLifecycle}@example.invalid`, "2011-09-10");

        const org = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.create_organization('Rede Consentimento Onda 2', 'rede-consent-${orgAdmin}')::text`,
            ),
        ) as { organization_id: string };

        const subId = randomUUID();
        const schoolId = randomUUID();
        const classId = randomUUID();

        sql(`
      INSERT INTO public.organization_subscriptions (
        id, organization_name, organization_id, plan_id, owner_id, status, billing_interval, max_seats, current_period_end
      )
      VALUES (
        '${subId}', 'Rede Consentimento Onda 2', '${org.organization_id}', '${advancedPlanId}', '${orgAdmin}', 'active', 'yearly', 30, now() + interval '180 days'
      );

      INSERT INTO public.schools (id, organization_id, name, slug, status)
      VALUES ('${schoolId}', '${org.organization_id}', 'Escola Fronteira Etária', 'escola-fronteira-${schoolId}', 'active');

      INSERT INTO public.classes (id, school_id, name, year, semester, status)
      VALUES ('${classId}', '${schoolId}', '3º Ano EM', 2026, 1, 'active');

      INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
      VALUES
        ('${org.organization_id}', '${schoolId}', '${classId}', '${educator}', 'educator', 'active'),
        ('${org.organization_id}', '${schoolId}', '${classId}', '${studentAdult18}', 'student', 'active'),
        ('${org.organization_id}', '${schoolId}', '${classId}', '${studentMinor17}', 'student', 'active'),
        ('${org.organization_id}', '${schoolId}', '${classId}', '${studentNullBirth}', 'student', 'active'),
        ('${org.organization_id}', '${schoolId}', '${classId}', '${studentMinorLifecycle}', 'student', 'active');
    `);

        const prep = JSON.parse(
            asAuthenticatedCommit(
                educator,
                `SELECT public.prepare_class_encounter('${classId}', 'breathing_478', 'Respiração 3º EM', 'Foco calmo', 12)::text`,
            ),
        ) as { encounter_id: string };
        asAuthenticatedCommit(
            educator,
            `SELECT public.transition_class_encounter_status('${prep.encounter_id}', 'open')::text`,
        );

        // 3.1 Estudante com 18 anos completos: leitura e conclusão funcionam sem registro em guardian_consent_events
        const adultEncounters = JSON.parse(
            asAuthenticatedCommit(studentAdult18, "SELECT public.get_my_active_class_encounters()::text"),
        ) as { encounters: Array<{ encounter_id: string }> };
        expect(adultEncounters.encounters).toHaveLength(1);
        const adultDone = JSON.parse(
            asAuthenticatedCommit(
                studentAdult18,
                `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'breathing', 'mentiras')::text`,
            ),
        ) as { completed: boolean };
        expect(adultDone.completed).toBe(true);

        // 3.2 Estudante com 17 anos (< 18): tentativa direta nas duas RPCs falha (42501)
        expectAuthenticatedFailure(
            studentMinor17,
            "SELECT public.get_my_active_class_encounters()::text",
            /Guardian consent or birth date verification required/i,
        );
        expectAuthenticatedFailure(
            studentMinor17,
            `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'breathing', 'mentiras')::text`,
            /Guardian consent or birth date verification required/i,
        );

        // 3.3 birth_date ausente (NULL): fail-closed nas duas RPCs diretas
        expectAuthenticatedFailure(
            studentNullBirth,
            "SELECT public.get_my_active_class_encounters()::text",
            /Guardian consent or birth date verification required/i,
        );
        expectAuthenticatedFailure(
            studentNullBirth,
            `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'breathing', 'mentiras')::text`,
            /Guardian consent or birth date verification required/i,
        );

        // 3.4 Menor em ciclo completo: ausente -> pendente -> recusado -> válido -> política superseding -> revogado
        expectAuthenticatedFailure(
            studentMinorLifecycle,
            "SELECT public.get_my_active_class_encounters()::text",
            /Guardian consent or birth date verification required/i,
        );

        // Request pendente (sem decisão do responsável) continua bloqueado
        const declinedReq = JSON.parse(
            asAuthenticatedCommit(
                studentMinorLifecycle,
                "SELECT public.create_guardian_consent_request('Mãe Teste', 'mae-recusa@example.invalid')::text",
            ),
        ) as { request_id: string };
        expectAuthenticatedFailure(
            studentMinorLifecycle,
            `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'breathing', 'mentiras')::text`,
            /Guardian consent or birth date verification required/i,
        );

        // Consentimento inválido (declined) continua bloqueado
        const declinedToken = sql(
            `SELECT payload->>'token' FROM public.notification_outbox WHERE dedupe_key = 'guardian_consent:${declinedReq.request_id}';`,
        );
        asAnonCommit(`SELECT public.decide_guardian_consent('${declinedToken}', 'declined')::text`);
        expectAuthenticatedFailure(
            studentMinorLifecycle,
            "SELECT public.get_my_active_class_encounters()::text",
            /Guardian consent or birth date verification required/i,
        );
        expectAuthenticatedFailure(
            studentMinorLifecycle,
            `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'breathing', 'mentiras')::text`,
            /Guardian consent or birth date verification required/i,
        );

        // Novo request aprovado (granted na policy 2026.2) libera leitura
        grantVerifiableGuardianConsent(studentMinorLifecycle, "mae-aprova@example.invalid");
        const grantedEncounters = JSON.parse(
            asAuthenticatedCommit(studentMinorLifecycle, "SELECT public.get_my_active_class_encounters()::text"),
        ) as { encounters: Array<{ encounter_id: string }> };
        expect(grantedEncounters.encounters).toHaveLength(1);

        // Consentimento desatualizado (nova policy ativa com requires_reconsent = true) bloqueia leitura e conclusão
        const tempPolicy = "2026.9-onda2-test";
        sql(`
      UPDATE public.guardian_consent_policies SET active = false WHERE active = true;
      INSERT INTO public.guardian_consent_policies (policy_version, statement_sha256, requires_reconsent, active)
      VALUES ('${tempPolicy}', '${"a".repeat(64)}', true, true)
      ON CONFLICT (policy_version) DO UPDATE SET active = true, requires_reconsent = true;
    `);
        try {
            expectAuthenticatedFailure(
                studentMinorLifecycle,
                "SELECT public.get_my_active_class_encounters()::text",
                /Guardian consent or birth date verification required/i,
            );
            expectAuthenticatedFailure(
                studentMinorLifecycle,
                `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'breathing', 'mentiras')::text`,
                /Guardian consent or birth date verification required/i,
            );
        } finally {
            sql(`
        UPDATE public.guardian_consent_policies SET active = false WHERE policy_version = '${tempPolicy}';
        UPDATE public.guardian_consent_policies SET active = true WHERE policy_version = '2026.2';
      `);
        }

        // Restaurada a policy 2026.2, o menor conclui a prática; após revogação, perde novamente o acesso às RPCs
        const minorCompleted = JSON.parse(
            asAuthenticatedCommit(
                studentMinorLifecycle,
                `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'breathing', 'mentiras')::text`,
            ),
        ) as { completed: boolean };
        expect(minorCompleted.completed).toBe(true);

        asAuthenticatedCommit(
            studentMinorLifecycle,
            "SELECT public.revoke_guardian_consent('2026.2')::text",
        );
        expectAuthenticatedFailure(
            studentMinorLifecycle,
            "SELECT public.get_my_active_class_encounters()::text",
            /Guardian consent or birth date verification required/i,
        );
        expectAuthenticatedFailure(
            studentMinorLifecycle,
            `SELECT public.complete_class_encounter_practice('${prep.encounter_id}', 'breathing', 'mentiras')::text`,
            /Guardian consent or birth date verification required/i,
        );
    });

    it("4. Matriz de autorização multi-tenant (2 redes × 2 escolas × 2 turmas): leitura vs escrita por papel, isolamento global e bloqueio de auto-escalonamento para platform_admin", () => {
        const creatorOrgA = randomUUID();
        const creatorOrgB = randomUUID();
        const invitedOrgAdminA = randomUUID();
        const schoolAdminA1 = randomUUID();
        const educatorA1a = randomUUID();
        const studentA1a = randomUUID();
        const platformAdminOps = randomUUID();

        createAuthUser(creatorOrgA, `o2-r-ca-${creatorOrgA}@example.invalid`, "1980-01-10");
        createAuthUser(creatorOrgB, `o2-r-cb-${creatorOrgB}@example.invalid`, "1981-02-10");
        createAuthUser(invitedOrgAdminA, `o2-r-oa-${invitedOrgAdminA}@example.invalid`, "1982-03-10");
        createAuthUser(schoolAdminA1, `o2-r-sa-${schoolAdminA1}@example.invalid`, "1983-04-10");
        createAuthUser(educatorA1a, `o2-r-ed-${educatorA1a}@example.invalid`, "1987-05-10");
        createAuthUser(studentA1a, `o2-r-st-${studentA1a}@example.invalid`, "2005-06-10");
        createAuthUser(platformAdminOps, `o2-r-pa-${platformAdminOps}@example.invalid`, "1984-07-10");

        const orgA = JSON.parse(
            asAuthenticatedCommit(
                creatorOrgA,
                `SELECT public.create_organization('Rede Matriz A', 'rede-matriz-a-${creatorOrgA}')::text`,
            ),
        ) as { organization_id: string };
        const orgB = JSON.parse(
            asAuthenticatedCommit(
                creatorOrgB,
                `SELECT public.create_organization('Rede Matriz B', 'rede-matriz-b-${creatorOrgB}')::text`,
            ),
        ) as { organization_id: string };

        const subA = randomUUID();
        const subB = randomUUID();
        const schoolA1 = randomUUID();
        const schoolA2 = randomUUID();
        const schoolB1 = randomUUID();
        const classA1a = randomUUID();
        const classA1b = randomUUID();
        const classA2a = randomUUID();
        const classB1a = randomUUID();

        sql(`
      INSERT INTO public.organization_subscriptions (
        id, organization_name, organization_id, plan_id, owner_id, status, billing_interval, max_seats, current_period_end
      )
      VALUES
        ('${subA}', 'Rede Matriz A', '${orgA.organization_id}', '${advancedPlanId}', '${creatorOrgA}', 'active', 'yearly', 50, now() + interval '180 days'),
        ('${subB}', 'Rede Matriz B', '${orgB.organization_id}', '${advancedPlanId}', '${creatorOrgB}', 'active', 'yearly', 50, now() + interval '180 days');

      INSERT INTO public.schools (id, organization_id, name, slug, status)
      VALUES
        ('${schoolA1}', '${orgA.organization_id}', 'Escola Matriz A1', 'escola-matriz-a1-${schoolA1}', 'active'),
        ('${schoolA2}', '${orgA.organization_id}', 'Escola Matriz A2', 'escola-matriz-a2-${schoolA2}', 'active'),
        ('${schoolB1}', '${orgB.organization_id}', 'Escola Matriz B1', 'escola-matriz-b1-${schoolB1}', 'active');

      INSERT INTO public.classes (id, school_id, name, year, semester, status)
      VALUES
        ('${classA1a}', '${schoolA1}', 'Turma A1a', 2026, 1, 'active'),
        ('${classA1b}', '${schoolA1}', 'Turma A1b', 2026, 1, 'active'),
        ('${classA2a}', '${schoolA2}', 'Turma A2a', 2026, 1, 'active'),
        ('${classB1a}', '${schoolB1}', 'Turma B1a', 2026, 1, 'active');

      INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
      VALUES
        ('${orgA.organization_id}', NULL, NULL, '${invitedOrgAdminA}', 'org_admin', 'active'),
        ('${orgA.organization_id}', '${schoolA1}', NULL, '${schoolAdminA1}', 'school_admin', 'active'),
        ('${orgA.organization_id}', '${schoolA1}', '${classA1a}', '${educatorA1a}', 'educator', 'active'),
        ('${orgA.organization_id}', '${schoolA1}', '${classA1a}', '${studentA1a}', 'student', 'active'),
        ('${orgA.organization_id}', NULL, NULL, '${platformAdminOps}', 'platform_admin', 'active');
    `);

        // 4.1 Defesa contra auto-escalonamento: org_admin autenticado NÃO pode inserir nem promover ninguém para platform_admin via PostgREST
        expectAuthenticatedFailure(
            invitedOrgAdminA,
            `INSERT INTO public.institutional_memberships (organization_id, user_id, role, status)
             VALUES ('${orgA.organization_id}', '${schoolAdminA1}', 'platform_admin', 'active')`,
            /Platform admin role cannot be assigned|row-level security/i,
        );
        expectAuthenticatedFailure(
            invitedOrgAdminA,
            `UPDATE public.institutional_memberships SET role = 'platform_admin'
             WHERE organization_id = '${orgA.organization_id}' AND user_id = '${invitedOrgAdminA}'`,
            /Platform admin role cannot be assigned|row-level security/i,
        );

        // 4.2 Membership institucional NÃO concede privilégio administrativo global (user_roles / RPCs globais de leads e funil)
        for (const uid of [invitedOrgAdminA, schoolAdminA1, educatorA1a, studentA1a, platformAdminOps]) {
            expect(
                asAuthenticatedCommit(uid, "SELECT public.has_my_role('manager'::public.app_role)::text"),
            ).toBe("false");
            expectAuthenticatedFailure(
                uid,
                "SELECT public.get_learning_progress_overview()::text",
                /Insufficient permissions/i,
            );
            expectAuthenticatedFailure(
                uid,
                "SELECT public.get_funnel_overview(30)::text",
                /Insufficient permissions/i,
            );
        }

        // Ponte get_my_profile() mantém apenas educator -> 'teacher' e student -> 'student'
        expect(
            (JSON.parse(asAuthenticatedCommit(invitedOrgAdminA, "SELECT public.get_my_profile()::text")) as { roles: string[] }).roles,
        ).toEqual([]);
        expect(
            (JSON.parse(asAuthenticatedCommit(schoolAdminA1, "SELECT public.get_my_profile()::text")) as { roles: string[] }).roles,
        ).toEqual([]);
        expect(
            (JSON.parse(asAuthenticatedCommit(platformAdminOps, "SELECT public.get_my_profile()::text")) as { roles: string[] }).roles,
        ).toEqual([]);
        expect(
            (JSON.parse(asAuthenticatedCommit(educatorA1a, "SELECT public.get_my_profile()::text")) as { roles: string[] }).roles,
        ).toEqual(["teacher"]);
        expect(
            (JSON.parse(asAuthenticatedCommit(studentA1a, "SELECT public.get_my_profile()::text")) as { roles: string[] }).roles,
        ).toEqual(["student"]);

        // 4.3 EDUCATOR (Turma A1a):
        // • Leitura: vê apenas Turma A1a em School A1; bloqueado em School A2 e School B1
        const eduReadA1 = JSON.parse(
            asAuthenticatedCommit(educatorA1a, `SELECT public.get_school_pedagogical_overview('${schoolA1}')::text`),
        ) as { classes: Array<{ class_id: string }> };
        expect(eduReadA1.classes.map((c) => c.class_id)).toEqual([classA1a]);
        expectAuthenticatedFailure(
            educatorA1a,
            `SELECT public.get_school_pedagogical_overview('${schoolA2}')::text`,
            /School not available for this account/i,
        );
        expectAuthenticatedFailure(
            educatorA1a,
            `SELECT public.get_school_pedagogical_overview('${schoolB1}')::text`,
            /School not available for this account/i,
        );

        // • Escrita: prepara/abre em Turma A1a; bloqueado em Turma A1b, Turma A2a e Turma B1a
        const encA1a = JSON.parse(
            asAuthenticatedCommit(
                educatorA1a,
                `SELECT public.prepare_class_encounter('${classA1a}', 'gratitude_3_good_things')::text`,
            ),
        ) as { encounter_id: string };
        asAuthenticatedCommit(
            educatorA1a,
            `SELECT public.transition_class_encounter_status('${encA1a.encounter_id}', 'open')::text`,
        );
        for (const forbiddenClass of [classA1b, classA2a, classB1a]) {
            expectAuthenticatedFailure(
                educatorA1a,
                `SELECT public.prepare_class_encounter('${forbiddenClass}', 'gratitude_3_good_things')::text`,
                /Class not available for this account/i,
            );
        }

        // 4.4 SCHOOL_ADMIN (School A1):
        // • Leitura: vê Turma A1a e Turma A1b em School A1; bloqueado em School A2 (mesma rede) e School B1 (outra rede)
        const saReadA1 = JSON.parse(
            asAuthenticatedCommit(schoolAdminA1, `SELECT public.get_school_pedagogical_overview('${schoolA1}')::text`),
        ) as { classes: Array<{ class_id: string }> };
        expect(saReadA1.classes.map((c) => c.class_id).sort()).toEqual([classA1a, classA1b].sort());
        expectAuthenticatedFailure(
            schoolAdminA1,
            `SELECT public.get_school_pedagogical_overview('${schoolA2}')::text`,
            /School not available for this account/i,
        );
        expectAuthenticatedFailure(
            schoolAdminA1,
            `SELECT public.get_school_pedagogical_overview('${schoolB1}')::text`,
            /School not available for this account/i,
        );

        // • Escrita: prepara/abre em Turma A1b (própria escola); bloqueado em Turma A2a e Turma B1a
        const encA1b = JSON.parse(
            asAuthenticatedCommit(
                schoolAdminA1,
                `SELECT public.prepare_class_encounter('${classA1b}', 'character_strengths')::text`,
            ),
        ) as { encounter_id: string };
        asAuthenticatedCommit(
            schoolAdminA1,
            `SELECT public.transition_class_encounter_status('${encA1b.encounter_id}', 'open')::text`,
        );
        expectAuthenticatedFailure(
            schoolAdminA1,
            `SELECT public.prepare_class_encounter('${classA2a}', 'character_strengths')::text`,
            /Class not available for this account/i,
        );
        expectAuthenticatedFailure(
            schoolAdminA1,
            `SELECT public.prepare_class_encounter('${classB1a}', 'character_strengths')::text`,
            /Class not available for this account/i,
        );

        // 4.5 ORG_ADMIN (Org A):
        // • Leitura: lê School A1 e School A2; bloqueado em School B1 (Rede B)
        const oaReadA2 = JSON.parse(
            asAuthenticatedCommit(invitedOrgAdminA, `SELECT public.get_school_pedagogical_overview('${schoolA2}')::text`),
        ) as { classes: Array<{ class_id: string }> };
        expect(oaReadA2.classes.map((c) => c.class_id)).toEqual([classA2a]);
        expectAuthenticatedFailure(
            invitedOrgAdminA,
            `SELECT public.get_school_pedagogical_overview('${schoolB1}')::text`,
            /School not available for this account/i,
        );

        // • Escrita: prepara/abre em School A2 (própria rede); bloqueado em Turma B1a (Rede B)
        const encA2a = JSON.parse(
            asAuthenticatedCommit(
                invitedOrgAdminA,
                `SELECT public.prepare_class_encounter('${classA2a}', 'breathing_478')::text`,
            ),
        ) as { encounter_id: string };
        asAuthenticatedCommit(
            invitedOrgAdminA,
            `SELECT public.transition_class_encounter_status('${encA2a.encounter_id}', 'open')::text`,
        );
        expectAuthenticatedFailure(
            invitedOrgAdminA,
            `SELECT public.prepare_class_encounter('${classB1a}', 'breathing_478')::text`,
            /Class not available for this account/i,
        );

        // Criador da Rede B abre um encontro legítimo em Turma B1a para testar isolamento de plataforma e de aluno
        const encB1a = JSON.parse(
            asAuthenticatedCommit(
                creatorOrgB,
                `SELECT public.prepare_class_encounter('${classB1a}', 'gratitude_3_good_things')::text`,
            ),
        ) as { encounter_id: string };
        asAuthenticatedCommit(
            creatorOrgB,
            `SELECT public.transition_class_encounter_status('${encB1a.encounter_id}', 'open')::text`,
        );

        // 4.6 PLATFORM_ADMIN:
        // • Leitura operacional agregada permitida em ambas as redes (sob supressão k-anon N >= 5)
        const paReadA1 = JSON.parse(
            asAuthenticatedCommit(platformAdminOps, `SELECT public.get_school_pedagogical_overview('${schoolA1}')::text`),
        ) as { minimum_group_size: number; classes: Array<{ class_id: string }> };
        expect(paReadA1.minimum_group_size).toBe(5);
        expect(paReadA1.classes).toHaveLength(2);

        const paReadB1 = JSON.parse(
            asAuthenticatedCommit(platformAdminOps, `SELECT public.get_school_pedagogical_overview('${schoolB1}')::text`),
        ) as { minimum_group_size: number; classes: Array<{ class_id: string }> };
        expect(paReadB1.minimum_group_size).toBe(5);
        expect(paReadB1.classes).toHaveLength(1);

        // • Escrita bloqueada: platform_admin NÃO muta encontros pedagógicos em nenhuma rede
        expectAuthenticatedFailure(
            platformAdminOps,
            `SELECT public.prepare_class_encounter('${classA1a}', 'gratitude_3_good_things')::text`,
            /Class not available for this account/i,
        );
        expectAuthenticatedFailure(
            platformAdminOps,
            `SELECT public.prepare_class_encounter('${classB1a}', 'gratitude_3_good_things')::text`,
            /Class not available for this account/i,
        );
        expectAuthenticatedFailure(
            platformAdminOps,
            `SELECT public.transition_class_encounter_status('${encB1a.encounter_id}', 'closed')::text`,
            /Encounter not available for this account/i,
        );

        // 4.7 ESTUDANTE (Turma A1a):
        // • Leitura: vê apenas o encontro aberto da própria turma (encA1a); bloqueado em get_school_pedagogical_overview
        const stActive = JSON.parse(
            asAuthenticatedCommit(studentA1a, "SELECT public.get_my_active_class_encounters()::text"),
        ) as { encounters: Array<{ encounter_id: string }> };
        expect(stActive.encounters.map((e) => e.encounter_id)).toEqual([encA1a.encounter_id]);

        expectAuthenticatedFailure(
            studentA1a,
            "SELECT public.get_school_pedagogical_overview()::text",
            /No pedagogical class scope available/i,
        );
        expectAuthenticatedFailure(
            studentA1a,
            `SELECT public.get_school_pedagogical_overview('${schoolA1}')::text`,
            /School not available for this account/i,
        );

        // • Escrita: conclui apenas o encontro da própria turma; bloqueado de preparar/transicionar encontros ou concluir encontros de outras turmas/escolas/redes
        expectAuthenticatedFailure(
            studentA1a,
            `SELECT public.prepare_class_encounter('${classA1a}', 'gratitude_3_good_things')::text`,
            /Class not available for this account/i,
        );
        expectAuthenticatedFailure(
            studentA1a,
            `SELECT public.transition_class_encounter_status('${encA1a.encounter_id}', 'closed')::text`,
            /Encounter not available for this account/i,
        );
        for (const forbiddenEncId of [encA1b.encounter_id, encA2a.encounter_id, encB1a.encounter_id]) {
            expectAuthenticatedFailure(
                studentA1a,
                `SELECT public.complete_class_encounter_practice('${forbiddenEncId}')::text`,
                /Encounter not available for this student account/i,
            );
        }
        const stDoneOwn = JSON.parse(
            asAuthenticatedCommit(
                studentA1a,
                `SELECT public.complete_class_encounter_practice('${encA1a.encounter_id}', 'gratitude', 'rewirements')::text`,
            ),
        ) as { completed: boolean };
        expect(stDoneOwn.completed).toBe(true);
    });

    it("5. Convergência Onda 2.1: papel global legítimo preservado, identidade de serviço confiável em platform_admin, supressão complementar em completed_students e reaplicação idempotente da migration #54", () => {
        const globalManager = randomUUID();
        const orgAdmin = randomUUID();
        const schoolAdmin = randomUUID();
        const educator1 = randomUUID();
        const educator2 = randomUUID();
        const platformAdminProvisioned = randomUUID();
        const studentsClass1 = Array.from({ length: 6 }, () => randomUUID());
        const studentsClass2 = Array.from({ length: 6 }, () => randomUUID());

        createAuthUser(globalManager, `o21-mgr-${globalManager}@example.invalid`, "1979-03-15");
        createAuthUser(orgAdmin, `o21-oa-${orgAdmin}@example.invalid`, "1981-04-15");
        createAuthUser(schoolAdmin, `o21-sa-${schoolAdmin}@example.invalid`, "1983-05-15");
        createAuthUser(educator1, `o21-ed1-${educator1}@example.invalid`, "1988-06-15");
        createAuthUser(educator2, `o21-ed2-${educator2}@example.invalid`, "1989-07-15");
        createAuthUser(platformAdminProvisioned, `o21-pa-${platformAdminProvisioned}@example.invalid`, "1984-08-15");

        for (const sid of [...studentsClass1, ...studentsClass2]) {
            createAuthUser(sid, `o21-stu-${sid}@example.invalid`, "2004-01-10");
        }

        // 5.1 Papel global legítimo em public.user_roles ('manager') continua intacto em get_my_profile() e has_my_role()
        sql(`
      INSERT INTO public.user_roles (user_id, role)
      VALUES ('${globalManager}', 'manager')
      ON CONFLICT (user_id, role) DO NOTHING;
    `);
        const globalMgrProfile = JSON.parse(
            asAuthenticatedCommit(globalManager, "SELECT public.get_my_profile()::text"),
        ) as { roles: string[] };
        expect(globalMgrProfile.roles).toContain("manager");
        expect(
            asAuthenticatedCommit(globalManager, "SELECT public.has_my_role('manager'::public.app_role)::text"),
        ).toBe("true");

        const org = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.create_organization('Rede Convergência 2.1', 'rede-conv21-${orgAdmin}')::text`,
            ),
        ) as { organization_id: string };

        const subId = randomUUID();
        const schoolId = randomUUID();
        const class1Id = randomUUID();
        const class2Id = randomUUID();

        sql(`
      INSERT INTO public.organization_subscriptions (
        id, organization_name, organization_id, plan_id, owner_id, status, billing_interval, max_seats, current_period_end
      )
      VALUES (
        '${subId}', 'Rede Convergência 2.1', '${org.organization_id}', '${advancedPlanId}', '${orgAdmin}', 'active', 'yearly', 80, now() + interval '180 days'
      );

      INSERT INTO public.schools (id, organization_id, name, slug, status)
      VALUES ('${schoolId}', '${org.organization_id}', 'Escola Convergência 2.1', 'escola-conv21-${schoolId}', 'active');

      INSERT INTO public.classes (id, school_id, name, year, semester, status)
      VALUES
        ('${class1Id}', '${schoolId}', '2º EM A', 2026, 1, 'active'),
        ('${class2Id}', '${schoolId}', '2º EM B', 2026, 1, 'active');

      INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
      VALUES
        ('${org.organization_id}', '${schoolId}', NULL, '${schoolAdmin}', 'school_admin', 'active'),
        ('${org.organization_id}', '${schoolId}', '${class1Id}', '${educator1}', 'educator', 'active'),
        ('${org.organization_id}', '${schoolId}', '${class2Id}', '${educator2}', 'educator', 'active'),
        ('${org.organization_id}', NULL, NULL, '${platformAdminProvisioned}', 'platform_admin', 'active');
    `);

        // 5.2 Trigger trg_prevent_client_platform_admin_escalation:
        // • Sessão autenticada sem "sub" no JWT (auth.uid() IS NULL sob ROLE authenticated) continua bloqueada!
        let missingSubBlocked = false;
        try {
            sql(`BEGIN;
        SET LOCAL ROLE authenticated;
        SET LOCAL request.jwt.claims = '{"role":"authenticated"}';
        INSERT INTO public.institutional_memberships (organization_id, user_id, role, status)
        VALUES ('${org.organization_id}', '${schoolAdmin}', 'platform_admin', 'active');
        COMMIT;`);
        } catch (err) {
            missingSubBlocked = true;
            const msg =
                err instanceof Error
                    ? `${err.message}\n${(err as { stderr?: string }).stderr ?? ""}`
                    : String(err);
            expect(msg).toMatch(/Platform admin role cannot be assigned|row-level security/i);
        }
        expect(missingSubBlocked).toBe(true);

        // • org_admin autenticado também não pode atualizar nem remover linha existente de platform_admin (erro 42501 determinístico)
        expectAuthenticatedFailure(
            orgAdmin,
            `UPDATE public.institutional_memberships
             SET status = 'suspended'
             WHERE organization_id = '${org.organization_id}' AND user_id = '${platformAdminProvisioned}' AND role = 'platform_admin'`,
            /Platform admin membership cannot be modified by client sessions/i,
        );
        expectAuthenticatedFailure(
            orgAdmin,
            `DELETE FROM public.institutional_memberships
             WHERE organization_id = '${org.organization_id}' AND user_id = '${platformAdminProvisioned}' AND role = 'platform_admin'`,
            /Platform admin membership cannot be modified by client sessions/i,
        );
        expect(
            Number(
                sql(
                    `SELECT count(*) FROM public.institutional_memberships
                     WHERE organization_id = '${org.organization_id}' AND user_id = '${platformAdminProvisioned}' AND role = 'platform_admin' AND status = 'active';`,
                ),
            ),
        ).toBe(1);

        // 5.3 Supressão complementar em summary.completed_students e proteção de count:
        // Turma 1 tem 6 alunos elegíveis e 5 concluíram (>= 5, divulgado).
        // Turma 2 tem 6 alunos elegíveis e 2 concluíram (1..4, suprimido por below_threshold).
        // Se summary.completed_students divulgasse 7 (5 + 2), a Turma 2 seria reconstruída por subtração (7 - 5 = 2).
        for (const sid of studentsClass1) {
            sql(`
        INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
        VALUES ('${org.organization_id}', '${schoolId}', '${class1Id}', '${sid}', 'student', 'active');
      `);
        }
        for (const sid of studentsClass2) {
            sql(`
        INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
        VALUES ('${org.organization_id}', '${schoolId}', '${class2Id}', '${sid}', 'student', 'active');
      `);
        }

        const enc1 = JSON.parse(
            asAuthenticatedCommit(
                educator1,
                `SELECT public.prepare_class_encounter('${class1Id}', 'gratitude_3_good_things')::text`,
            ),
        ) as { encounter_id: string };
        asAuthenticatedCommit(
            educator1,
            `SELECT public.transition_class_encounter_status('${enc1.encounter_id}', 'open')::text`,
        );

        const enc2 = JSON.parse(
            asAuthenticatedCommit(
                educator2,
                `SELECT public.prepare_class_encounter('${class2Id}', 'gratitude_3_good_things')::text`,
            ),
        ) as { encounter_id: string };
        asAuthenticatedCommit(
            educator2,
            `SELECT public.transition_class_encounter_status('${enc2.encounter_id}', 'open')::text`,
        );

        for (const sid of studentsClass1.slice(0, 5)) {
            asAuthenticatedCommit(
                sid,
                `SELECT public.complete_class_encounter_practice('${enc1.encounter_id}', 'gratitude', 'rewirements')::text`,
            );
        }
        for (const sid of studentsClass2.slice(0, 2)) {
            asAuthenticatedCommit(
                sid,
                `SELECT public.complete_class_encounter_practice('${enc2.encounter_id}', 'gratitude', 'rewirements')::text`,
            );
        }

        const overviewComplementary = JSON.parse(
            asAuthenticatedCommit(
                schoolAdmin,
                `SELECT public.get_school_pedagogical_overview('${schoolId}')::text`,
            ),
        ) as {
            summary: {
                eligible_students: { suppressed: boolean; value?: number; count?: number };
                completed_students: { suppressed: boolean; reason?: string; value?: number; count?: number };
            };
            classes: Array<{
                class_id: string;
                latest_encounter: {
                    completed_students: { suppressed: boolean; reason?: string; value?: number };
                } | null;
            }>;
        };

        const c1 = overviewComplementary.classes.find((c) => c.class_id === class1Id)!;
        const c2 = overviewComplementary.classes.find((c) => c.class_id === class2Id)!;
        expect(c1.latest_encounter?.completed_students.suppressed).toBe(false);
        expect(c1.latest_encounter?.completed_students.value).toBe(5);
        expect(c2.latest_encounter?.completed_students.suppressed).toBe(true);
        expect(c2.latest_encounter?.completed_students.reason).toBe("below_threshold");
        expect(c2.latest_encounter?.completed_students.value).toBeUndefined();

        // Total da escola (summary.completed_students) DEVE sofrer supressão complementar
        expect(overviewComplementary.summary.completed_students.suppressed).toBe(true);
        expect(overviewComplementary.summary.completed_students.reason).toBe("complementary");
        expect(overviewComplementary.summary.completed_students.value).toBeUndefined();
        expect(overviewComplementary.summary.completed_students.count).toBeUndefined();

        // 5.4 Reaplicação idempotente das migrations #54 e #55 sobre o banco já migrado (convergência clean install + upgrade)
        for (const migPath of [
            "supabase/migrations/20261110150000_onda2_1_security_and_consent_convergence.sql",
            "supabase/migrations/20261110180000_onda3_pilot_homologation_and_invite_pipeline.sql",
        ]) {
            execFileSync(
                "docker",
                [
                    "exec",
                    "-i",
                    CONTAINER,
                    "psql",
                    "-U",
                    "postgres",
                    "-d",
                    "postgres",
                    "-q",
                    "-v",
                    "ON_ERROR_STOP=1",
                    "-f",
                    "/dev/stdin",
                ],
                {
                    input: execFileSync("cat", [migPath]),
                    stdio: ["pipe", "pipe", "pipe"],
                },
            );
        }
    });

    it("6. Homologação Onda 3: enforce_no_client_platform_admin_mutation como SECURITY INVOKER (prosecdef=false), bloqueio sem claims/sub e pipeline completo de convites até a entrada com recuperação idempotente", () => {
        // 6.1 Verificar no catálogo pg_proc que enforce_no_client_platform_admin_mutation é SECURITY INVOKER (prosecdef = f)
        const prosecdef = sql(
            `SELECT prosecdef::text FROM pg_proc WHERE proname = 'enforce_no_client_platform_admin_mutation' AND pronamespace = 'public'::regnamespace;`,
        );
        expect(prosecdef).toBe("f");

        const orgAdmin = randomUUID();
        const acceptedStudent = randomUUID();
        createAuthUser(orgAdmin, `orgadmin-onda3-${orgAdmin}@escola.br`, "1983-06-15");
        createAuthUser(acceptedStudent, `aluno-aceito-${acceptedStudent}@escola.br`, "2010-08-20");

        const org = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.create_organization('Rede Piloto Onda 3', 'rede-onda3-${orgAdmin}')::text`,
            ),
        ) as { organization_id: string };

        const subId = randomUUID();
        const schoolId = randomUUID();
        const classId = randomUUID();

        sql(`
      INSERT INTO public.organization_subscriptions (
        id, organization_name, organization_id, plan_id, owner_id, status, billing_interval, max_seats, current_period_end
      )
      VALUES (
        '${subId}', 'Rede Piloto Onda 3', '${org.organization_id}', '${advancedPlanId}', '${orgAdmin}', 'active', 'yearly', 30, now() + interval '180 days'
      );

      INSERT INTO public.schools (id, organization_id, name, slug, status)
      VALUES ('${schoolId}', '${org.organization_id}', 'Colégio Piloto Onda 3', 'colegio-onda3-${schoolId}', 'active');

      INSERT INTO public.classes (id, school_id, name, year, semester, status)
      VALUES ('${classId}', '${schoolId}', '3º EM Piloto', 2026, 2, 'active');

      INSERT INTO public.institutional_memberships (organization_id, school_id, class_id, user_id, role, status)
      VALUES ('${org.organization_id}', '${schoolId}', '${classId}', '${acceptedStudent}', 'student', 'active');
    `);

        // 6.2 Sessão sob ROLE authenticated SEM request.jwt.claims definido ou com '{}' vazio nunca passa como serviço confiável
        for (const claimsSetup of [
            "",
            `SET LOCAL request.jwt.claims = '{}';`,
            `SET LOCAL request.jwt.claims = '{"role":"authenticated"}';`,
        ]) {
            let blocked = false;
            try {
                sql(`BEGIN;
          SET LOCAL ROLE authenticated;
          ${claimsSetup}
          INSERT INTO public.institutional_memberships (organization_id, user_id, role, status)
          VALUES ('${org.organization_id}', '${acceptedStudent}', 'platform_admin', 'active');
          COMMIT;`);
            } catch (err) {
                blocked = true;
                const msg =
                    err instanceof Error
                        ? `${err.message}\n${(err as { stderr?: string }).stderr ?? ""}`
                        : String(err);
                expect(msg).toMatch(/Platform admin role cannot be assigned by client sessions/i);
            }
            expect(blocked).toBe(true);
        }

        // 6.3 Pipeline de convites até a entrada (created, queued, provider_accepted, delivered, failed_recoverable, expired, accepted)
        const invQueued = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.invite_member('${org.organization_id}', 'fila-${orgAdmin}@escola.br', 'student', '${schoolId}', '${classId}')::text`,
            ),
        ) as { invitation_id: string };

        const invProviderAccepted = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.invite_member('${org.organization_id}', 'provedor-${orgAdmin}@escola.br', 'student', '${schoolId}', '${classId}')::text`,
            ),
        ) as { invitation_id: string };

        const invDelivered = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.invite_member('${org.organization_id}', 'entregue-${orgAdmin}@escola.br', 'educator', '${schoolId}', '${classId}')::text`,
            ),
        ) as { invitation_id: string };

        const invFailed = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.invite_member('${org.organization_id}', 'falha-${orgAdmin}@escola.br', 'educator', '${schoolId}', '${classId}')::text`,
            ),
        ) as { invitation_id: string };

        const invExpired = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.invite_member('${org.organization_id}', 'expirado-${orgAdmin}@escola.br', 'student', '${schoolId}', '${classId}')::text`,
            ),
        ) as { invitation_id: string };

        const invAccepted = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.invite_member('${org.organization_id}', 'aluno-aceito-${acceptedStudent}@escola.br', 'student', '${schoolId}', '${classId}')::text`,
            ),
        ) as { invitation_id: string };

        // Simula estados reais da notification_outbox e validade:
        // • invProviderAccepted: status = 'sent' sem delivery_confirmed_at -> provider_accepted
        // • invDelivered: status = 'sent' com delivery_confirmed_at -> delivered
        // • invFailed: status = 'failed' com last_error -> failed_recoverable
        // • invExpired: expires_at no passado -> expired
        // • invAccepted: accepted_at preenchido (e membro já ativo) -> accepted
        sql(`
      UPDATE public.notification_outbox
      SET status = 'sent', sent_at = now()
      WHERE dedupe_key = 'invite:${invProviderAccepted.invitation_id}';

      UPDATE public.notification_outbox
      SET status = 'sent',
          sent_at = now(),
          payload = payload || jsonb_build_object('delivery_confirmed_at', now()::text)
      WHERE dedupe_key = 'invite:${invDelivered.invitation_id}';

      UPDATE public.notification_outbox
      SET status = 'failed',
          last_error = 'Resend 503 upstream timeout'
      WHERE dedupe_key = 'invite:${invFailed.invitation_id}';

      UPDATE public.institutional_invitations
      SET expires_at = now() - interval '2 days'
      WHERE id = '${invExpired.invitation_id}';

      UPDATE public.institutional_invitations
      SET accepted_at = now()
      WHERE id = '${invAccepted.invitation_id}';
    `);

        const snapBeforeRecovery = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.get_org_deployment_snapshot('${org.organization_id}')::text`,
            ),
        ) as {
            invitation_pipeline: {
                created_total_count: number;
                queued_count: number;
                provider_accepted_count: number;
                delivered_count: number;
                failed_recoverable_count: number;
                expired_count: number;
                accepted_count: number;
                items: Array<Record<string, unknown>>;
            };
        };

        expect(snapBeforeRecovery.invitation_pipeline).toMatchObject({
            created_total_count: 6,
            queued_count: 1,
            provider_accepted_count: 1,
            delivered_count: 1,
            failed_recoverable_count: 1,
            expired_count: 1,
            accepted_count: 1,
        });

        // Nenhum item do pipeline deve expor token
        for (const item of snapBeforeRecovery.invitation_pipeline.items) {
            expect(item.token).toBeUndefined();
        }

        // O primeiro item priorizado deve ser o failed_recoverable com school_id e class_id preservados
        expect(snapBeforeRecovery.invitation_pipeline.items[0]).toMatchObject({
            invitation_id: invFailed.invitation_id,
            delivery_state: "failed_recoverable",
            school_id: schoolId,
            class_id: classId,
            can_recover: true,
        });

        // 6.4 Recuperação idempotente do convite com falha via invite_member preserva escopo e reabre outbox para 'pending'
        const recovered = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.invite_member('${org.organization_id}', 'falha-${orgAdmin}@escola.br', 'educator', NULL, NULL)::text`,
            ),
        ) as {
            invitation_id: string;
            created: boolean;
            delivery_recovered: boolean;
            school_id: string;
            class_id: string;
        };

        expect(recovered).toMatchObject({
            invitation_id: invFailed.invitation_id,
            created: false,
            delivery_recovered: true,
            school_id: schoolId,
            class_id: classId,
        });

        // Confirma que a outbox voltou para 'pending' sem duplicar linhas e que o pipeline zerou failed_recoverable_count
        expect(
            sql(
                `SELECT status FROM public.notification_outbox WHERE dedupe_key = 'invite:${invFailed.invitation_id}';`,
            ),
        ).toBe("pending");
        expect(
            Number(
                sql(
                    `SELECT count(*) FROM public.notification_outbox WHERE dedupe_key = 'invite:${invFailed.invitation_id}';`,
                ),
            ),
        ).toBe(1);

        const snapAfterRecovery = JSON.parse(
            asAuthenticatedCommit(
                orgAdmin,
                `SELECT public.get_org_deployment_snapshot('${org.organization_id}')::text`,
            ),
        ) as {
            invitation_pipeline: {
                queued_count: number;
                failed_recoverable_count: number;
            };
        };
        expect(snapAfterRecovery.invitation_pipeline.failed_recoverable_count).toBe(0);
        expect(snapAfterRecovery.invitation_pipeline.queued_count).toBe(2);
    });
});

