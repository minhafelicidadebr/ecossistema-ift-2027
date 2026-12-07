/**
 * Sessão em memória do Estúdio Educador IA.
 * Mantém o token Bearer assinado pelo servidor estritamente na memória JS (nunca em localStorage/sessionStorage),
 * preservando a sessão durante toda a navegação SPA sem re-solicitar a senha ao alternar páginas.
 */

let inMemoryStudioToken: string | null = null;

export function getEducatorStudioToken(): string | null {
  return inMemoryStudioToken;
}

export function isEducatorStudioUnlocked(): boolean {
  return Boolean(inMemoryStudioToken);
}

export function setEducatorStudioToken(token: string | null): void {
  inMemoryStudioToken = token && token.trim().length > 0 ? token.trim() : null;
}

export function clearEducatorStudioSession(): void {
  inMemoryStudioToken = null;
}

export async function unlockEducatorStudioOnServer(
  passphrase: string,
): Promise<{ ok: true; token: string } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/educator-studio/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passphrase }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      token?: string;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.token) {
      return {
        ok: false,
        error:
          data.error ||
          "Senha institucional incorreta. Verifique com a coordenação e tente novamente.",
      };
    }
    setEducatorStudioToken(data.token);
    return { ok: true, token: data.token };
  } catch {
    return {
      ok: false,
      error: "Não foi possível conectar ao servidor para validar a senha. Tente novamente.",
    };
  }
}
