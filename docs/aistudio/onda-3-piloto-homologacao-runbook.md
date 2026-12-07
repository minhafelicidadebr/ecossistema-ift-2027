# Runbook do Piloto Escolar — Onda 3 (Homologação Integrada)

Este runbook descreve os passos curtos e reproduzíveis para operar e homologar um piloto escolar fim a fim no **Minha Felicidade** (`minhafelicidadebr/Minha-Felicidade---aiStudio---nov2026`).

---

## 1. Modelo Comercial Real do Piloto

- **Modalidade contratual implementada:** **Cobrança única por ciclo contratado (`monthly` = 30 dias ou `yearly` = 365 dias) com renovação manual**. Não há cobrança recorrente automática (`preapproval`) ativa nesta fase.
- **Política de preço ativa no checkout (`mp-create-preference`):** `calculateSchoolPricing(seats, billingCycle)` em `src/lib/school-pricing.ts` (desconto progressivo de volume até 30% + desconto anual cumulativo de 25% no ciclo anual; mínimo de 30 licenças no plano escolar). As funções `calculateFloorProtectedSchoolPricing` e `calculateProgressiveSchoolPricing` existem apenas para simulação de cenários e não são invocadas pela Edge Function de checkout.
- **Variáveis de ambiente das Edge Functions (`supabase/functions/*`):**
  - `MERCADO_PAGO_ACCESS_TOKEN` e `MERCADO_PAGO_WEBHOOK_SECRET` (`mp-create-preference`, `mp-webhook`)
  - `RESEND_API_KEY`, `NOTIFICATIONS_TRIGGER_SECRET`, `NOTIFICATION_FROM_EMAIL` e `PUBLIC_SITE_URL` (`process-notifications`)
  - `LIFECYCLE_TRIGGER_SECRET` (`subscription-lifecycle`)

---

## 2. Roteiro Reproduzível do Piloto (7 Passos)

### Passo 1 — Criar ou ativar a organização escolar
1. Acesse `/org` autenticado com a conta do gestor (`org_admin`).
2. Na **Central de Implantação da Rede**:
   - Se o pagamento escolar foi aprovado com o **mesmo e-mail confirmado** do login: clique em **Verificar pagamento aprovado** (`claim_escolar_subscription`).
   - Se o pagamento foi realizado com **outro e-mail**: clique em **Usar código de ativação** e informe o `claim_token` (`claim_escolar_with_token`).
   - Se a assinatura ficar em `association_pending` (`organization_id IS NULL`): clique em **Vincular assinatura a esta rede** para associar explicitamente as vagas contratadas à organização ativa.

### Passo 2 — Cadastrar escola e turmas
1. Na Etapa 2 da Central de Implantação (`/org`), clique em **Cadastrar primeira escola** e informe nome e município.
2. No cartão da escola criada, clique em **+ Turma** (ou **Criar primeira turma** na Central) e cadastre as turmas do piloto (ex.: `9º Ano A`, `1º EM B`).

### Passo 3 — Convidar educador, coordenação e estudantes com escopo
1. Em `/org`, clique em **Convidar** (ou nos atalhos da Central de Implantação).
2. Informe o e-mail, selecione o **Papel institucional** (`Educador(a)`, `Coord. Escola` ou `Estudante`), selecione a **Escola vinculada** e a **Turma vinculada** e clique em **Enviar**.
3. Acompanhe o painel **Acompanhamento de Convites até a Entrada** na Central de Implantação:
   - `Convite criado` -> `Comunicação enfileirada` -> `Envio aceito pelo provedor` (distinto de `Entrega confirmada`) -> `Convite aceito`.
   - Em caso de `Falha recuperável` ou `Convite expirado`, clique em **Recuperar envio** / **Reemitir convite** (preserva `role`, `school_id`, `class_id` e respeita o limite de vagas).

### Passo 4 — Aceite e verificação de consentimento (`< 18` anos)
1. O convidado acessa `/convite?token=<uuid>` autenticado com o mesmo e-mail convidado (`accept_invitation`).
2. Para estudantes **menores de 18 anos** (ou com `birth_date IS NULL`):
   - Se `birth_date` estiver ausente, o guard redireciona para `/completar-cadastro` (`set_my_birth_date`).
   - Enquanto menor de 18 anos sem consentimento ativo na versão de política `'2026.2'`, tanto o roteador cliente (`RequireGuardianConsent`) quanto as RPCs de banco (`get_my_active_class_encounters` e `complete_class_encounter_practice`, via `has_valid_guardian_consent`) bloqueiam o acesso e direcionam para `/consentimento-responsavel`.

### Passo 5 — Preparar e abrir o encontro pedagógico
1. O educador autorizado (`educator`, `school_admin` ou `org_admin` da escola) acessa `/escola/:schoolId`.
2. Na seção **Jornada Pedagógica das Turmas**, seleciona sua turma, escolhe uma prática do catálogo (`Três Coisas Boas — Gratidão`, `Respiração Guiada 4-7-8` ou `Forças de Caráter em Ação`) e clica em **Preparar encontro (rascunho)** (`prepare_class_encounter`).
3. No momento da aula, clica em **Abrir encontro para a turma** (`transition_class_encounter_status` -> `'open'`).

### Passo 6 — Realizar a atividade pelo estudante
1. O estudante ativo da turma (maior de 18 anos ou menor de 18 com consentimento parental válido) acessa `/dashboard`.
2. No cartão **Atividade da Sua Turma**, clica em **Iniciar prática da turma** (`/gratitude?encounterId=...`, `/breathing?encounterId=...` ou `/strengths?encounterId=...`).
3. Conclui o exercício real. Apenas o evento de conclusão (`complete_class_encounter_practice`) é registrado para a escola — **nenhum texto pessoal do diário ou registro emocional individual é enviado ou exposto ao painel escolar**.

### Passo 7 — Acompanhar adesão agregada e próximo passo da escola
1. Educador, coordenação (`school_admin`) ou direção (`org_admin`) atualizam `/escola/:schoolId` (`get_school_pedagogical_overview`).
2. O painel exibe o status do encontro, o próximo passo recomendado da escola e a participação agregada:
   - Se a turma/escola tiver **menos de 5 estudantes elegíveis ou menos de 5 conclusões** (`1..4`), os números permanecem ocultos sob **Proteção de Privacidade (`k-anonimato`, mín. 5)**, com supressão complementar entre turmas quando apenas 1 turma está suprimida.
   - A partir de **5 estudantes elegíveis e 5 conclusões**, a contagem e a taxa agregada são divulgadas.

---

## 3. Comandos de Verificação Técnica

```bash
# Gates locais reproduzíveis sem segredos externos:
npm run audit:security
npm run typecheck
npm run lint
npm run test
npm run build

# Em ambiente com checkout Git e Docker (CI / quality-gate.yml):
npm run security:gate
npx vitest run \
  src/lib/rpc-runtime-contract.test.ts \
  src/lib/privacy-runtime-contract.test.ts \
  src/lib/server-analytics-runtime-contract.test.ts \
  src/lib/archive-runtime-contract.test.ts \
  src/lib/input-integrity-runtime-contract.test.ts \
  src/lib/guardian-consent-runtime-contract.test.ts \
  src/lib/notification-outbox-runtime-contract.test.ts \
  src/lib/c2-org-subscription-seats-runtime-contract.test.ts \
  src/lib/onda2-pedagogical-cycle-runtime-contract.test.ts
```
