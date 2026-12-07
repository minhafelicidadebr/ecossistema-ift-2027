import { createRoot } from "react-dom/client";
import { isDynamicImportError, triggerGuardedReload } from "./lib/lazyWithRetry";
import "./index.css";

// Garante que publicações novas apareçam imediatamente mesmo em navegadores
// que tinham um Service Worker antigo em cache, e recupera chunks obsoletos.
const SW_RELOAD_GUARD_KEY = "mf_sw_controller_reloaded_v2";

function triggerSingleCleanReload(guardKey: string): boolean {
  try {
    if (window.sessionStorage.getItem(guardKey) === "1") return false;
    window.sessionStorage.setItem(guardKey, "1");
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("vite:preloadError", (event) => {
    event.preventDefault();
    triggerGuardedReload();
  });

  if ("serviceWorker" in navigator) {
    if (import.meta.env.DEV) {
      // Em modo desenvolvimento, remove qualquer Service Worker residual que possa
      // interceptar módulos Vite (/src/App.tsx) com respostas antigas em cache.
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => {
          registrations.forEach((reg) => {
            void reg.unregister().catch(() => undefined);
          });
        })
        .catch(() => undefined);
    } else {
      let hadExistingController = Boolean(navigator.serviceWorker.controller);

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (hadExistingController) {
          triggerSingleCleanReload(SW_RELOAD_GUARD_KEY);
        } else {
          hadExistingController = true;
        }
      });

      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => {
          registrations.forEach((reg) => {
            reg.update().catch(() => {
              // Ignora erro transitório de rede durante verificação de SW
            });
          });
        })
        .catch(() => {
          // Ignora ambientes sem permissão de SW
        });
    }
  }
}

const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

function renderConfigError(message: string) {
  root.render(
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        background: "#faf7f2",
        color: "#1f2937",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 480 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
          Não foi possível carregar a plataforma
        </h1>
        <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 16 }}>
          O servidor atualizou os módulos da aplicação. Clique abaixo para recarregar
          a versão mais recente.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            padding: "10px 20px",
            borderRadius: 10,
            border: "none",
            background: "#0f766e",
            color: "#ffffff",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            marginBottom: 14,
          }}
        >
          Recarregar plataforma
        </button>
        <p style={{ fontSize: 11, color: "#9ca3af" }}>{message}</p>
      </div>
    </div>,
  );
}

async function bootstrapApp() {
  try {
    const { default: App } = await import("./App.tsx");
    try {
      window.sessionStorage.removeItem(SW_RELOAD_GUARD_KEY);
      window.sessionStorage.removeItem("mf_dynamic_import_reload_ts");
    } catch {
      // Ignore storage errors
    }
    root.render(<App />);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Erro desconhecido";
    if (isDynamicImportError(error)) {
      // Aguarda brevemente o Vite finalizar otimização/reinício e tenta recarregar uma vez com cooldown
      await new Promise((resolve) => window.setTimeout(resolve, 450));
      if (triggerGuardedReload()) {
        return;
      }
    }
    console.error("Falha ao iniciar o aplicativo:", error);
    renderConfigError(msg);
  }
}

void bootstrapApp();
