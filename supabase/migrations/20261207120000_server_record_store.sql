-- Persistência dos registros do servidor Express (leads, cotações, NR-1,
-- engajamento familiar) que antes iam para arquivos JSON no disco.
--
-- POR QUE
-- No Cloud Run o disco do contêiner é temporário: `data/*.json` e
-- `.data/*.json` eram apagados a cada publicação, reinício ou nova instância.
--
-- MODELO DE ACESSO (sem service role — invariante do projeto)
-- - `server_records` e `server_store_secret` têm RLS ligada e NENHUMA policy:
--   anon e authenticated não leem nem escrevem diretamente.
-- - O servidor chama três RPCs SECURITY DEFINER com a chave pública (anon)
--   e um segredo de servidor (`IFT_SERVER_STORE_SECRET`). A RPC compara o
--   SHA-256 do segredo com o hash guardado em `server_store_secret`; sem o
--   segredo certo, a chamada falha com 42501 antes de tocar em qualquer dado.
-- - O segredo nunca fica no banco em texto: só o hash.
--
-- ETAPA 1 de 2: armazenamento genérico (coleção + id + jsonb) para acabar com a
-- perda de dados já. O esquema tipado do NR-1 (organizações, ciclos, respostas)
-- vem numa migration própria, sem depender desta.

CREATE TABLE IF NOT EXISTS public.server_records (
  collection text NOT NULL CHECK (collection IN (
    'ecosystem_leads',
    'perma_leads',
    'family_engagements',
    'nr1_leads',
    'nr1_survey_responses',
    'nr1_documents',
    'nr1_subscription_intents',
    'saas_quotes'
  )),
  id text NOT NULL CHECK (char_length(id) BETWEEN 1 AND 120),
  data jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (collection, id)
);

CREATE INDEX IF NOT EXISTS server_records_collection_created_idx
  ON public.server_records (collection, created_at DESC);

-- Filtros por campo (ex.: respostas NR-1 por token) usam data @> {...}.
CREATE INDEX IF NOT EXISTS server_records_data_gin_idx
  ON public.server_records USING gin (data jsonb_path_ops);

ALTER TABLE public.server_records ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.server_records FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.server_records TO service_role;

CREATE TABLE IF NOT EXISTS public.server_store_secret (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  secret_sha256 text NOT NULL CHECK (secret_sha256 ~ '^[0-9a-f]{64}$'),
  rotated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.server_store_secret ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.server_store_secret FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.server_store_secret TO service_role;

-- ─── Guarda do segredo ──────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.assert_server_store_secret(p_secret text)
RETURNS void
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _expected text;
BEGIN
  SELECT secret_sha256 INTO _expected FROM public.server_store_secret WHERE id = 1;
  -- Sem segredo configurado = fechado. Segredo curto = fechado.
  IF _expected IS NULL
     OR p_secret IS NULL
     OR char_length(p_secret) < 32
     OR encode(sha256(convert_to(p_secret, 'UTF8')), 'hex') <> _expected THEN
    RAISE EXCEPTION 'server store secret rejected' USING ERRCODE = '42501';
  END IF;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.assert_server_store_secret(text) FROM PUBLIC, anon, authenticated;

-- ─── RPCs do servidor ───────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.server_record_put(
  p_secret text,
  p_collection text,
  p_id text,
  p_data jsonb
)
RETURNS void
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM public.assert_server_store_secret(p_secret);
  IF p_data IS NULL OR jsonb_typeof(p_data) <> 'object' THEN
    RAISE EXCEPTION 'p_data must be a JSON object' USING ERRCODE = '22023';
  END IF;
  IF pg_column_size(p_data) > 262144 THEN
    RAISE EXCEPTION 'record too large' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.server_records (collection, id, data)
  VALUES (p_collection, p_id, p_data)
  ON CONFLICT (collection, id)
  DO UPDATE SET data = EXCLUDED.data, updated_at = now();
END;
$$;

CREATE OR REPLACE FUNCTION public.server_record_list(
  p_secret text,
  p_collection text,
  p_match jsonb DEFAULT '{}'::jsonb,
  p_limit integer DEFAULT 5000
)
RETURNS TABLE (id text, data jsonb, created_at timestamptz, updated_at timestamptz)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM public.assert_server_store_secret(p_secret);
  RETURN QUERY
    SELECT r.id, r.data, r.created_at, r.updated_at
    FROM public.server_records r
    WHERE r.collection = p_collection
      AND r.data @> COALESCE(p_match, '{}'::jsonb)
    ORDER BY r.created_at DESC, r.id DESC
    LIMIT LEAST(GREATEST(COALESCE(p_limit, 5000), 1), 5000);
END;
$$;

CREATE OR REPLACE FUNCTION public.server_record_delete(
  p_secret text,
  p_collection text,
  p_id text
)
RETURNS boolean
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _deleted integer;
BEGIN
  PERFORM public.assert_server_store_secret(p_secret);
  DELETE FROM public.server_records
  WHERE collection = p_collection AND id = p_id;
  GET DIAGNOSTICS _deleted = ROW_COUNT;
  RETURN _deleted > 0;
END;
$$;

-- O servidor chama com a chave anon; o segredo é a autorização real.
REVOKE EXECUTE ON FUNCTION public.server_record_put(text, text, text, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.server_record_list(text, text, jsonb, integer) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.server_record_delete(text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.server_record_put(text, text, text, jsonb) TO anon, service_role;
GRANT EXECUTE ON FUNCTION public.server_record_list(text, text, jsonb, integer) TO anon, service_role;
GRANT EXECUTE ON FUNCTION public.server_record_delete(text, text, text) TO anon, service_role;

-- CONFIGURAÇÃO (uma vez, no SQL editor, com o mesmo valor de IFT_SERVER_STORE_SECRET
-- definido no Cloud Run / AI Studio Secrets; gere com `openssl rand -hex 32`):
-- INSERT INTO public.server_store_secret (id, secret_sha256)
-- VALUES (1, encode(sha256(convert_to('<SEGREDO>', 'UTF8')), 'hex'))
-- ON CONFLICT (id) DO UPDATE SET secret_sha256 = EXCLUDED.secret_sha256, rotated_at = now();
-- NOTIFY pgrst, 'reload schema';

-- VERIFICAÇÃO (rodar após aplicar):
-- SELECT has_table_privilege('anon', 'public.server_records', 'SELECT');                 -- false
-- SELECT has_table_privilege('authenticated', 'public.server_records', 'SELECT');        -- false
-- SELECT has_table_privilege('anon', 'public.server_store_secret', 'SELECT');            -- false
-- SELECT has_function_privilege('anon', 'public.assert_server_store_secret(text)', 'EXECUTE');            -- false
-- SELECT has_function_privilege('authenticated', 'public.server_record_list(text, text, jsonb, integer)', 'EXECUTE'); -- false
-- SELECT has_function_privilege('anon', 'public.server_record_list(text, text, jsonb, integer)', 'EXECUTE');          -- true
-- SELECT public.server_record_list('errado-errado-errado-errado-errado', 'nr1_leads');   -- ERRO 42501
