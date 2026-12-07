-- ═══════════════════════════════════════════════════════════════════════════════
-- ONDA 2 — JORNADA PEDAGÓGICA DO EDUCADOR, DA TURMA E DA DIREÇÃO
--
-- Entrega o primeiro ciclo pedagógico institucional completo:
--   Educador autorizado seleciona turma -> prepara encontro com prática aprovada
--   -> abre encontro para a turma -> estudante autorizado realiza a prática real
--   -> participação é registrada de forma idempotente e sem conteúdo pessoal ->
--   educador e direção acompanham adesão agregada sob limiar k-anon (N >= 5) e
--   próximo passo contextual da escola.
--
-- Forward-only, idempotente, sem editar migrations históricas.
-- ═══════════════════════════════════════════════════════════════════════════════

DO $precheck$
BEGIN
  IF to_regclass('public.organizations') IS NULL
     OR to_regclass('public.schools') IS NULL
     OR to_regclass('public.classes') IS NULL
     OR to_regclass('public.institutional_memberships') IS NULL
     OR to_regclass('public.organization_subscriptions') IS NULL
     OR to_regclass('public.user_progress') IS NULL
     OR to_regclass('public.engagement_events') IS NULL
     OR to_regclass('public.data_access_logs') IS NULL THEN
    RAISE EXCEPTION 'ONDA 2: precondition failed — required institutional or progress tables missing.';
  END IF;

  IF to_regprocedure('public.metric_minimum_group_size()') IS NULL
     OR to_regprocedure('public.can_read_school(uuid)') IS NULL
     OR to_regprocedure('public.get_my_guardian_consent_status()') IS NULL
     OR to_regprocedure('public.has_valid_guardian_consent(uuid)') IS NULL THEN
    RAISE EXCEPTION 'ONDA 2: precondition failed — required security/privacy helpers missing.';
  END IF;
END;
$precheck$;

-- ═══════════════════════════════════════════════════════════════════════════════
-- 1. PONTE DE MENOR PRIVILÉGIO EM get_my_profile() E GUARDA ANTI-ESCALONAMENTO
--   • Mapeia APENAS 'educator' -> 'teacher' e 'student' -> 'student' a partir de
--     institutional_memberships ativas com ancestrais ativos (organização, escola
--     e turma, quando vinculadas).
--   • NÃO mapeia 'school_admin', 'org_admin' nem 'platform_admin' para 'manager':
--     no cliente, 'manager' resolve para 'org_admin' (precedência acima de
--     'school_admin'), o que escalaria coordenação escolar para gestão de rede e
--     desviaria platform_admin para /org (violando §D3). As rotas institucionais
--     (/admin, /org, /escola/:schoolId) já usam RequireInstitutionalRole.
--   • Impede que sessões autenticadas se auto-atribuam ou alterem 'platform_admin'
--     diretamente em public.institutional_memberships.
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION public.get_my_profile()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _result jsonb;
  _roles jsonb;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;

  SELECT COALESCE(jsonb_agg(r.role_name ORDER BY r.role_name), '[]'::jsonb)
  INTO _roles
  FROM (
    SELECT ur.role::text AS role_name
    FROM public.user_roles ur
    WHERE ur.user_id = _uid
    UNION
    SELECT CASE im.role
      WHEN 'educator' THEN 'teacher'
      WHEN 'student' THEN 'student'
      ELSE NULL
    END AS role_name
    FROM public.institutional_memberships im
    JOIN public.organizations o ON o.id = im.organization_id
    WHERE im.user_id = _uid
      AND im.status = 'active'
      AND o.status = 'active'
      AND (
        im.school_id IS NULL
        OR EXISTS (
          SELECT 1
          FROM public.schools s
          WHERE s.id = im.school_id
            AND s.organization_id = o.id
            AND s.status = 'active'
        )
      )
      AND (
        im.class_id IS NULL
        OR EXISTS (
          SELECT 1
          FROM public.classes c
          JOIN public.schools cs ON cs.id = c.school_id
          WHERE c.id = im.class_id
            AND cs.organization_id = o.id
            AND c.status = 'active'
            AND cs.status = 'active'
            AND (im.school_id IS NULL OR c.school_id = im.school_id)
        )
      )
  ) r
  WHERE r.role_name IS NOT NULL;

  SELECT jsonb_build_object(
    'profile', to_jsonb(p),
    'roles', _roles
  )
  INTO _result
  FROM public.profiles p
  WHERE p.user_id = _uid;

  INSERT INTO public.data_access_logs (actor_user_id, action, resource, purpose, scope, row_count)
  VALUES (_uid, 'READ', 'profiles', 'self_profile', jsonb_build_object('scope_type', 'self'), 1);

  RETURN COALESCE(_result, jsonb_build_object('profile', NULL, 'roles', _roles));
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_my_profile() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_my_profile() TO authenticated;

-- Impede escalonamento de privilégio de org_admin para platform_admin via escrita
-- direta em institutional_memberships por sessão autenticada (PostgREST).
CREATE OR REPLACE FUNCTION public.enforce_no_client_platform_admin_mutation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  _raw_jwt_claims text := NULLIF(btrim(COALESCE(current_setting('request.jwt.claims', true), '')), '');
  _raw_jwt_role text := NULLIF(btrim(COALESCE(current_setting('request.jwt.claim.role', true), '')), '');
  _jwt_role text := COALESCE(
    _raw_jwt_role,
    CASE
      WHEN _raw_jwt_claims IS NOT NULL THEN NULLIF(btrim(COALESCE((_raw_jwt_claims::jsonb ->> 'role'), '')), '')
      ELSE NULL
    END
  );
  _has_jwt_context boolean := (_raw_jwt_claims IS NOT NULL OR _raw_jwt_role IS NOT NULL);
  _is_trusted_service boolean := (
    auth.uid() IS NULL
    AND current_user IN ('postgres', 'supabase_admin', 'service_role')
    AND (
      (
        NOT _has_jwt_context
        AND session_user IN ('postgres', 'supabase_admin', 'service_role')
      )
      OR (
        _has_jwt_context
        AND _jwt_role = 'service_role'
        AND session_user IN ('postgres', 'supabase_admin', 'service_role', 'authenticator')
      )
    )
  );
