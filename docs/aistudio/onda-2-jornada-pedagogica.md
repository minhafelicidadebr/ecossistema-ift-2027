# Onda 2 — Jornada Pedagógica do Educador, da Turma e da Direção

**Projeto:** Minha Felicidade — SaaS educacional de bem-estar  
**Repositório dedicado ao AI Studio:** `minhafelicidadebr/Minha-Felicidade---aiStudio---nov2026`  
**Repositório isolado (intocado):** `yale-minhafelicidade-julho`  
**Gerenciador de pacotes canônico:** `npm` (`package-lock.json` preservado)

---

## 1. Verificação Curta da C2.1 e Preflight de Ambiente

Antes de iniciar a entrega vertical da Onda 2, os contratos da C2.1 e as correções do `Quality Gate` foram verificados diretamente no código:

- **Migration #52 (`20261109120000_c2_1_org_contract_snapshot_and_least_privilege.sql`)**: presente e registrada no runbook, com `REVOKE ALL ON TABLE public.organization_subscriptions FROM PUBLIC, anon, authenticated`, concessão seletiva por coluna apenas ao `owner_id`, e RPC `get_org_deployment_snapshot(_organization_id uuid)` com `SECURITY DEFINER` e `SET search_path = public`.
- **Conversão explícita de estados contratuais**: `mapContractStateToDeploymentStatus` em `src/lib/network-deployment.ts` converte `active_contract -> active_linked` e `expired_contract -> expired_linked`, preservando `association_pending`, `missing_contract` e `unavailable`.
- **Normalização de claim escolar**: `normalizeClaimReason` exportada em `src/lib/claim-escolar.ts`, preservando `association_pending` e mapeando motivos desconhecidos para `error`.
- **Diagnóstico do ambiente local vs. CI remoto**:
  - O container efêmero do AI Studio possui Node/npm funcionais (`npm run typecheck`, `npm run lint`, `npm run test`, `npm run audit:security`, `npm run build`), mas não inclui diretório `.git` nem daemon Docker/PostgreSQL local.
  - Por isso, `npm run security:gate` (que executa `git ls-files`) e a suíte `runtime-db` (que exige o container `supabase_db_ctjwyybmlwhynherikqy`) dependem da confirmação no GitHub Actions (`Quality Gate`) após sincronização.
  - O incidente anterior da plataforma (`bun: fork/exec /usr/local/bin/bun: no such file or directory`) originou-se no empacotador externo do AI Studio / Cloud Run Buildpack, e **não** no `package.json` do projeto. Nenhuma dependência ou lockfile foi trocado para `bun`.

---

## 2. Síntese Tree-of-Thoughts (ToT) — Escolha do Recorte

Critérios ponderados:
- **Segurança, privacidade e correção:** 30%
- **Valor educacional e comercial demonstrável:** 25%
- **Esforço e tempo até validação:** 20%
- **Operabilidade e manutenção:** 15%
- **Reversibilidade:** 10%

| Alternativa | Segurança & Privacidade (30%) | Valor Educacional & Comercial (25%) | Tempo até Validação (20%) | Operabilidade & Manutenção (15%) | Reversibilidade (10%) | Nota Ponderada *(estimativa de julgamento)* | Decisão |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **A. Apenas nova rodada de estabilização técnica** | 4,5 / 5 | 1,5 / 5 | 4,5 / 5 | 4,0 / 5 | 4,5 / 5 | **3,68 / 5** | Eliminada: não comprova o ciclo pedagógico entre educador, turma, aluno e direção. |
| **B. Ciclo pedagógico completo para educador, turma e direção (precedido de verificação curta da C2.1)** | 4,8 / 5 | 4,8 / 5 | 4,2 / 5 | 4,5 / 5 | 4,5 / 5 | **4,61 / 5** | **Selecionada:** entrega valor educacional ponta a ponta com isolamento multi-tenant e k-anonimato. |
| **C. Expandir dashboards e recursos de IA antes de fechar o ciclo** | 2,5 / 5 | 2,8 / 5 | 2,0 / 5 | 2,5 / 5 | 3,0 / 5 | **2,53 / 5** | Eliminada: aumenta superfície de risco e custo de IA sem fechar a jornada institucional básica. |

---

