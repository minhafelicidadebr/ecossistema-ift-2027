-- =============================================================================
-- Migration #56 — Evolução SaaS Unicórnio: Recorrência Mercado Pago, Dunning,
-- Expansão de Licenças Multi-Rede e Recomendação Pedagógica Adaptativa (N >= 5)
-- =============================================================================
-- Regras invariantes respeitadas:
--   1. Forward-only e idempotente (IF NOT EXISTS / CREATE OR REPLACE).
--   2. Toda RPC SECURITY DEFINER fixa `SET search_path = public`.
--   3. Privilégio mínimo: REVOKE ALL FROM PUBLIC, anon, authenticated seguido
--      de GRANT EXECUTE explícito apenas para `authenticated`.
--   4. K-anonimato centralizado via `public.metric_minimum_group_size()` —
--      nunca expõe registros individuais de estudantes.
-- =============================================================================

-- 1. Colunas aditivas de cobrança recorrente e faturamento institucional
ALTER TABLE public.purchase_intents
  ADD COLUMN IF NOT EXISTS billing_mode text NOT NULL DEFAULT 'one_time'
    CHECK (billing_mode IN ('one_time', 'recurring_preapproval')),
  ADD COLUMN IF NOT EXISTS mp_preapproval_id text;

ALTER TABLE public.organization_subscriptions
  ADD COLUMN IF NOT EXISTS billing_mode text NOT NULL DEFAULT 'one_time'
    CHECK (billing_mode IN ('one_time', 'recurring_preapproval')),
  ADD COLUMN IF NOT EXISTS mp_preapproval_id text,
  ADD COLUMN IF NOT EXISTS dunning_stage text NOT NULL DEFAULT 'none'
    CHECK (dunning_stage IN ('none', 'reminder_sent', 'grace_period', 'suspended')),
  ADD COLUMN IF NOT EXISTS grace_period_ends_at timestamptz,
  ADD COLUMN IF NOT EXISTS invoice_nfse_ref text,
  ADD COLUMN IF NOT EXISTS seat_change_history jsonb NOT NULL DEFAULT '[]'::jsonb;

CREATE INDEX IF NOT EXISTS idx_purchase_intents_mp_preapproval_id
  ON public.purchase_intents (mp_preapproval_id)
  WHERE mp_preapproval_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_org_subscriptions_mp_preapproval_id
  ON public.organization_subscriptions (mp_preapproval_id)
  WHERE mp_preapproval_id IS NOT NULL;