BEGIN
  IF NOT _is_trusted_service THEN
    IF TG_OP = 'INSERT' AND NEW.role = 'platform_admin' THEN
      RAISE EXCEPTION 'Platform admin role cannot be assigned by client sessions'
        USING ERRCODE = '42501';
    END IF;
    IF TG_OP = 'UPDATE' AND (OLD.role = 'platform_admin' OR NEW.role = 'platform_admin') THEN
      RAISE EXCEPTION 'Platform admin membership cannot be modified by client sessions'
        USING ERRCODE = '42501';
    END IF;
    IF TG_OP = 'DELETE' AND OLD.role = 'platform_admin' THEN
      RAISE EXCEPTION 'Platform admin membership cannot be modified by client sessions'
        USING ERRCODE = '42501';
    END IF;
  END IF;

  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.enforce_no_client_platform_admin_mutation() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_prevent_client_platform_admin_escalation ON public.institutional_memberships;
CREATE TRIGGER trg_prevent_client_platform_admin_escalation
  BEFORE INSERT OR UPDATE OR DELETE ON public.institutional_memberships
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_no_client_platform_admin_mutation();

DROP POLICY IF EXISTS "Org admin can manage memberships" ON public.institutional_memberships;
DROP POLICY IF EXISTS "Org admin can insert tenant memberships" ON public.institutional_memberships;
DROP POLICY IF EXISTS "Org admin can update tenant memberships" ON public.institutional_memberships;
DROP POLICY IF EXISTS "Org admin can delete tenant memberships" ON public.institutional_memberships;

CREATE POLICY "Org admin can insert tenant memberships"
  ON public.institutional_memberships FOR INSERT TO authenticated
  WITH CHECK (
    public.is_org_admin(organization_id)
    AND role <> 'platform_admin'
    AND (
      school_id IS NULL
      OR EXISTS (
        SELECT 1
        FROM public.schools s
        WHERE s.id = institutional_memberships.school_id
          AND s.organization_id = institutional_memberships.organization_id
      )
    )
    AND (
      class_id IS NULL
      OR EXISTS (
        SELECT 1
        FROM public.classes c
        JOIN public.schools s ON s.id = c.school_id
        WHERE c.id = institutional_memberships.class_id
          AND s.organization_id = institutional_memberships.organization_id
          AND (institutional_memberships.school_id IS NULL OR c.school_id = institutional_memberships.school_id)
      )
    )
  );

CREATE POLICY "Org admin can update tenant memberships"
  ON public.institutional_memberships FOR UPDATE TO authenticated
  USING (public.is_org_admin(organization_id))
  WITH CHECK (
    public.is_org_admin(organization_id)
    AND role <> 'platform_admin'
    AND (
      school_id IS NULL
      OR EXISTS (
        SELECT 1
        FROM public.schools s
        WHERE s.id = institutional_memberships.school_id
          AND s.organization_id = institutional_memberships.organization_id
      )
    )
    AND (
      class_id IS NULL
      OR EXISTS (
        SELECT 1
        FROM public.classes c
        JOIN public.schools s ON s.id = c.school_id
        WHERE c.id = institutional_memberships.class_id
          AND s.organization_id = institutional_memberships.organization_id
          AND (institutional_memberships.school_id IS NULL OR c.school_id = institutional_memberships.school_id)
      )
    )
  );

CREATE POLICY "Org admin can delete tenant memberships"
  ON public.institutional_memberships FOR DELETE TO authenticated
  USING (public.is_org_admin(organization_id));

-- ═══════════════════════════════════════════════════════════════════════════════
-- 2. TABELAS DE ENCONTROS PEDAGÓGICOS E PARTICIPAÇÃO (SEM CONTEÚDO PESSOAL)
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.class_encounters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  school_id uuid NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  class_id uuid NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  practice_key text NOT NULL CHECK (practice_key IN ('gratitude_3_good_things', 'breathing_478', 'character_strengths')),
  module_id text NOT NULL,
  activity_type text NOT NULL CHECK (activity_type IN ('gratitude', 'breathing', 'strengths')),
  title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 3 AND 160),
  objective text NOT NULL CHECK (char_length(trim(objective)) BETWEEN 3 AND 400),
  duration_minutes integer NOT NULL DEFAULT 15 CHECK (duration_minutes BETWEEN 5 AND 90),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'open', 'closed', 'canceled')),
  created_by uuid NOT NULL,
  opened_at timestamptz,
  closed_at timestamptz,
  canceled_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- No máximo 1 encontro aberto simultaneamente por turma para evitar ambiguidade na tela do aluno
CREATE UNIQUE INDEX IF NOT EXISTS class_encounters_one_open_per_class_idx
  ON public.class_encounters (class_id)
  WHERE status = 'open';

CREATE INDEX IF NOT EXISTS class_encounters_school_status_idx
  ON public.class_encounters (school_id, status, updated_at DESC);

ALTER TABLE public.class_encounters ENABLE ROW LEVEL SECURITY;

-- Participação no encontro: armazena APENAS metadados operacionais de conclusão.
-- NUNCA armazena texto de diário, emoção individual ou conversa com IA.
CREATE TABLE IF NOT EXISTS public.class_encounter_participations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  encounter_id uuid NOT NULL REFERENCES public.class_encounters(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  school_id uuid NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  class_id uuid NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  student_user_id uuid NOT NULL,
  activity_type text NOT NULL CHECK (activity_type IN ('gratitude', 'breathing', 'strengths')),
  completed_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (encounter_id, student_user_id)
);

CREATE INDEX IF NOT EXISTS class_encounter_participations_encounter_idx
  ON public.class_encounter_participations (encounter_id);

CREATE INDEX IF NOT EXISTS class_encounter_participations_class_idx
  ON public.class_encounter_participations (class_id, completed_at DESC);

ALTER TABLE public.class_encounter_participations ENABLE ROW LEVEL SECURITY;

-- Menor privilégio: nenhum SELECT/INSERT/UPDATE/DELETE direto por anon ou authenticated.
-- Toda escrita e leitura passa pelas RPCs SECURITY DEFINER auditadas e com k-anon.
REVOKE ALL ON TABLE public.class_encounters FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.class_encounter_participations FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.class_encounters TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.class_encounter_participations TO service_role;