## 3. Matriz de Permissões e Estados dos Encontros

### 3.1 Matriz de Permissões (`perfil → contexto permitido → ações → dados visíveis`)

| Perfil Institucional | Contexto Permitido | Ações Permitidas | Dados Visíveis (Fronteira de Privacidade) |
| :--- | :--- | :--- | :--- |
| **`org_admin`** | Todas as escolas e turmas ativas da própria organização (`organizations.status = 'active'`) | Preparar, abrir, encerrar ou cancelar encontros e acompanhar visão agregada por escola e turma | Agregados por escola e turma respeitando `minimum_group_size = 5`; **sem** conteúdo pessoal ou emocional dos alunos |
| **`school_admin`** | Todas as turmas ativas da escola vinculada (`schools.status = 'active'`) | Preparar, abrir, encerrar ou cancelar encontros nas turmas da própria escola e consultar o próximo passo recomendado da escola | Agregados das turmas da própria escola respeitando `minimum_group_size = 5`; **sem** listagem nominal ou textos de alunos |
| **`educator`** | Apenas turmas ativas às quais está vinculado (ou turmas da escola quando vinculado em nível de escola sem `class_id` restrito) | Selecionar sua turma, preparar encontro com prática existente, abrir/encerrar/cancelar encontro e usar o roteiro móvel de condução | Participação agregada da própria turma (`completed_students` e `%`) somente quando `eligible_students >= 5`; `null` quando `< 5` |
| **`student`** | Apenas encontros abertos (`status = 'open'`) da própria turma ativa, em escola e organização ativas, com `birth_date` preenchida e consentimento parental verificável válido quando `< 18` anos (`has_valid_guardian_consent`) | Visualizar o encontro aberto da própria turma, realizar a prática real e registrar sua própria conclusão idempotente | Próprio status de conclusão no encontro e próprio progresso individual; **sem** acesso a métricas administrativas |
| **`platform_admin`** | Escopo operacional da plataforma (somente leitura agregada) | Inspecionar visão agregada operacional sem mutar encontros de turmas e sem exposição de diários pessoais | Métricas agregadas operacionais sob `minimum_group_size = 5`; **sem** textos pessoais ou conversas de alunos |

> **Ponte de menor privilégio (`public.get_my_profile()`) e anti-escalonamento**: a migration `#53` mapeia **apenas** `educator -> teacher` e `student -> student` a partir de `public.institutional_memberships` ativas com organização, escola e turma ativas, permitindo que educadores convidados acessem `/professores` sem escalar `school_admin` para `org_admin` e sem desviar `platform_admin` para `/org`. Além disso, o trigger `trg_prevent_client_platform_admin_escalation` e as policies por operação em `institutional_memberships` impedem auto-atribuição de `platform_admin` via sessões de cliente.

### 3.2 Máquina de Estados do Encontro (`public.class_encounters.status`)

- **`draft`**: encontro preparado pelo educador; ainda invisível para os alunos.
  - Transições permitidas: `draft -> open`, `draft -> canceled` (e `draft -> draft` idempotente).
- **`open`**: prática disponibilizada para a turma; visível para os alunos ativos da turma em `/alunos` e nas páginas de prática (`/gratitude`, `/breathing`, `/strengths`). Apenas **um** encontro pode estar `open` por turma simultaneamente (`idx_class_encounters_one_open_per_class`).
  - Transições permitidas: `open -> closed`, `open -> canceled` (e `open -> open` idempotente).
- **`closed`** *(terminal)*: encontro concluído; mantém o histórico agregado para educador e direção escolar.
- **`canceled`** *(terminal)*: encontro cancelado antes ou durante a aplicação.
- **Separação estrita**: `public.class_encounters.status` representa o ciclo institucional da turma; `public.class_encounter_participations` registra apenas `(encounter_id, student_user_id, completed_at)` por ação lógica concluída; `public.user_progress` mantém a trilha individual do aluno.

---

## 4. Fluxo da Jornada Real e Pontos de Checagem de Autorização

