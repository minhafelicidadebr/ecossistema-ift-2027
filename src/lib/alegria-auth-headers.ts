import { supabase } from "@/integrations/supabase/client";

/**
 * Cabeçalho de autorização para as rotas de IA da AlegrIA (/api/alegria/*).
 * O servidor exige a sessão do usuário e desconta a cota diária do plano.
 * Sem sessão, devolve objeto vazio: o servidor responde 401 e cada tela mostra
 * a resposta do acervo verificado (prévia local) em vez da IA ao vivo.
 */
export async function getAlegriaAuthHeaders(): Promise<Record<string, string>> {
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {};
  } catch {
    return {};
  }
}