-- ═══════════════════════════════════════════════════════════════════════════════
-- 3. HELPER DE ESCOPO DE TURMA PARA EDUCADOR E GESTÃO ESCOLAR
-- Regras:
--   • Turma, escola e organização precisam estar 'active'.
--   • platform_admin: qualquer turma ativa.
--   • org_admin: qualquer turma ativa da sua organização ativa.
--   • school_admin: somente turmas da escola vinculada (m.school_id = s.id).
--   • educator:
--       - se m.class_id IS NOT NULL -> somente a turma vinculada (m.class_id = c.id);
--       - se m.class_id IS NULL e m.school_id IS NOT NULL -> turmas da escola vinculada;
--       - se m.class_id IS NULL e m.school_id IS NULL -> turmas da organização vinculada.
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION public.can_access_pedagogical_class(_class_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.classes c
    JOIN public.schools s ON s.id = c.school_id
    JOIN public.organizations o ON o.id = s.organization_id
    JOIN public.institutional_memberships m ON m.user_id = auth.uid()
    JOIN public.organizations mo ON mo.id = m.organization_id
    WHERE c.id = _class_id
      AND c.status = 'active'
      AND s.status = 'active'
      AND o.status = 'active'
      AND m.status = 'active'
      AND mo.status = 'active'
      AND (
        m.role = 'platform_admin'
        OR (m.role = 'org_admin' AND m.organization_id = o.id)
        OR (
          m.role = 'school_admin'
          AND m.organization_id = o.id
          AND m.school_id IS NOT NULL
          AND m.school_id = s.id
        )
        OR (
          m.role = 'educator'
          AND m.organization_id = o.id
          AND (
            (m.class_id IS NOT NULL AND m.class_id = c.id AND (m.school_id IS NULL OR m.school_id = s.id))
            OR (m.class_id IS NULL AND m.school_id IS NOT NULL AND m.school_id = s.id)
            OR (m.class_id IS NULL AND m.school_id IS NULL)
          )
        )
      )
  );
$$;