```text
[Educador / Direção] (/professores ou /escola/:schoolId)
   │
   ├─► Checagem 1: RequireAuth + RequireRole / RequireInstitutionalRole
   │               + get_school_pedagogical_overview(_school_id) [SECURITY DEFINER]
   │               (valida membership ativa, tenant ativo e escopo escola/turma)
   ▼
[Seleciona Turma Autorizada + Prática do Currículo]
   │   • gratitude_3_good_things (/gratitude, módulo rewirements)
   │   • breathing_478 (/breathing, módulo mentiras)
   │   • character_strengths (/strengths, módulo rewirements)
   │
   ├─► Checagem 2: prepare_class_encounter(_class_id, _practice_key, ...)
   │               (can_access_pedagogical_class(_class_id) = true -> cria 'draft')
   ▼
[Disponibiliza Prática para a Turma + Conduz em 5 Passos no Celular]
   │   (1. Abertura -> 2. Orientação -> 3. Realização -> 4. Reflexão opcional -> 5. Próximo passo)
   │
   ├─► Checagem 3: transition_class_encounter_status(_encounter_id, 'open')
   │               (valida transição draft -> open e unicidade de encontro aberto por turma)
   ▼
[Aluno Autorizado da Turma] (/alunos -> /gratitude | /breathing | /strengths)
   │
   ├─► Checagem 4: get_my_active_class_encounters()
   │               (filtra membership 'student' ativa na turma + org/escola/turma ativas
   │                + has_valid_guardian_consent(_uid): birth_date preenchida e consentimento válido na policy ativa se < 18 anos)
   │
   ├─► Checagem 5: Realização concreta da prática (Cenário G: apenas abrir a página NÃO conclui)
   │               -> complete_class_encounter_practice(_encounter_id, _activity_type, _module_id)
   │               -> UNIQUE (encounter_id, student_user_id) garante idempotência (Cenário F)
   │               -> ZERO envio de texto livre, diário ou humor para tabelas institucionais (Cenário H)
   ▼
[Educador e Direção Acompanham Participação Agregada e Próximo Passo]
   │
   └─► Checagem 6: get_school_pedagogical_overview(_school_id)
                   • Se eligible_students < 5 (metric_minimum_group_size()):
                     suppressed = true, completed_students = null, participation_rate_pct = null
                     (Cenário I: null NUNCA é convertido em 0)
                   • Se eligible_students >= 5:
                     exibe completed_students, taxa (%) e próximo passo determinístico (Cenários J e K)
```

---

## 5. Arquivos Criados e Alterados