-- 2. RPC: Snapshot consolidado de faturamento e licenças da organização
CREATE OR REPLACE FUNCTION public.get_org_billing_snapshot(_org_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_sub record;
  v_active_students integer := 0;
  v_schools_count integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF NOT (public.is_platform_admin(v_uid) OR public.is_org_admin(v_uid, _org_id)) THEN
    RAISE EXCEPTION 'Insufficient permissions for organization billing snapshot';
  END IF;

  SELECT
    os.id,
    os.status,
    os.billing_mode,
    os.mp_preapproval_id,
    os.dunning_stage,
    os.grace_period_ends_at,
    os.invoice_nfse_ref,
    os.max_students,
    os.max_schools,
    os.current_period_start,
    os.current_period_end,
    os.seat_change_history
  INTO v_sub
  FROM public.organization_subscriptions os
  WHERE os.organization_id = _org_id
  ORDER BY os.created_at DESC
  LIMIT 1;

  SELECT count(*)::integer
  INTO v_active_students
  FROM public.institutional_memberships im
  WHERE im.organization_id = _org_id
    AND im.role = 'student'
    AND im.status = 'active';

  SELECT count(*)::integer
  INTO v_schools_count
  FROM public.schools s
  WHERE s.organization_id = _org_id;

  RETURN jsonb_build_object(
    'organization_id', _org_id,
    'has_subscription', v_sub.id IS NOT NULL,
    'status', coalesce(v_sub.status, 'none'),
    'billing_mode', coalesce(v_sub.billing_mode, 'one_time'),
    'mp_preapproval_id', v_sub.mp_preapproval_id,
    'dunning_stage', coalesce(v_sub.dunning_stage, 'none'),
    'grace_period_ends_at', v_sub.grace_period_ends_at,
    'invoice_nfse_ref', v_sub.invoice_nfse_ref,
    'seats_students_contracted', coalesce(v_sub.max_students, 0),
    'seats_students_used', v_active_students,
    'seats_schools_contracted', coalesce(v_sub.max_schools, 0),
    'seats_schools_used', v_schools_count,
    'current_period_start', v_sub.current_period_start,
    'current_period_end', v_sub.current_period_end,
    'seat_change_history', coalesce(v_sub.seat_change_history, '[]'::jsonb)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_org_billing_snapshot(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_org_billing_snapshot(uuid) TO authenticated;

-- 3. RPC: Solicitação auditada de expansão de licenças escolares (sem escrita direta no client)
CREATE OR REPLACE FUNCTION public.request_school_seat_upgrade(
  _org_id uuid,
  _new_seats_students integer,
  _new_seats_schools integer DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_sub record;
  v_target_schools integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF NOT (public.is_platform_admin(v_uid) OR public.is_org_admin(v_uid, _org_id)) THEN
    RAISE EXCEPTION 'Insufficient permissions to request seat upgrade';
  END IF;

  IF _new_seats_students IS NULL OR _new_seats_students < 30 OR _new_seats_students > 2000 THEN
    RAISE EXCEPTION 'Seat count must be between 30 and 2000 for self-service expansion';
  END IF;

  SELECT *
  INTO v_sub
  FROM public.organization_subscriptions
  WHERE organization_id = _org_id
  ORDER BY created_at DESC
  LIMIT 1;

  IF v_sub.id IS NULL THEN
    RAISE EXCEPTION 'No active organization subscription found';
  END IF;

  v_target_schools := greatest(1, coalesce(_new_seats_schools, v_sub.max_schools, 1));

  INSERT INTO public.institutional_decision_events (
    organization_id,
    actor_user_id,
    event_type,
    payload
  ) VALUES (
    _org_id,
    v_uid,
    'seat_upgrade_requested',
    jsonb_build_object(
      'previous_seats_students', v_sub.max_students,
      'requested_seats_students', _new_seats_students,
      'previous_seats_schools', v_sub.max_schools,
      'requested_seats_schools', v_target_schools
    )
  );

  RETURN jsonb_build_object(
    'ok', true,
    'organization_id', _org_id,
    'previous_seats_students', v_sub.max_students,
    'requested_seats_students', _new_seats_students,
    'requested_seats_schools', v_target_schools,
    'billing_mode', v_sub.billing_mode
  );
END;
$$;

REVOKE ALL ON FUNCTION public.request_school_seat_upgrade(uuid, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.request_school_seat_upgrade(uuid, integer, integer) TO authenticated;

-- 4. RPC: Recomendação pedagógica adaptativa com k-anonimato estrito (N >= metric_minimum_group_size)
CREATE OR REPLACE FUNCTION public.get_pedagogical_adaptive_recommendation(
  _org_id uuid,
  _class_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_min_group integer := public.metric_minimum_group_size();
  v_contributors integer := 0;
  v_completed_events integer := 0;
  v_total_events integer := 0;
  v_completion_pct numeric := NULL;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF NOT (
    public.is_platform_admin(v_uid)
    OR public.is_org_admin(v_uid, _org_id)
    OR EXISTS (
      SELECT 1
      FROM public.institutional_memberships im
      WHERE im.organization_id = _org_id
        AND im.user_id = v_uid
        AND im.role IN ('school_admin', 'educator')
        AND im.status = 'active'
    )
  ) THEN
    RAISE EXCEPTION 'Insufficient permissions for adaptive pedagogical recommendation';
  END IF;

  SELECT
    count(DISTINCT ee.user_id)::integer,
    count(*) FILTER (WHERE ee.event_type IN ('exercise_completed', 'module_completed', 'practice_completed'))::integer,
    count(*)::integer
  INTO v_contributors, v_completed_events, v_total_events
  FROM public.engagement_events ee
  JOIN public.institutional_memberships im
    ON im.user_id = ee.user_id
   AND im.organization_id = _org_id
   AND im.role = 'student'
   AND im.status = 'active'
  WHERE ee.created_at >= now() - interval '30 days'
    AND (_class_id IS NULL OR EXISTS (
      SELECT 1
      FROM public.class_memberships cm
      WHERE cm.class_id = _class_id
        AND cm.user_id = ee.user_id
    ));

  IF v_contributors < v_min_group THEN
    RETURN jsonb_build_object(
      'suppressed', true,
      'minimum_group_size', v_min_group,
      'active_contributors', NULL,
      'completion_rate_pct', NULL,
      'recommendation_code', 'cohort_activation_micropractice'
    );
  END IF;

  v_completion_pct := CASE
    WHEN v_total_events > 0 THEN round((v_completed_events::numeric / v_total_events::numeric) * 100, 1)
    ELSE 0
  END;

  RETURN jsonb_build_object(
    'suppressed', false,
    'minimum_group_size', v_min_group,
    'active_contributors', v_contributors,
    'completion_rate_pct', v_completion_pct,
    'recommendation_code', CASE
      WHEN v_completion_pct < 45 THEN 'reduce_cognitive_load_micropractice'
      WHEN v_completion_pct < 75 THEN 'spaced_retrieval_quiz_flashcards'
      ELSE 'transfer_applied_social_missions'
    END
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_pedagogical_adaptive_recommendation(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_pedagogical_adaptive_recommendation(uuid, uuid) TO authenticated;
