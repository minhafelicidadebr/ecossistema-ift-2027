-- ═══════════════════════════════════════════════════════════════════════════════
-- ONDA 3 — HOMOLOGAÇÃO INTEGRADA DO PILOTO E PIPELINE OPERACIONAL DE CONVITES
--
-- Objetivos desta migration incremental (#55):
--   1. Corrigir definitivamente a guarda anti-escalonamento de platform_admin
--      (public.enforce_no_client_platform_admin_mutation):
--      • Define a função como SECURITY INVOKER (e não SECURITY DEFINER), para que
--        current_user reflita o papel real chamador ('authenticated' / 'anon')
--        e nunca o owner da função ('postgres').
--      • Exige que, havendo qualquer contexto JWT na transação (request.jwt.claims
--        ou request.jwt.claim.role), _jwt_role seja explicitamente 'service_role'
--        e auth.uid() IS NULL.
--      • Ajusta USING das policies de UPDATE e DELETE em institutional_memberships
--        para que tentativas de alteração ou remoção de linhas existentes de
--        platform_admin por org_admin disparem deterministicamente o trigger
--        BEFORE UPDATE/DELETE com erro 42501 (em vez de UPDATE 0 / DELETE 0).
--   2. Entregar visibilidade fim a fim do pipeline de convites até a entrada em
--      public.get_org_deployment_snapshot(uuid) (invitation_pipeline):
--      • Contagens autoritativas no servidor sem truncamento:
--        created_total_count, queued_count ("Comunicação enfileirada"),
--        provider_accepted_count ("Envio aceito pelo provedor" — nunca rotulado
--        como entregue sem confirmação de entrega), delivered_count
--        ("Entrega confirmada"), failed_recoverable_count ("Falha recuperável"),
--        expired_count ("Convite expirado") e accepted_count ("Convite aceito").
--      • Lista priorizada de itens acionáveis (sem jamais expor token).
--   3. Permitir recuperação idempotente de entregas com falha em
--      public.invite_member(uuid, text, text, uuid, uuid):
--      • Se o convite pendente já existe mas sua linha na notification_outbox
--        encontra-se em status = 'failed' (ou ausente), reenfileira a entrega
--        (status = 'pending', last_error = NULL) preservando role, school_id,
--        class_id, cotas de vagas e deduplicação.
--
-- Forward-only, idempotente, compatível com clean install e upgrade incremental.
-- ═══════════════════════════════════════════════════════════════════════════════

DO $precheck$
BEGIN
  IF to_regclass('public.organizations') IS NULL
     OR to_regclass('public.schools') IS NULL
     OR to_regclass('public.classes') IS NULL
     OR to_regclass('public.institutional_memberships') IS NULL
     OR to_regclass('public.institutional_invitations') IS NULL
     OR to_regclass('public.organization_subscriptions') IS NULL
     OR to_regclass('public.notification_outbox') IS NULL
     OR to_regclass('public.class_encounters') IS NULL THEN
    RAISE EXCEPTION 'ONDA 3 (#55): precondition failed — required institutional, outbox, or encounter tables missing.';
  END IF;

  IF to_regprocedure('public.get_org_deployment_snapshot(uuid)') IS NULL
     OR to_regprocedure('public.invite_member(uuid, text, text, uuid, uuid)') IS NULL
     OR to_regprocedure('public.has_valid_guardian_consent(uuid)') IS NULL THEN
    RAISE EXCEPTION 'ONDA 3 (#55): precondition failed — required RPCs from #52/#53/#54 missing.';
  END IF;
END;
$precheck$;

-- ═══════════════════════════════════════════════════════════════════════════════
-- 1. GUARDA ANTI-ESCALONAMENTO DE platform_admin (SECURITY INVOKER)
-- ═══════════════════════════════════════════════════════════════════════════════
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
-- 2. SNAPSHOT OPERACIONAL DA REDE COM PIPELINE DE CONVITES ATÉ A ENTRADA
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION public.get_org_deployment_snapshot(_organization_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _org record;
  _linked_sub record;
  _unlinked_active_count integer := 0;
  _unlinked_max_seats integer := 0;
  _contract_state text := 'missing_contract';
  _has_active_contract boolean := false;
  _contracted_seats integer := 0;
  _occupied_student_seats integer := 0;
  _reserved_student_seats integer := 0;
  _available_student_seats integer := 0;
  _expired_student_invitations_count integer := 0;
  _active_org_admins integer := 0;
  _active_school_admins integer := 0;
  _active_educators integer := 0;
  _valid_staff_invitations_count integer := 0;
  _expired_staff_invitations_count integer := 0;
  _schools_count integer := 0;
  _classes_count integer := 0;
  _schools_without_classes_count integer := 0;
  _is_quota_full boolean := false;
  _now timestamptz := now();
  _invitation_pipeline jsonb;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;

  IF _organization_id IS NULL THEN
    RAISE EXCEPTION 'organization_id is required' USING ERRCODE = '22023';
  END IF;

  SELECT id, name, slug, owner_id, status
  INTO _org
  FROM public.organizations
  WHERE id = _organization_id
    AND status = 'active';

  IF _org.id IS NULL OR NOT public.is_org_admin(_organization_id) THEN
    RAISE EXCEPTION 'Organization not available for this account' USING ERRCODE = '42501';
  END IF;

  -- Contrato vinculado diretamente à organização (prioriza ativo/trialing com maior vigência)
  SELECT
    os.id,
    os.organization_name,
    os.organization_id,
    os.status,
    os.billing_interval,
    os.max_seats,
    os.current_period_start,
    os.current_period_end
  INTO _linked_sub
  FROM public.organization_subscriptions os
  WHERE os.organization_id = _organization_id
  ORDER BY
    CASE WHEN os.status IN ('active', 'trialing') THEN 0 ELSE 1 END,
    os.current_period_end DESC NULLS LAST,
    os.updated_at DESC,
    os.id DESC
  LIMIT 1;

  _has_active_contract := (
    _linked_sub.id IS NOT NULL
    AND _linked_sub.status IN ('active', 'trialing')
    AND (_linked_sub.current_period_end IS NULL OR _linked_sub.current_period_end > _now)
  );

  _contracted_seats := CASE
    WHEN _has_active_contract THEN GREATEST(1, COALESCE(_linked_sub.max_seats, 30))
    ELSE 0
  END;

  -- Contratos pagos sem organização vinculada pertencentes exclusivamente ao próprio chamador
  SELECT
    count(*)::integer,
    COALESCE(max(GREATEST(1, COALESCE(os.max_seats, 30))), 0)::integer
  INTO _unlinked_active_count, _unlinked_max_seats
  FROM public.organization_subscriptions os
  WHERE os.owner_id = _uid
    AND os.organization_id IS NULL
    AND os.status IN ('active', 'trialing')
    AND (os.current_period_end IS NULL OR os.current_period_end > _now);

  IF _has_active_contract THEN
    _contract_state := 'active_linked';
  ELSIF _unlinked_active_count > 0 THEN
    _contract_state := 'association_pending';
  ELSIF _linked_sub.id IS NOT NULL THEN
    _contract_state := 'expired_linked';
  ELSE
    _contract_state := 'missing_contract';
  END IF;

  -- Assentos ocupados por estudantes ativos (distintos por user_id)
  SELECT count(DISTINCT im.user_id)::integer
  INTO _occupied_student_seats
  FROM public.institutional_memberships im
  WHERE im.organization_id = _organization_id
    AND im.role = 'student'
    AND im.status = 'active';

  -- Assentos reservados por convites pendentes e válidos de estudante,
  -- deduplicados por lower(trim(invited_email)) e excluindo estudantes já ativos na organização
  SELECT count(DISTINCT lower(trim(ii.invited_email)))::integer
  INTO _reserved_student_seats
  FROM public.institutional_invitations ii
  WHERE ii.organization_id = _organization_id
    AND ii.role = 'student'
    AND ii.accepted_at IS NULL
    AND ii.expires_at > _now
    AND NOT EXISTS (
      SELECT 1
      FROM public.institutional_memberships im
      JOIN auth.users u ON u.id = im.user_id
      WHERE im.organization_id = _organization_id
        AND im.role = 'student'
        AND im.status = 'active'
        AND lower(trim(u.email)) = lower(trim(ii.invited_email))
    );

  SELECT count(*)::integer
  INTO _expired_student_invitations_count
  FROM public.institutional_invitations ii
  WHERE ii.organization_id = _organization_id
    AND ii.role = 'student'
    AND ii.accepted_at IS NULL
    AND ii.expires_at <= _now;

  _available_student_seats := CASE
    WHEN _has_active_contract THEN GREATEST(0, _contracted_seats - (_occupied_student_seats + _reserved_student_seats))
    ELSE 0
  END;

  _is_quota_full := (
    _has_active_contract
    AND (_occupied_student_seats + _reserved_student_seats) >= _contracted_seats
  );

  -- Equipe pedagógica e gestores ativos (sem truncamento por paginação REST)
  SELECT
    count(DISTINCT im.user_id) FILTER (WHERE im.role = 'org_admin')::integer,
    count(DISTINCT im.user_id) FILTER (WHERE im.role = 'school_admin')::integer,
    count(DISTINCT im.user_id) FILTER (WHERE im.role = 'educator')::integer
  INTO
    _active_org_admins,
    _active_school_admins,
    _active_educators
  FROM public.institutional_memberships im
  WHERE im.organization_id = _organization_id
    AND im.status = 'active';

  SELECT
    count(*) FILTER (WHERE ii.expires_at > _now)::integer,
    count(*) FILTER (WHERE ii.expires_at <= _now)::integer
  INTO
    _valid_staff_invitations_count,
    _expired_staff_invitations_count
  FROM public.institutional_invitations ii
  WHERE ii.organization_id = _organization_id
    AND ii.role IN ('org_admin', 'school_admin', 'educator')
    AND ii.accepted_at IS NULL;

  -- Estrutura de escolas e turmas ativas
  SELECT count(*)::integer
  INTO _schools_count
  FROM public.schools s
  WHERE s.organization_id = _organization_id
    AND s.status = 'active';

  SELECT count(*)::integer
  INTO _classes_count
  FROM public.classes c
  JOIN public.schools s ON s.id = c.school_id
  WHERE s.organization_id = _organization_id
    AND s.status = 'active'
    AND c.status = 'active';

  SELECT count(*)::integer
  INTO _schools_without_classes_count
  FROM public.schools s
  WHERE s.organization_id = _organization_id
    AND s.status = 'active'
    AND NOT EXISTS (
      SELECT 1
      FROM public.classes c
      WHERE c.school_id = s.id
        AND c.status = 'active'
    );

  -- Pipeline completo de convites até a entrada (Onda 3 Seção 7)
  -- Classifica cada convite sem truncamento e sem expor ii.token:
  --   • accepted: convite aceito (accepted_at preenchido ou membro ativo com mesmo e-mail e papel)
  --   • expired: não aceito e expires_at <= _now
  --   • failed_recoverable: válido, não aceito, sem registro de outbox ou com último envio status = 'failed'
  --   • delivered: válido, não aceito, último envio status = 'sent' E payload->>'delivery_confirmed_at' presente
  --   • provider_accepted: válido, não aceito, último envio status = 'sent' sem confirmação de entrega final
  --   • queued: válido, não aceito, último envio status = 'pending'
  WITH classified_invitations AS (
    SELECT
      ii.id AS invitation_id,
      lower(trim(ii.invited_email)) AS invited_email,
      ii.role,
      ii.school_id,
      s.name AS school_name,
      ii.class_id,
      c.name AS class_name,
      ii.created_at,
      ii.expires_at,
      ii.accepted_at,
      ob.status AS outbox_status,
      ob.sent_at,
      ob.last_error,
      NULLIF(btrim(COALESCE(ob.payload ->> 'delivery_confirmed_at', '')), '') AS delivery_confirmed_at,
      (
        ii.accepted_at IS NOT NULL
        OR EXISTS (
          SELECT 1
          FROM public.institutional_memberships im
          JOIN auth.users u ON u.id = im.user_id
          WHERE im.organization_id = _organization_id
            AND im.role = ii.role
            AND im.status = 'active'
            AND lower(trim(u.email)) = lower(trim(ii.invited_email))
        )
      ) AS is_accepted_or_active
    FROM public.institutional_invitations ii
    LEFT JOIN public.schools s
      ON s.id = ii.school_id
     AND s.organization_id = _organization_id
    LEFT JOIN public.classes c
      ON c.id = ii.class_id
    LEFT JOIN LATERAL (
      SELECT
        no.id,
        no.status,
        no.sent_at,
        no.last_error,
        no.payload
      FROM public.notification_outbox no
      WHERE no.kind = 'institutional_invite'
        AND (
          no.dedupe_key = 'invite:' || ii.id::text
          OR no.dedupe_key LIKE 'invite-resend:' || ii.id::text || ':%'
        )
      ORDER BY no.created_at DESC, no.id DESC
      LIMIT 1
    ) ob ON true
    WHERE ii.organization_id = _organization_id
  ),
  with_state AS (
    SELECT
      ci.*,
      CASE
        WHEN ci.is_accepted_or_active THEN 'accepted'
        WHEN ci.expires_at <= _now THEN 'expired'
        WHEN ci.outbox_status IS NULL OR ci.outbox_status = 'failed' THEN 'failed_recoverable'
        WHEN ci.outbox_status = 'sent' AND ci.delivery_confirmed_at IS NOT NULL THEN 'delivered'
        WHEN ci.outbox_status = 'sent' THEN 'provider_accepted'
        ELSE 'queued'
      END AS delivery_state
    FROM classified_invitations ci
  ),
  prioritized_items AS (
    SELECT
      ws.invitation_id,
      ws.invited_email,
      ws.role,
      ws.school_id,
      ws.school_name,
      ws.class_id,
      ws.class_name,
      ws.delivery_state,
      COALESCE(ws.outbox_status, 'missing') AS outbox_status,
      CASE
        WHEN ws.delivery_state = 'failed_recoverable'
          THEN left(COALESCE(NULLIF(btrim(ws.last_error), ''), 'Envio não concluído pelo provedor de e-mail.'), 140)
        ELSE NULL
      END AS delivery_error,
      ws.created_at,
      ws.expires_at,
      ws.accepted_at,
      ws.sent_at,
      (ws.delivery_state IN ('failed_recoverable', 'expired')) AS can_recover
    FROM with_state ws
    ORDER BY
      CASE ws.delivery_state
        WHEN 'failed_recoverable' THEN 1
        WHEN 'expired' THEN 2
        WHEN 'queued' THEN 3
        WHEN 'provider_accepted' THEN 4
        WHEN 'delivered' THEN 5
        ELSE 6
      END,
      ws.created_at DESC,
      ws.invitation_id DESC
    LIMIT 100
  )
  SELECT jsonb_build_object(
    'created_total_count', COALESCE((SELECT count(*)::integer FROM with_state), 0),
    'queued_count', COALESCE((SELECT count(*) FILTER (WHERE delivery_state = 'queued')::integer FROM with_state), 0),
    'provider_accepted_count', COALESCE((SELECT count(*) FILTER (WHERE delivery_state = 'provider_accepted')::integer FROM with_state), 0),
    'delivered_count', COALESCE((SELECT count(*) FILTER (WHERE delivery_state = 'delivered')::integer FROM with_state), 0),
    'failed_recoverable_count', COALESCE((SELECT count(*) FILTER (WHERE delivery_state = 'failed_recoverable')::integer FROM with_state), 0),
    'expired_count', COALESCE((SELECT count(*) FILTER (WHERE delivery_state = 'expired')::integer FROM with_state), 0),
    'accepted_count', COALESCE((SELECT count(*) FILTER (WHERE delivery_state = 'accepted')::integer FROM with_state), 0),
    'items', COALESCE((SELECT jsonb_agg(to_jsonb(pi)) FROM prioritized_items pi), '[]'::jsonb)
  )
  INTO _invitation_pipeline;

  RETURN jsonb_build_object(
    'organization_id', _organization_id,
    'reference_at', _now,
    'contract_state', _contract_state,
    'has_active_contract', _has_active_contract,
    'contracted_seats', _contracted_seats,
    'occupied_student_seats', _occupied_student_seats,
    'reserved_student_seats', _reserved_student_seats,
    'available_student_seats', _available_student_seats,
    'is_quota_full', _is_quota_full,
    'expired_student_invitations_count', _expired_student_invitations_count,
    'active_org_admins_count', COALESCE(_active_org_admins, 0),
    'active_school_admins_count', COALESCE(_active_school_admins, 0),
    'active_educators_count', COALESCE(_active_educators, 0),
    'valid_staff_invitations_count', COALESCE(_valid_staff_invitations_count, 0),
    'expired_staff_invitations_count', COALESCE(_expired_staff_invitations_count, 0),
    'schools_count', COALESCE(_schools_count, 0),
    'classes_count', COALESCE(_classes_count, 0),
    'schools_without_classes_count', COALESCE(_schools_without_classes_count, 0),
    'unlinked_active_subscriptions_count', COALESCE(_unlinked_active_count, 0),
    'unlinked_max_seats', COALESCE(_unlinked_max_seats, 0),
    'invitation_pipeline', _invitation_pipeline,
    'subscription', CASE
      WHEN _linked_sub.id IS NOT NULL THEN jsonb_build_object(
        'id', _linked_sub.id,
        'organization_name', _linked_sub.organization_name,
        'organization_id', _linked_sub.organization_id,
        'status', _linked_sub.status,
        'billing_interval', _linked_sub.billing_interval,
        'max_seats', _linked_sub.max_seats,
        'current_period_start', _linked_sub.current_period_start,
        'current_period_end', _linked_sub.current_period_end
      )
      ELSE NULL
    END
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_org_deployment_snapshot(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_org_deployment_snapshot(uuid) TO authenticated, service_role;

-- ═══════════════════════════════════════════════════════════════════════════════
-- 3. RECUPERAÇÃO IDEMPOTENTE DE CONVITES COM FALHA OU EXPIRADOS EM invite_member
-- ═══════════════════════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION public.invite_member(
  _organization_id uuid,
  _invited_email text,
  _role text,
  _school_id uuid DEFAULT NULL,
  _class_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _invitation_id uuid;
  _token uuid;
  _org_name text;
  _created boolean := false;
  _delivery_recovered boolean := false;
  _latest_outbox record;
  _sub record;
  _max_student_seats integer;
  _active_students integer := 0;
  _pending_students integer := 0;
  _resolved_school_id uuid := _school_id;
  _resolved_class_id uuid := _class_id;
  _class_school_id uuid;
  _prev_expired record;
  _invite_payload jsonb;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;

  IF NOT public.is_org_admin(_organization_id) THEN
    RAISE EXCEPTION 'Only org_admin can invite members' USING ERRCODE = '42501';
  END IF;

  IF _invited_email IS NULL OR trim(_invited_email) = '' THEN
    RAISE EXCEPTION 'Email is required' USING ERRCODE = '22023';
  END IF;
  IF _role NOT IN ('org_admin', 'school_admin', 'educator', 'student', 'guardian') THEN
    RAISE EXCEPTION 'Invalid role: %', _role USING ERRCODE = '22023';
  END IF;

  -- Trava a organização para serializar convites concorrentes no mesmo tenant
  SELECT name INTO _org_name
  FROM public.organizations
  WHERE id = _organization_id AND status = 'active'
  FOR UPDATE;

  IF _org_name IS NULL THEN
    RAISE EXCEPTION 'Organization not available for this account' USING ERRCODE = '42501';
  END IF;

  -- Valida escopo de escola/turma se informado explicitamente
  IF _resolved_school_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1
      FROM public.schools s
      WHERE s.id = _resolved_school_id
        AND s.organization_id = _organization_id
        AND s.status = 'active'
    ) THEN
      RAISE EXCEPTION 'School does not belong to this active organization' USING ERRCODE = '22023';
    END IF;
  END IF;

  IF _resolved_class_id IS NOT NULL THEN
    SELECT c.school_id INTO _class_school_id
    FROM public.classes c
    JOIN public.schools s ON s.id = c.school_id
    WHERE c.id = _resolved_class_id
      AND s.organization_id = _organization_id
      AND s.status = 'active'
      AND c.status = 'active';

    IF _class_school_id IS NULL THEN
      RAISE EXCEPTION 'Class does not belong to this active organization' USING ERRCODE = '22023';
    END IF;

    IF _resolved_school_id IS NOT NULL AND _resolved_school_id <> _class_school_id THEN
      RAISE EXCEPTION 'Class does not belong to the specified school' USING ERRCODE = '22023';
    END IF;

    _resolved_school_id := _class_school_id;
  END IF;

  -- Verifica assinatura vinculada à organização (trava FOR UPDATE se existir).
  SELECT id, status, max_seats, current_period_end
  INTO _sub
  FROM public.organization_subscriptions
  WHERE organization_id = _organization_id
  ORDER BY
    CASE WHEN status IN ('active', 'trialing') THEN 0 ELSE 1 END,
    current_period_end DESC NULLS LAST
  LIMIT 1
  FOR UPDATE;

  IF _sub.id IS NOT NULL THEN
    IF _sub.status NOT IN ('active', 'trialing')
       OR (_sub.current_period_end IS NOT NULL AND _sub.current_period_end <= now()) THEN
      RAISE EXCEPTION 'Organization subscription is inactive or expired' USING ERRCODE = '42501';
    END IF;
    _max_student_seats := GREATEST(1, COALESCE(_sub.max_seats, 30));
  ELSIF _role = 'student' THEN
    RAISE EXCEPTION 'Organization subscription is required to allocate student seats' USING ERRCODE = '42501';
  END IF;

  -- Idempotência: se já existe convite pendente e dentro da validade para o mesmo
  -- e-mail e papel, reutiliza sem consumir novo assento (preservando/atualizando escopo se fornecido).
  SELECT id, token, school_id, class_id
  INTO _invitation_id, _token, _resolved_school_id, _resolved_class_id
  FROM public.institutional_invitations
  WHERE organization_id = _organization_id
    AND lower(trim(invited_email)) = lower(trim(_invited_email))
    AND role = _role
    AND accepted_at IS NULL
    AND expires_at > now()
  ORDER BY created_at DESC
  LIMIT 1;

  IF _invitation_id IS NOT NULL AND (_school_id IS NOT NULL OR _class_id IS NOT NULL) THEN
    UPDATE public.institutional_invitations
    SET school_id = COALESCE(_school_id, _class_school_id, school_id),
        class_id = COALESCE(_class_id, class_id)
    WHERE id = _invitation_id
    RETURNING school_id, class_id INTO _resolved_school_id, _resolved_class_id;
  END IF;

  IF _invitation_id IS NULL THEN
    -- Se havia convite expirado anterior e o chamador não enviou escopo explícito,
    -- preserva school_id e class_id anteriores desde que ainda ativos na organização.
    IF _resolved_school_id IS NULL AND _resolved_class_id IS NULL THEN
      SELECT ii.school_id, ii.class_id
      INTO _prev_expired
      FROM public.institutional_invitations ii
      WHERE ii.organization_id = _organization_id
        AND lower(trim(ii.invited_email)) = lower(trim(_invited_email))
        AND ii.role = _role
        AND ii.accepted_at IS NULL
        AND ii.expires_at <= now()
      ORDER BY ii.created_at DESC
      LIMIT 1;

      IF _prev_expired.school_id IS NOT NULL AND EXISTS (
        SELECT 1 FROM public.schools s
        WHERE s.id = _prev_expired.school_id
          AND s.organization_id = _organization_id
          AND s.status = 'active'
      ) THEN
        _resolved_school_id := _prev_expired.school_id;
      END IF;

      IF _prev_expired.class_id IS NOT NULL AND EXISTS (
        SELECT 1 FROM public.classes c
        JOIN public.schools s ON s.id = c.school_id
        WHERE c.id = _prev_expired.class_id
          AND s.organization_id = _organization_id
          AND s.status = 'active'
          AND c.status = 'active'
      ) THEN
        _resolved_class_id := _prev_expired.class_id;
      END IF;
    END IF;

    IF _role = 'student' THEN
      SELECT count(DISTINCT im.user_id) INTO _active_students
      FROM public.institutional_memberships im
      WHERE im.organization_id = _organization_id
        AND im.role = 'student'
        AND im.status = 'active';

      SELECT count(DISTINCT lower(trim(ii.invited_email))) INTO _pending_students
      FROM public.institutional_invitations ii
      WHERE ii.organization_id = _organization_id
        AND ii.role = 'student'
        AND ii.accepted_at IS NULL
        AND ii.expires_at > now()
        AND NOT EXISTS (
          SELECT 1
          FROM public.institutional_memberships im
          JOIN auth.users u ON u.id = im.user_id
          WHERE im.organization_id = _organization_id
            AND im.role = 'student'
            AND im.status = 'active'
            AND lower(trim(u.email)) = lower(trim(ii.invited_email))
        );

      IF (_active_students + _pending_students) >= _max_student_seats THEN
        RAISE EXCEPTION 'Student seat limit reached (% of % seats occupied or reserved)',
          (_active_students + _pending_students), _max_student_seats
          USING ERRCODE = '22023';
      END IF;
    END IF;

    -- Remove convite anterior expirado e não aceito para permitir reemissão limpa com novo id/token
    DELETE FROM public.institutional_invitations
    WHERE organization_id = _organization_id
      AND lower(trim(invited_email)) = lower(trim(_invited_email))
      AND role = _role
      AND accepted_at IS NULL
      AND expires_at <= now();

    INSERT INTO public.institutional_invitations (
      organization_id, invited_email, role, school_id, class_id, invited_by
    )
    VALUES (
      _organization_id, lower(trim(_invited_email)), _role, _resolved_school_id, _resolved_class_id, _uid
    )
    RETURNING id, token INTO _invitation_id, _token;
    _created := true;
  END IF;

  _invite_payload := jsonb_build_object(
    'invitation_id', _invitation_id,
    'token', _token,
    'organization_id', _organization_id,
    'role', _role,
    'school_id', _resolved_school_id,
    'class_id', _resolved_class_id,
    'org_name', coalesce(_org_name, 'uma organização')
  );

  -- Garante a linha inicial na notification_outbox e, se a entrega anterior para
  -- este convite havia falhado (status = 'failed'), reabre para 'pending' de forma idempotente.
  INSERT INTO public.notification_outbox (
    kind, recipient_email, user_id, payload, dedupe_key
  )
  VALUES (
    'institutional_invite',
    lower(trim(_invited_email)),
    NULL,
    _invite_payload,
    'invite:' || _invitation_id::text
  )
  ON CONFLICT (dedupe_key) DO NOTHING;

  SELECT no.id, no.status
  INTO _latest_outbox
  FROM public.notification_outbox no
  WHERE no.kind = 'institutional_invite'
    AND (
      no.dedupe_key = 'invite:' || _invitation_id::text
      OR no.dedupe_key LIKE 'invite-resend:' || _invitation_id::text || ':%'
    )
  ORDER BY no.created_at DESC, no.id DESC
  LIMIT 1
  FOR UPDATE;

  IF _latest_outbox.id IS NOT NULL AND _latest_outbox.status = 'failed' THEN
    UPDATE public.notification_outbox
    SET status = 'pending',
        last_error = NULL,
        payload = _invite_payload
    WHERE id = _latest_outbox.id;
    _delivery_recovered := true;
  END IF;

  IF _created THEN
    INSERT INTO public.data_access_logs (actor_user_id, action, resource, purpose, scope, row_count)
    VALUES (
      _uid, 'INSERT', 'institutional_invitations', 'invite_member',
      jsonb_build_object(
        'scope_type', 'org',
        'organization_id', _organization_id,
        'invited_email', lower(trim(_invited_email)),
        'role', _role,
        'school_id', _resolved_school_id,
        'class_id', _resolved_class_id
      ),
      1
    );
  ELSIF _delivery_recovered THEN
    INSERT INTO public.data_access_logs (actor_user_id, action, resource, purpose, scope, row_count)
    VALUES (
      _uid, 'UPDATE', 'notification_outbox', 'recover_failed_invite_delivery',
      jsonb_build_object(
        'scope_type', 'org',
        'organization_id', _organization_id,
        'invitation_id', _invitation_id,
        'role', _role,
        'school_id', _resolved_school_id,
        'class_id', _resolved_class_id
      ),
      1
    );
  END IF;

  RETURN jsonb_build_object(
    'invitation_id', _invitation_id,
    'token', _token,
    'created', _created,
    'school_id', _resolved_school_id,
    'class_id', _resolved_class_id,
    'delivery_enqueued', true,
    'delivery_recovered', _delivery_recovered
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.invite_member(uuid, text, text, uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.invite_member(uuid, text, text, uuid, uuid) TO authenticated;