1. **Banco de Dados e Tipos**:
   - `supabase/migrations/20261110120000_onda2_pedagogical_encounters_and_class_journey.sql` *(Migration #53 incremental, forward-only)*
   - `supabase/migrations/20261110150000_onda2_1_security_and_consent_convergence.sql` *(Migration #54 incremental de convergência para ambientes que já aplicaram a #53 inicial, garantindo paridade 1:1 com clean install)*
   - `docs/security-invariants-runbook.md` *(registro das migrations #53 e #54 e nota de auditoria atualizada)*
   - `src/integrations/supabase/types.ts` *(tabelas `class_encounters`, `class_encounter_participations` e 6 RPCs sincronizadas no formato do Supabase CLI `2.115.0`)*
2. **Domínio, Hooks e Componentes da Jornada Pedagógica**:
   - `src/lib/pedagogical-cycle.ts`
   - `src/lib/institutional-query-keys.ts`
   - `src/hooks/usePedagogicalCycle.ts` *(com descarte determinístico de respostas fora de ordem ao trocar de tenant/escola)*
   - `src/components/pedagogical/PedagogicalCycleSection.tsx` *(com navegação por teclado `ArrowRight`/`ArrowLeft`/`Home`/`End` no roteiro móvel de 5 passos)*
   - `src/components/pedagogical/StudentClassEncounterBanner.tsx`
3. **Integração nas Páginas Reais do Produto**:
   - `src/pages/AdminPage.tsx` (`/professores`)
   - `src/pages/SchoolDashboardPage.tsx` (`/escola/:schoolId`)
   - `src/pages/DashboardPage.tsx` (`/alunos`)
   - `src/pages/GratitudePage.tsx` (`/gratitude`)
   - `src/pages/BreathingPage.tsx` (`/breathing`)
   - `src/pages/SignatureStrengthsPage.tsx` (`/strengths`)
4. **Testes, Compatibilidade Zod 4 + RHF e CI**:
   - `src/lib/zod-rhf-compatibility.test.tsx` *(compatibilidade comportamental `zod@4.6.7` + `@hookform/resolvers@5.9.2` + `react-hook-form@7.91.0`)*
   - `src/lib/onda2-pedagogical-cycle-runtime-contract.test.ts` *(5 blocos de contratos PostgreSQL reais cobrindo Cenários A–K e convergência Onda 2.1)*
   - `src/lib/pedagogical-cycle.test.ts` *(testes unitários e invariantes estáticos das migrations #53 e #54)*
   - `src/components/pedagogical/PedagogicalCycleSection.test.tsx` *(testes de componentes para educador, direção, estudante, supressão `< 5`, erro e roteiro móvel/teclado)*
   - `.github/workflows/quality-gate.yml` *(inclusão de `src/lib/onda2-pedagogical-cycle-runtime-contract.test.ts` no job `runtime-db` com piso de 184 contratos)*

---

## 6. Matriz de Maturidade (0 a 5) e Próximo Ciclo

| Perspectiva | Nota (0–5) *(estimativa de julgamento)* | Justificativa Concreta |
| :--- | :---: | :--- |
| **1. Engenharia de Software** | **4,8 / 5** | Ciclo vertical completo conectado às rotas reais (`/professores`, `/escola/:schoolId`, `/alunos`, `/gratitude`, `/breathing`, `/strengths`), compatibilidade real `zod@4.6.7` + `@hookform/resolvers@5.9.2` + `react-hook-form@7.91.0`, descarte de respostas fora de ordem e idempotência no banco. |
| **2. Segurança e Controle de Acesso** | **4,9 / 5** | Tabelas `class_encounters` e `class_encounter_participations` com RLS + `REVOKE ALL`; 6 RPCs `SECURITY DEFINER` com `SET search_path = public`; trigger `trg_prevent_client_platform_admin_escalation` exigindo identidade de serviço explícita (`postgres`/`supabase_admin`/`service_role`) em `INSERT`/`UPDATE`/`DELETE`. |
| **3. Dados, Privacidade e LGPD** | **4,9 / 5** | Zero colunas de texto livre/humor nas tabelas institucionais; `metric_minimum_group_size() = 5` com supressão complementar tanto em `eligible_students` quanto em `completed_students`; `null` preservado na UI sem conversão para `0`. |
| **4. Design Instrucional** | **4,7 / 5** | Três práticas científicas do currículo conectadas a objetivos claros, roteiro de condução em 5 passos para sala de aula e critério observável de conclusão apenas após realização real. |
| **5. Acessibilidade e Experiência Mobile** | **4,8 / 5** | Alvos de toque `min-h-11` (44px), navegação passo a passo em coluna única no celular e por teclado (`ArrowRight`/`ArrowLeft`/`Home`/`End`), estados vazios/erro/suprimido explícitos e `aria-selected` / `aria-controls` / `role="tabpanel"`. |
| **6. Inteligência Artificial Responsável** | **4,8 / 5** | Recomendação de próximo passo 100% determinística baseada em regras auditáveis; em `/strengths`, opção explícita de conclusão sem IA garante que o ciclo pedagógico nunca bloqueie por indisponibilidade ou cota de IA. |
| **7. Operação SaaS e Governança de CI** | **4,8 / 5** | Migrations #53 e #54 garantem convergência entre instalação limpa e upgrade incremental; `npm ci` limpo reproduzível; `0 critical` e `0 high` em prod e dev; suíte `runtime-db` expandida para 184 contratos no workflow `Quality Gate`. |

### Pendências e Próximo Ciclo Recomendado
1. **Confirmação no GitHub Actions (`Quality Gate`)**: após sincronizar a branch com `minhafelicidadebr/Minha-Felicidade---aiStudio---nov2026`, confirmar a execução verde dos jobs `quality` (incluindo `npm run security:gate` com `.git`) e `runtime-db` (184 contratos PostgreSQL reais contra container Supabase efêmero).
2. **Onda 3 (Planejamento Futuro)**: histórico longitudinal de múltiplos encontros por turma ao longo do bimestre e exportação de relatório pedagógico agregado por escola respeitando `minimum_group_size = 5`.