REVOKE EXECUTE ON FUNCTION public.can_access_pedagogical_class(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.can_access_pedagogical_class(uuid) TO authenticated, service_role;

-- ═══════════════════════════════════════════════════════════════════════════════
-- 4. PREPARAÇÃO DE ENCONTRO DA TURMA (prepare_class_encounter)
-- Escrita estritamente vinculada ao tenant da turma (m.organization_id = o.id):
-- apenas org_admin, school_admin e educator do próprio tenant mutam encontros;
-- platform_admin mantém apenas leitura agregada operacional (read-only).
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION public.prepare_class_encounter(
  _class_id uuid,
  _practice_key text,
  _title text DEFAULT NULL,
  _objective text DEFAULT NULL,
  _duration_minutes integer DEFAULT 15
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _class record;
  _module_id text;
  _activity_type text;
  _default_title text;
  _default_objective text;
  _final_title text;
  _final_objective text;
  _final_duration integer := COALESCE(_duration_minutes, 15);
  _encounter_id uuid;
  _reused_draft boolean := false;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;

  IF _class_id IS NULL
     OR NOT public.can_access_pedagogical_class(_class_id)
     OR NOT EXISTS (
       SELECT 1
       FROM public.classes c
       JOIN public.schools s ON s.id = c.school_id
       JOIN public.organizations o ON o.id = s.organization_id
       JOIN public.institutional_memberships m
         ON m.user_id = _uid AND m.organization_id = o.id
       WHERE c.id = _class_id
         AND c.status = 'active'
         AND s.status = 'active'
         AND o.status = 'active'
         AND m.status = 'active'
         AND (
           m.role = 'org_admin'
           OR (m.role = 'school_admin' AND m.school_id IS NOT NULL AND m.school_id = s.id)
           OR (
             m.role = 'educator'
             AND (
               (m.class_id IS NOT NULL AND m.class_id = c.id AND (m.school_id IS NULL OR m.school_id = s.id))
               OR (m.class_id IS NULL AND m.school_id IS NOT NULL AND m.school_id = s.id)
               OR (m.class_id IS NULL AND m.school_id IS NULL)
             )
           )
         )
     ) THEN
    RAISE EXCEPTION 'Class not available for this account' USING ERRCODE = '42501';
  END IF;

  CASE _practice_key
    WHEN 'gratitude_3_good_things' THEN
      _module_id := 'rewirements';
      _activity_type := 'gratitude';
      _default_title := 'Diário de Gratidão: 3 Coisas Boas';
      _default_objective := 'Reconhecer acontecimentos cotidianos positivos e fortalecer a atenção ao que funciona bem.';
    WHEN 'breathing_478' THEN
      _module_id := 'mentiras';
      _activity_type := 'breathing';
      _default_title := 'Respiração Consciente 4-7-8';
      _default_objective := 'Regular a ativação fisiológica e treinar foco calmo antes ou durante momentos de pressão.';
    WHEN 'character_strengths' THEN
      _module_id := 'forcas';
      _activity_type := 'strengths';
      _default_title := 'Forças de Caráter na Prática';
      _default_objective := 'Identificar forças pessoais de caráter e aplicá-las em situações reais de convivência escolar.';
    ELSE
      RAISE EXCEPTION 'Invalid practice_key: expected gratitude_3_good_things, breathing_478 or character_strengths'
        USING ERRCODE = '22023';
  END CASE;

  IF _final_duration < 5 OR _final_duration > 90 THEN
    RAISE EXCEPTION 'Duration must be between 5 and 90 minutes' USING ERRCODE = '22023';
  END IF;

  _final_title := COALESCE(NULLIF(trim(_title), ''), _default_title);
  _final_objective := COALESCE(NULLIF(trim(_objective), ''), _default_objective);

  IF char_length(_final_title) < 3 OR char_length(_final_title) > 160 THEN
    RAISE EXCEPTION 'Encounter title must be between 3 and 160 characters' USING ERRCODE = '22023';
  END IF;

  IF char_length(_final_objective) < 3 OR char_length(_final_objective) > 400 THEN
    RAISE EXCEPTION 'Encounter objective must be between 3 and 400 characters' USING ERRCODE = '22023';
  END IF;

  SELECT c.id AS class_id, c.school_id, s.organization_id
  INTO _class
  FROM public.classes c
  JOIN public.schools s ON s.id = c.school_id
  JOIN public.organizations o ON o.id = s.organization_id
  WHERE c.id = _class_id
    AND c.status = 'active'
    AND s.status = 'active'
    AND o.status = 'active'
  FOR UPDATE OF c;

  IF _class.class_id IS NULL THEN
    RAISE EXCEPTION 'Class not available for this account' USING ERRCODE = '42501';
  END IF;

  -- Idempotência: se já houver rascunho ('draft') na turma, atualiza o rascunho atual
  SELECT e.id INTO _encounter_id
  FROM public.class_encounters e
  WHERE e.class_id = _class_id
    AND e.status = 'draft'
  ORDER BY e.updated_at DESC, e.id DESC
  LIMIT 1
  FOR UPDATE;

  IF _encounter_id IS NOT NULL THEN
    UPDATE public.class_encounters
    SET practice_key = _practice_key,
        module_id = _module_id,
        activity_type = _activity_type,
        title = _final_title,
        objective = _final_objective,
        duration_minutes = _final_duration,
        updated_at = now()
    WHERE id = _encounter_id;
    _reused_draft := true;
  ELSE
    INSERT INTO public.class_encounters (
      organization_id,
      school_id,
      class_id,
      practice_key,
      module_id,
      activity_type,
      title,
      objective,
      duration_minutes,
      status,
      created_by
    )
    VALUES (
      _class.organization_id,
      _class.school_id,
      _class.class_id,
      _practice_key,
      _module_id,
      _activity_type,
      _final_title,
      _final_objective,
      _final_duration,
      'draft',
      _uid
    )
    RETURNING id INTO _encounter_id;
  END IF;

  INSERT INTO public.data_access_logs (actor_user_id, action, resource, purpose, scope, row_count)
  VALUES (
    _uid,
    CASE WHEN _reused_draft THEN 'UPDATE' ELSE 'INSERT' END,
    'class_encounters',
    'prepare_class_encounter',
    jsonb_build_object(
      'scope_type', 'class',
      'organization_id', _class.organization_id,
      'school_id', _class.school_id,
      'class_id', _class.class_id,
      'encounter_id', _encounter_id,
      'practice_key', _practice_key
    ),
    1
  );

  RETURN jsonb_build_object(
    'encounter_id', _encounter_id,
    'organization_id', _class.organization_id,
    'school_id', _class.school_id,
    'class_id', _class.class_id,
    'practice_key', _practice_key,
    'module_id', _module_id,
    'activity_type', _activity_type,
    'title', _final_title,
    'objective', _final_objective,
    'duration_minutes', _final_duration,
    'status', 'draft',
    'reused_draft', _reused_draft
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.prepare_class_encounter(uuid, text, text, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.prepare_class_encounter(uuid, text, text, text, integer) TO authenticated;

-- ═══════════════════════════════════════════════════════════════════════════════
-- 5. TRANSIÇÃO DE ESTADO DO ENCONTRO (transition_class_encounter_status)
-- Estados válidos:
--   • draft -> open | canceled
--   • open  -> closed | canceled
--   • mesmo estado -> no-op idempotente
--   • closed / canceled -> estados terminais (não reabrem)
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION public.transition_class_encounter_status(
  _encounter_id uuid,
  _next_status text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _enc record;
  _now timestamptz := now();
  _prev_status text;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;

  IF _next_status IS NULL OR _next_status NOT IN ('open', 'closed', 'canceled') THEN
    RAISE EXCEPTION 'Invalid target status: expected open, closed or canceled' USING ERRCODE = '22023';
  END IF;

  SELECT e.*
  INTO _enc
  FROM public.class_encounters e
  WHERE e.id = _encounter_id
  FOR UPDATE;

  IF _enc.id IS NULL
     OR NOT public.can_access_pedagogical_class(_enc.class_id)
     OR NOT EXISTS (
       SELECT 1
       FROM public.classes c
       JOIN public.schools s ON s.id = c.school_id
       JOIN public.organizations o ON o.id = s.organization_id
       JOIN public.institutional_memberships m
         ON m.user_id = _uid AND m.organization_id = o.id
       WHERE c.id = _enc.class_id
         AND c.status = 'active'
         AND s.status = 'active'
         AND o.status = 'active'
         AND m.status = 'active'
         AND (
           m.role = 'org_admin'
           OR (m.role = 'school_admin' AND m.school_id IS NOT NULL AND m.school_id = s.id)
           OR (
             m.role = 'educator'
             AND (
               (m.class_id IS NOT NULL AND m.class_id = c.id AND (m.school_id IS NULL OR m.school_id = s.id))
               OR (m.class_id IS NULL AND m.school_id IS NOT NULL AND m.school_id = s.id)
               OR (m.class_id IS NULL AND m.school_id IS NULL)
             )
           )
         )
     ) THEN
    RAISE EXCEPTION 'Encounter not available for this account' USING ERRCODE = '42501';
  END IF;

  _prev_status := _enc.status;

  -- Idempotência: transição para o mesmo estado atual
  IF _prev_status = _next_status THEN
    RETURN jsonb_build_object(
      'encounter_id', _enc.id,
      'class_id', _enc.class_id,
      'school_id', _enc.school_id,
      'organization_id', _enc.organization_id,
      'previous_status', _prev_status,
      'status', _enc.status,
      'opened_at', _enc.opened_at,
      'closed_at', _enc.closed_at,
      'canceled_at', _enc.canceled_at,
      'idempotent', true
    );
  END IF;

  IF _prev_status = 'draft' AND _next_status = 'open' THEN
    IF EXISTS (
      SELECT 1
      FROM public.class_encounters other
      WHERE other.class_id = _enc.class_id
        AND other.status = 'open'
        AND other.id <> _enc.id
    ) THEN
      RAISE EXCEPTION 'Class already has an open encounter; close or cancel it before opening another'
        USING ERRCODE = '22023';
    END IF;

    UPDATE public.class_encounters
    SET status = 'open',
        opened_at = COALESCE(opened_at, _now),
        updated_at = _now
    WHERE id = _enc.id
    RETURNING * INTO _enc;

  ELSIF _prev_status = 'draft' AND _next_status = 'canceled' THEN
    UPDATE public.class_encounters
    SET status = 'canceled',
        canceled_at = COALESCE(canceled_at, _now),
        updated_at = _now
    WHERE id = _enc.id
    RETURNING * INTO _enc;

  ELSIF _prev_status = 'open' AND _next_status = 'closed' THEN
    UPDATE public.class_encounters
    SET status = 'closed',
        closed_at = COALESCE(closed_at, _now),
        updated_at = _now
    WHERE id = _enc.id
    RETURNING * INTO _enc;

  ELSIF _prev_status = 'open' AND _next_status = 'canceled' THEN
    UPDATE public.class_encounters
    SET status = 'canceled',
        canceled_at = COALESCE(canceled_at, _now),
        updated_at = _now
    WHERE id = _enc.id
    RETURNING * INTO _enc;

  ELSE
    RAISE EXCEPTION 'Invalid state transition from % to %', _prev_status, _next_status
      USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.data_access_logs (actor_user_id, action, resource, purpose, scope, row_count)
  VALUES (
    _uid,
    'UPDATE',
    'class_encounters',
    'transition_class_encounter_status',
    jsonb_build_object(
      'scope_type', 'class',
      'organization_id', _enc.organization_id,
      'school_id', _enc.school_id,
      'class_id', _enc.class_id,
      'encounter_id', _enc.id,
      'previous_status', _prev_status,
      'next_status', _enc.status
    ),
    1
  );

  RETURN jsonb_build_object(
    'encounter_id', _enc.id,
    'class_id', _enc.class_id,
    'school_id', _enc.school_id,
    'organization_id', _enc.organization_id,
    'previous_status', _prev_status,
    'status', _enc.status,
    'opened_at', _enc.opened_at,
    'closed_at', _enc.closed_at,
    'canceled_at', _enc.canceled_at,
    'idempotent', false
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.transition_class_encounter_status(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.transition_class_encounter_status(uuid, text) TO authenticated;

-- ═══════════════════════════════════════════════════════════════════════════════
-- 6. LEITURA DOS ENCONTROS ATIVOS PELO ESTUDANTE (get_my_active_class_encounters)
-- Retorna apenas encontros 'open' das turmas em que o estudante autenticado possui
-- vínculo ativo ('student') em organização ativa com contrato institucional ativo
-- (ou organização demonstrativa). Nunca expõe dados de colegas.
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION public.get_my_active_class_encounters()
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _now timestamptz := now();
  _encounters jsonb;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;

  -- Gate server-side canônico fail-closed de idade (< 18 anos) e consentimento parental (TRUST-1.6)
  IF NOT public.has_valid_guardian_consent(_uid) THEN
    RAISE EXCEPTION 'Guardian consent or birth date verification required before accessing class encounters'
      USING ERRCODE = '42501';
  END IF;

  SELECT COALESCE(jsonb_agg(row_to_json(t)::jsonb ORDER BY t.opened_at DESC, t.encounter_id DESC), '[]'::jsonb)
  INTO _encounters
  FROM (
    SELECT DISTINCT ON (e.id)
      e.id AS encounter_id,
      e.organization_id,
      o.name AS organization_name,
      e.school_id,
      s.name AS school_name,
      e.class_id,
      c.name AS class_name,
      e.practice_key,
      e.module_id,
      e.activity_type,
      CASE e.practice_key
        WHEN 'gratitude_3_good_things' THEN '/gratitude'
        WHEN 'breathing_478' THEN '/breathing'
        WHEN 'character_strengths' THEN '/strengths'
        ELSE '/alunos'
      END AS practice_path,
      e.title,
      e.objective,
      e.duration_minutes,
      e.status,
      e.opened_at,
      (p.id IS NOT NULL) AS completed_by_me,
      p.completed_at
    FROM public.institutional_memberships m
    JOIN public.organizations o ON o.id = m.organization_id
    JOIN public.schools s ON s.organization_id = o.id
    JOIN public.classes c ON c.school_id = s.id
    JOIN public.class_encounters e ON e.class_id = c.id
    LEFT JOIN public.class_encounter_participations p
      ON p.encounter_id = e.id AND p.student_user_id = _uid
    WHERE m.user_id = _uid
      AND m.role = 'student'
      AND m.status = 'active'
      AND o.status = 'active'
      AND s.status = 'active'
      AND c.status = 'active'
      AND e.status = 'open'
      AND (
        (m.class_id IS NOT NULL AND m.class_id = c.id)
        OR (m.class_id IS NULL AND m.school_id IS NOT NULL AND m.school_id = s.id)
      )
      AND (
        COALESCE((o.metadata->>'is_demo')::boolean, false) = true
        OR EXISTS (
          SELECT 1
          FROM public.organization_subscriptions os
          WHERE os.organization_id = o.id
            AND os.status IN ('active', 'trialing')
            AND (os.current_period_end IS NULL OR os.current_period_end > _now)
        )
      )
    ORDER BY e.id, e.opened_at DESC
  ) t;

  RETURN jsonb_build_object(
    'encounters', _encounters,
    'generated_at', _now
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_my_active_class_encounters() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_my_active_class_encounters() TO authenticated;

-- ═══════════════════════════════════════════════════════════════════════════════
-- 7. CONCLUSÃO DA PRÁTICA DO ENCONTRO PELO ESTUDANTE (complete_class_encounter_practice)
-- Regras de segurança e privacidade:
--   • Exige autenticação, idade/consentimento parental válidos (fail-closed),
--     membership ativa como 'student' na turma/escola do encontro e contrato
--     institucional ativo na organização.
--   • Exige que a atividade concluída corresponda ao encontro.
--   • Se o encontro já havia sido concluído pelo mesmo estudante, é idempotente
--     (mesmo que o encontro tenha sido encerrado depois).
--   • Registra conclusão em class_encounter_participations, user_progress e
--     engagement_events sem gravar texto de diário ou dado sensível.
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION public.complete_class_encounter_practice(
  _encounter_id uuid,
  _activity_type text DEFAULT NULL,
  _module_id text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _now timestamptz := now();
  _enc record;
  _existing record;
  _participation_id uuid;
  _completed_at timestamptz;
  _xp integer;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;

  IF _encounter_id IS NULL THEN
    RAISE EXCEPTION 'Encounter id is required' USING ERRCODE = '22023';
  END IF;

  -- Gate server-side canônico fail-closed (< 18 anos exige consentimento ativo na policy vigente; birth_date NULL bloqueia)
  IF NOT public.has_valid_guardian_consent(_uid) THEN
    RAISE EXCEPTION 'Guardian consent or birth date verification required before completing class practice'
      USING ERRCODE = '42501';
  END IF;

  SELECT
    e.*,
    o.status AS org_status,
    COALESCE((o.metadata->>'is_demo')::boolean, false) AS is_demo_org,
    s.status AS school_status,
    c.status AS class_status
  INTO _enc
  FROM public.class_encounters e
  JOIN public.organizations o ON o.id = e.organization_id
  JOIN public.schools s ON s.id = e.school_id
  JOIN public.classes c ON c.id = e.class_id
  WHERE e.id = _encounter_id;

  IF _enc.id IS NULL
     OR _enc.org_status <> 'active'
     OR _enc.school_status <> 'active'
     OR _enc.class_status <> 'active' THEN
    RAISE EXCEPTION 'Encounter not available for this student account' USING ERRCODE = '42501';
  END IF;

  -- Verifica membership ativa do estudante na turma (ou escola, quando sem turma específica)
  IF NOT EXISTS (
    SELECT 1
    FROM public.institutional_memberships m
    WHERE m.user_id = _uid
      AND m.organization_id = _enc.organization_id
      AND m.role = 'student'
      AND m.status = 'active'
      AND (
        (m.class_id IS NOT NULL AND m.class_id = _enc.class_id)
        OR (m.class_id IS NULL AND m.school_id IS NOT NULL AND m.school_id = _enc.school_id)
      )
  ) THEN
    RAISE EXCEPTION 'Encounter not available for this student account' USING ERRCODE = '42501';
  END IF;

  -- Verifica entitlement institucional ativo da organização
  IF NOT _enc.is_demo_org AND NOT EXISTS (
    SELECT 1
    FROM public.organization_subscriptions os
    WHERE os.organization_id = _enc.organization_id
      AND os.status IN ('active', 'trialing')
      AND (os.current_period_end IS NULL OR os.current_period_end > _now)
  ) THEN
    RAISE EXCEPTION 'Active institutional subscription is required for class encounters'
      USING ERRCODE = '42501';
  END IF;

  IF _activity_type IS NOT NULL AND _activity_type <> _enc.activity_type THEN
    RAISE EXCEPTION 'Activity type mismatch for this encounter' USING ERRCODE = '22023';
  END IF;

  IF _module_id IS NOT NULL AND _module_id <> _enc.module_id THEN
    RAISE EXCEPTION 'Module mismatch for this encounter' USING ERRCODE = '22023';
  END IF;

  -- Idempotência: se o aluno já concluiu este encontro antes, retorna sucesso sem duplicar
  SELECT id, completed_at
  INTO _existing
  FROM public.class_encounter_participations
  WHERE encounter_id = _enc.id
    AND student_user_id = _uid;

  IF _existing.id IS NOT NULL THEN
    RETURN jsonb_build_object(
      'encounter_id', _enc.id,
      'organization_id', _enc.organization_id,
      'school_id', _enc.school_id,
      'class_id', _enc.class_id,
      'practice_key', _enc.practice_key,
      'activity_type', _enc.activity_type,
      'completed', true,
      'already_completed', true,
      'completed_at', _existing.completed_at
    );
  END IF;

  -- Para nova conclusão, o encontro precisa estar aberto ('open')
  IF _enc.status <> 'open' THEN
    RAISE EXCEPTION 'Encounter is not open for participation (current status: %)', _enc.status
      USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.class_encounter_participations (
    encounter_id,
    organization_id,
    school_id,
    class_id,
    student_user_id,
    activity_type,
    completed_at
  )
  VALUES (
    _enc.id,
    _enc.organization_id,
    _enc.school_id,
    _enc.class_id,
    _uid,
    _enc.activity_type,
    _now
  )
  ON CONFLICT (encounter_id, student_user_id) DO NOTHING
  RETURNING id, completed_at INTO _participation_id, _completed_at;

  IF _participation_id IS NULL THEN
    SELECT id, completed_at
    INTO _existing
    FROM public.class_encounter_participations
    WHERE encounter_id = _enc.id
      AND student_user_id = _uid;

    RETURN jsonb_build_object(
      'encounter_id', _enc.id,
      'organization_id', _enc.organization_id,
      'school_id', _enc.school_id,
      'class_id', _enc.class_id,
      'practice_key', _enc.practice_key,
      'activity_type', _enc.activity_type,
      'completed', true,
      'already_completed', true,
      'completed_at', _existing.completed_at
    );
  END IF;

  _xp := 10;

  -- Registra progresso individual sem conteúdo pessoal (idempotente por activity_id do encontro)
  IF NOT EXISTS (
    SELECT 1
    FROM public.user_progress up
    WHERE up.user_id = _uid
      AND up.activity_id = ('encounter:' || _enc.id::text)
  ) THEN
    INSERT INTO public.user_progress (
      user_id,
      module_id,
      activity_type,
      activity_id,
      xp_earned,
      completed,
      data
    )
    VALUES (
      _uid,
      _enc.module_id,
      _enc.activity_type,
      'encounter:' || _enc.id::text,
      _xp,
      true,
      jsonb_build_object(
        'encounter_id', _enc.id,
        'class_id', _enc.class_id,
        'practice_key', _enc.practice_key
      )
    );
  END IF;

  -- Registra evento de engajamento institucional para alimentar os painéis agregados
  INSERT INTO public.engagement_events (
    user_id,
    organization_id,
    event_type,
    metadata
  )
  VALUES (
    _uid,
    _enc.organization_id,
    'exercise_complete',
    jsonb_build_object(
      'encounter_id', _enc.id::text,
      'class_id', _enc.class_id::text,
      'practice_key', _enc.practice_key,
      'activity_type', _enc.activity_type
    )
  );

  RETURN jsonb_build_object(
    'encounter_id', _enc.id,
    'organization_id', _enc.organization_id,
    'school_id', _enc.school_id,
    'class_id', _enc.class_id,
    'practice_key', _enc.practice_key,
    'activity_type', _enc.activity_type,
    'completed', true,
    'already_completed', false,
    'completed_at', _completed_at
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.complete_class_encounter_practice(uuid, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_class_encounter_practice(uuid, text, text) TO authenticated;

-- ═══════════════════════════════════════════════════════════════════════════════
-- 8. VISÃO PEDAGÓGICA AGREGADA DA ESCOLA E DAS TURMAS (get_school_pedagogical_overview)
--   • Se _school_id for informado, valida escopo na escola (platform_admin,
--     org_admin da rede, school_admin da escola ou educator vinculado à escola/turma).
--   • Se _school_id for NULL, retorna as turmas autorizadas para o chamador
--     (usado em /professores pelo educador).
--   • Aplica metric_minimum_group_size() (N >= 5) nas contagens de elegíveis e de
--     concluintes, nunca expondo números entre 1 e 4 nem nomes/IDs de estudantes.
--   • Calcula recomendação determinística de próximo passo baseada em regras.
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION public.get_school_pedagogical_overview(
  _school_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _min integer := public.metric_minimum_group_size();
  _now timestamptz := now();
  _has_access boolean := false;
  _org_id uuid;
  _school_name text;
  _classes jsonb;
  _total_classes integer := 0;
  _open_encounters integer := 0;
  _draft_encounters integer := 0;
  _closed_encounters integer := 0;
  _classes_with_Insufficient_sample integer := 0;
  _classes_with_suppressed_completed integer := 0;
  _total_eligible_students integer := 0;
  _total_completed_latest integer := 0;
  _school_eligible_group jsonb;
  _school_completed_group jsonb;
  _next_step_code text;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;

  IF _school_id IS NOT NULL THEN
    SELECT EXISTS (
      SELECT 1
      FROM public.schools s
      JOIN public.organizations o ON o.id = s.organization_id
      JOIN public.institutional_memberships m ON m.user_id = _uid
      JOIN public.organizations mo ON mo.id = m.organization_id
      WHERE s.id = _school_id
        AND s.status = 'active'
        AND o.status = 'active'
        AND m.status = 'active'
        AND mo.status = 'active'
        AND (
          m.role = 'platform_admin'
          OR (m.role = 'org_admin' AND m.organization_id = o.id)
          OR (m.role = 'school_admin' AND m.organization_id = o.id AND m.school_id IS NOT NULL AND m.school_id = s.id)
          OR (
            m.role = 'educator'
            AND m.organization_id = o.id
            AND (
              (
                m.class_id IS NOT NULL
                AND EXISTS (
                  SELECT 1 FROM public.classes c
                  WHERE c.id = m.class_id
                    AND c.school_id = s.id
                    AND c.status = 'active'
                    AND (m.school_id IS NULL OR m.school_id = s.id)
                )
              )
              OR (m.class_id IS NULL AND m.school_id IS NOT NULL AND m.school_id = s.id)
              OR (m.class_id IS NULL AND m.school_id IS NULL)
            )
          )
        )
    ) INTO _has_access;

    IF NOT _has_access THEN
      RAISE EXCEPTION 'School not available for this account' USING ERRCODE = '42501';
    END IF;

    SELECT s.organization_id, s.name
    INTO _org_id, _school_name
    FROM public.schools s
    WHERE s.id = _school_id;
  ELSE
    SELECT m.organization_id
    INTO _org_id
    FROM public.institutional_memberships m
    JOIN public.organizations o ON o.id = m.organization_id
    WHERE m.user_id = _uid
      AND m.status = 'active'
      AND o.status = 'active'
      AND m.role IN ('platform_admin', 'org_admin', 'school_admin', 'educator')
      AND (
        m.school_id IS NULL
        OR EXISTS (
          SELECT 1
          FROM public.schools s
          WHERE s.id = m.school_id
            AND s.organization_id = o.id
            AND s.status = 'active'
        )
      )
      AND (
        m.class_id IS NULL
        OR EXISTS (
          SELECT 1
          FROM public.classes c
          JOIN public.schools cs ON cs.id = c.school_id
          WHERE c.id = m.class_id
            AND cs.organization_id = o.id
            AND c.status = 'active'
            AND cs.status = 'active'
            AND (m.school_id IS NULL OR c.school_id = m.school_id)
        )
      )
    ORDER BY m.created_at DESC
    LIMIT 1;

    IF _org_id IS NULL THEN
      RAISE EXCEPTION 'Pedagogical overview requires educator or institutional admin role'
        USING ERRCODE = '42501';
    END IF;
  END IF;

  -- Monta a visão por turma autorizada, aplicando o limiar N >= 5 em cada turma
  SELECT
    COALESCE(jsonb_agg(t.class_payload ORDER BY t.school_name, t.class_name), '[]'::jsonb),
    count(*)::integer,
    count(*) FILTER (WHERE t.latest_status = 'open')::integer,
    count(*) FILTER (WHERE t.latest_status = 'draft')::integer,
    count(*) FILTER (WHERE t.latest_status = 'closed')::integer,
    count(*) FILTER (WHERE t.eligible_students BETWEEN 1 AND (_min - 1))::integer,
    count(*) FILTER (
      WHERE t.latest_status IS NOT NULL
        AND (
          t.completed_students BETWEEN 1 AND (_min - 1)
          OR (t.eligible_students BETWEEN 1 AND (_min - 1) AND t.completed_students > 0)
        )
    )::integer,
    COALESCE(sum(t.eligible_students), 0)::integer,
    COALESCE(sum(t.completed_students), 0)::integer
  INTO
    _classes,
    _total_classes,
    _open_encounters,
    _draft_encounters,
    _closed_encounters,
    _classes_with_Insufficient_sample,
    _classes_with_suppressed_completed,
    _total_eligible_students,
    _total_completed_latest
  FROM (
    SELECT
      c.id AS class_id,
      c.name AS class_name,
      s.id AS school_id,
      s.name AS school_name,
      COALESCE(stu.eligible, 0)::integer AS eligible_students,
      COALESCE(part.completed, 0)::integer AS completed_students,
      enc.status AS latest_status,
      jsonb_build_object(
        'class_id', c.id,
        'class_name', c.name,
        'year', c.year,
        'semester', c.semester,
        'school_id', s.id,
        'school_name', s.name,
        'organization_id', s.organization_id,
        'minimum_group_size', _min,
        'eligible_students', CASE
          WHEN COALESCE(stu.eligible, 0) = 0 THEN
            jsonb_build_object('suppressed', false, 'value', 0, 'count', 0, 'isEmpty', true)
          WHEN stu.eligible >= _min THEN
            jsonb_build_object('suppressed', false, 'value', stu.eligible, 'count', stu.eligible, 'isEmpty', false)
          ELSE
            jsonb_build_object('suppressed', true, 'reason', 'below_threshold', 'minimumGroupSize', _min)
        END,
        'latest_encounter', CASE
          WHEN enc.id IS NOT NULL THEN jsonb_build_object(
            'encounter_id', enc.id,
            'practice_key', enc.practice_key,
            'module_id', enc.module_id,
            'activity_type', enc.activity_type,
            'title', enc.title,
            'objective', enc.objective,
            'duration_minutes', enc.duration_minutes,
            'status', enc.status,
            'opened_at', enc.opened_at,
            'closed_at', enc.closed_at,
            'canceled_at', enc.canceled_at,
            'updated_at', enc.updated_at,
            'completed_students', CASE
              WHEN COALESCE(stu.eligible, 0) = 0 THEN
                jsonb_build_object('suppressed', false, 'value', 0, 'count', 0, 'isEmpty', true)
              WHEN stu.eligible < _min THEN
                jsonb_build_object('suppressed', true, 'reason', 'below_threshold', 'minimumGroupSize', _min)
              WHEN COALESCE(part.completed, 0) = 0 THEN
                jsonb_build_object('suppressed', false, 'value', 0, 'count', stu.eligible, 'isEmpty', true)
              WHEN part.completed >= _min THEN
                jsonb_build_object('suppressed', false, 'value', part.completed, 'count', stu.eligible, 'isEmpty', false)
              ELSE
                jsonb_build_object('suppressed', true, 'reason', 'below_threshold', 'minimumGroupSize', _min)
            END
          )
          ELSE NULL
        END
      ) AS class_payload
    FROM public.classes c
    JOIN public.schools s ON s.id = c.school_id
    JOIN public.organizations o ON o.id = s.organization_id
    LEFT JOIN (
      SELECT m.class_id, count(DISTINCT m.user_id)::integer AS eligible
      FROM public.institutional_memberships m
      WHERE m.role = 'student'
        AND m.status = 'active'
        AND m.class_id IS NOT NULL
      GROUP BY m.class_id
    ) stu ON stu.class_id = c.id
    LEFT JOIN LATERAL (
      SELECT e.*
      FROM public.class_encounters e
      WHERE e.class_id = c.id
      ORDER BY
        CASE e.status
          WHEN 'open' THEN 0
          WHEN 'draft' THEN 1
          WHEN 'closed' THEN 2
          ELSE 3
        END,
        e.updated_at DESC,
        e.id DESC
      LIMIT 1
    ) enc ON true
    LEFT JOIN (
      SELECT p.encounter_id, count(DISTINCT p.student_user_id)::integer AS completed
      FROM public.class_encounter_participations p
      GROUP BY p.encounter_id
    ) part ON part.encounter_id = enc.id
    WHERE c.status = 'active'
      AND s.status = 'active'
      AND o.status = 'active'
      AND s.organization_id = _org_id
      AND (_school_id IS NULL OR s.id = _school_id)
      AND public.can_access_pedagogical_class(c.id)
  ) t;

  -- Agregado escolar com supressão complementar (se exatamente 1 turma está abaixo do limiar,
  -- o total da escola é suprimido para impedir inferência por subtração)
  IF _total_eligible_students = 0 THEN
    _school_eligible_group := jsonb_build_object('suppressed', false, 'value', 0, 'count', 0, 'isEmpty', true);
  ELSIF _total_eligible_students < _min THEN
    _school_eligible_group := jsonb_build_object('suppressed', true, 'reason', 'below_threshold', 'minimumGroupSize', _min);
  ELSIF _classes_with_Insufficient_sample = 1 AND _total_classes >= 2 THEN
    _school_eligible_group := jsonb_build_object('suppressed', true, 'reason', 'complementary', 'minimumGroupSize', _min);
  ELSE
    _school_eligible_group := jsonb_build_object('suppressed', false, 'value', _total_eligible_students, 'count', _total_eligible_students, 'isEmpty', false);
  END IF;

  IF _total_eligible_students = 0 THEN
    _school_completed_group := jsonb_build_object('suppressed', false, 'value', 0, 'count', 0, 'isEmpty', true);
  ELSIF _total_eligible_students < _min THEN
    _school_completed_group := jsonb_build_object('suppressed', true, 'reason', 'below_threshold', 'minimumGroupSize', _min);
  ELSIF _total_completed_latest = 0 THEN
    _school_completed_group := jsonb_build_object('suppressed', false, 'value', 0, 'count', 0, 'isEmpty', true);
  ELSIF _total_completed_latest < _min THEN
    _school_completed_group := jsonb_build_object('suppressed', true, 'reason', 'below_threshold', 'minimumGroupSize', _min);
  ELSIF _classes_with_suppressed_completed = 1 AND _total_classes >= 2 THEN
    _school_completed_group := jsonb_build_object('suppressed', true, 'reason', 'complementary', 'minimumGroupSize', _min);
  ELSE
    _school_completed_group := jsonb_build_object('suppressed', false, 'value', _total_completed_latest, 'count', _total_completed_latest, 'isEmpty', false);
  END IF;

  -- Regra determinística de próximo passo institucional
  IF _total_classes = 0 THEN
    _next_step_code := 'create_first_class';
  ELSIF _total_eligible_students = 0 THEN
    _next_step_code := 'activate_students_in_classes';
  ELSIF _open_encounters = 0 AND _draft_encounters = 0 AND _closed_encounters = 0 THEN
    _next_step_code := 'prepare_first_encounter';
  ELSIF _open_encounters = 0 AND _draft_encounters > 0 THEN
    _next_step_code := 'open_prepared_encounter';
  ELSIF _open_encounters > 0 AND _total_completed_latest = 0 THEN
    _next_step_code := 'conduct_and_invite_participation';
  ELSIF _open_encounters > 0 AND _total_completed_latest < _min THEN
    _next_step_code := 'expand_participation_to_threshold';
  ELSIF _open_encounters > 0 AND _total_completed_latest >= _min THEN
    _next_step_code := 'consolidate_and_close_encounter';
  ELSE
    _next_step_code := 'prepare_next_cycle_encounter';
  END IF;

  INSERT INTO public.data_access_logs (actor_user_id, action, resource, purpose, scope, row_count)
  VALUES (
    _uid,
    'SELECT',
    'class_encounters',
    'get_school_pedagogical_overview',
    jsonb_build_object(
      'scope_type', CASE WHEN _school_id IS NOT NULL THEN 'school' ELSE 'educator_classes' END,
      'organization_id', _org_id,
      'school_id', _school_id,
      'minimum_group_size', _min
    ),
    _total_classes
  );

  RETURN jsonb_build_object(
    'school_id', _school_id,
    'school_name', _school_name,
    'organization_id', _org_id,
    'minimum_group_size', _min,
    'generated_at', _now,
    'summary', jsonb_build_object(
      'total_classes', _total_classes,
      'open_encounters_count', _open_encounters,
      'draft_encounters_count', _draft_encounters,
      'closed_encounters_count', _closed_encounters,
      'eligible_students', _school_eligible_group,
      'completed_students', _school_completed_group,
      'next_step_code', _next_step_code
    ),
    'classes', _classes
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_school_pedagogical_overview(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_school_pedagogical_overview(uuid) TO authenticated;
