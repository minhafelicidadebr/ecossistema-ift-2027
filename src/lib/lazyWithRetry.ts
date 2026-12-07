import { lazy, type ComponentType, type LazyExoticComponent } from "react";

const RELOAD_GUARD_KEY = "mf_dynamic_import_reload_ts";
const RELOAD_COOLDOWN_MS = 15_000;

export function isDynamicImportError(error: unknown): boolean {
  if (!error) return false;
  const message =
    error instanceof Error
      ? `${error.name}: ${error.message}`
      : typeof error === "string"
        ? error
        : "";
  const lower = message.toLowerCase();
  return (
    lower.includes("failed to fetch dynamically imported module") ||
    lower.includes("importing a module script failed") ||
    lower.includes("error loading dynamically imported module") ||
    lower.includes("loading chunk") ||
    lower.includes("loading css chunk")
  );
}

export function triggerGuardedReload(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.sessionStorage.getItem(RELOAD_GUARD_KEY);
    const lastTs = raw ? Number(raw) : 0;
    const now = Date.now();
    if (Number.isFinite(lastTs) && now - lastTs < RELOAD_COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(now));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

/**
 * Resilient wrapper around React.lazy:
 * 1) Retries transient Vite dev-server / network module fetches twice with short backoff.
 * 2) If a stale bundle/module graph mismatch persists, triggers a single guarded page reload.
 */
export function lazyWithRetry<T extends ComponentType<unknown>>(
  factory: () => Promise<{ default: T }>,
): LazyExoticComponent<T> {
  return lazy(async () => {
    const delays = [300, 750];
    let lastError: unknown;

    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        return await factory();
      } catch (err) {
        lastError = err;
        if (!isDynamicImportError(err)) {
          throw err;
        }
        if (attempt < delays.length) {
          await wait(delays[attempt]);
        }
      }
    }

    if (isDynamicImportError(lastError) && triggerGuardedReload()) {
      // Keep Suspense fallback mounted while browser reloads cleanly
      return new Promise<{ default: T }>(() => {});
    }

    throw lastError;
  });
}
