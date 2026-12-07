import { existsSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Post-install build-size optimizer for production publishing (<250 MB limit).
 * Removes third-party debug source maps (*.map), package README/CHANGELOG docs,
 * React Native / UMD / legacy Firebase v8 compat bundles, and unused Firebase
 * product SDKs that are never imported by this app (we only use modular
 * firebase/app, firebase/auth, and firebase/firestore).
 */
const ROOT_NM = join(process.cwd(), "node_modules");

// No CI (GitHub Actions define CI=true) a otimização não serve para nada e
// quebra os testes: o Vitest resolve pacotes como lucide-react, recharts e
// jspdf pelos builds CJS/UMD que este script apaga. Ela só é útil no build de
// publicação (limite de 250 MB do AI Studio).
if (process.env.CI === "true" || process.env.SKIP_NODE_MODULES_STRIP === "1") {
  console.log("[strip-node-modules] pulado (CI ou SKIP_NODE_MODULES_STRIP=1).");
  process.exit(0);
}

const UNUSED_SUBDIRS = [
  "firebase/compat",
  "firebase/crashlytics",
  "firebase/database",
  "firebase/storage",
  "firebase/messaging",
  "firebase/analytics",
  "firebase/performance",
  "firebase/remote-config",
  "firebase/data-connect",
  "firebase/ai",
  "@firebase/crashlytics",
  "@firebase/database",
  "@firebase/database-compat",
  "@firebase/ai",
  "@firebase/storage",
  "@firebase/storage-compat",
  "@firebase/data-connect",
  "@firebase/messaging",
  "@firebase/messaging-compat",
  "@firebase/remote-config",
  "@firebase/remote-config-compat",
  "@firebase/analytics",
  "@firebase/analytics-compat",
  "@firebase/performance",
  "@firebase/performance-compat",
  "@firebase/app-check",
  "@firebase/app-check-compat",
  "@firebase/app-compat",
  "@firebase/auth-compat",
  "@firebase/firestore-compat",
  "@firebase/functions",
  "@firebase/functions-compat",
  "@firebase/firestore/dist/intermediate",
  "@firebase/firestore/dist/lite",
  "@firebase/firestore/dist/firestore",
  "@firebase/auth/dist/cordova",
  "@firebase/auth/dist/rn",
  "@firebase/auth/dist/web-extension-esm",
  "@firebase/auth/dist/web-extension-cjs",
  "@firebase/auth/dist/browser-cjs",
  "@firebase/auth/dist/node",
  "@firebase/auth/dist/node-esm",
  "@firebase/auth/dist/src",
  "@opentelemetry",
  "@grpc",
  "lucide-react/dist/umd",
  "lucide-react/dist/cjs",
  "react-dom/umd",
  "react/umd",
  "recharts/umd",
  "recharts/lib",
  "framer-motion/dist/cjs",
  "@supabase/supabase-js/dist/umd",
  "@supabase/auth-js/dist/main",
  "@supabase/realtime-js/dist/main",
  "@tanstack/query-core/build/legacy",
  "@tanstack/react-query/build/legacy",
  "@tanstack/react-query/build/codemods",
  "@google/genai/dist/web",
  "@google/genai/dist/vertex_internal",
  "zod/src",
  "typescript/lib/cs",
  "typescript/lib/de",
  "typescript/lib/es",
  "typescript/lib/fr",
  "typescript/lib/it",
  "typescript/lib/ja",
  "typescript/lib/ko",
  "typescript/lib/pl",
  "typescript/lib/pt-br",
  "typescript/lib/ru",
  "typescript/lib/tr",
  "typescript/lib/zh-cn",
  "typescript/lib/zh-tw",
];

const UNUSED_FILES = [
  "firebase/firebase-compat.js",
  "firebase/firebase-firestore.js",
  "firebase/firebase-firestore-lite.js",
  "firebase/firebase-firestore-compat.js",
  "firebase/firebase-firestore-pipelines.js",
  "firebase/firebase-firestore-lite-pipelines.js",
  "firebase/firebase-auth.js",
  "firebase/firebase-auth-compat.js",
  "firebase/firebase-database.js",
  "firebase/firebase-database-compat.js",
  "firebase/firebase-crashlytics.js",
  "firebase/firebase-storage.js",
  "firebase/firebase-storage-compat.js",
  "firebase/firebase-messaging.js",
  "firebase/firebase-messaging-compat.js",
  "firebase/firebase-analytics.js",
  "firebase/firebase-analytics-compat.js",
  "firebase/firebase-performance.js",
  "firebase/firebase-performance-compat.js",
  "firebase/firebase-remote-config.js",
  "firebase/firebase-remote-config-compat.js",
  "firebase/firebase-app.js",
  "firebase/firebase-app-compat.js",
  "firebase/firebase-app-check.js",
  "firebase/firebase-app-check-compat.js",
  "firebase/firebase-functions.js",
  "firebase/firebase-functions-compat.js",
  "jspdf/dist/jspdf.umd.js",
  "jspdf/dist/jspdf.umd.min.js",
  "jspdf/dist/jspdf.node.js",
  "jspdf/dist/jspdf.node.min.js",
  "jspdf/dist/polyfills.umd.js",
  "lucide-react/dist/lucide-react.prefixed.d.ts",
  "lucide-react/dist/lucide-react.suffixed.d.ts",
  "lucide-react/dynamicIconImports.d.ts",
  "@google/genai/dist/index.cjs",
  "framer-motion/dist/framer-motion.dev.js",
  "framer-motion/dist/framer-motion.js",
  "pptxgenjs/dist/pptxgen.bundle.js",
  "pptxgenjs/dist/pptxgen.cjs.js",
  "pptxgenjs/dist/pptxgen.min.js",
  "@firebase/firestore/dist/index.cjs.js",
  "@firebase/firestore/dist/internal.pipelines.d.ts",
  "@firebase/firestore/dist/private.pipelines.d.ts",
  "@firebase/firestore/dist/pipelines_extra_lib.txt",
];

function dirBytes(p) {
  let bytes = 0;
  try {
    const st = statSync(p);
    if (st.isFile()) return st.size;
    if (st.isDirectory()) {
      for (const e of readdirSync(p, { withFileTypes: true })) {
        bytes += dirBytes(join(p, e.name));
      }
    }
  } catch {
    // ignore
  }
  return bytes;
}

let removedCount = 0;
let savedBytes = 0;

for (const rel of UNUSED_SUBDIRS) {
  const full = join(ROOT_NM, rel);
  if (existsSync(full)) {
    savedBytes += dirBytes(full);
    rmSync(full, { recursive: true, force: true });
    removedCount += 1;
  }
}

for (const rel of UNUSED_FILES) {
  const full = join(ROOT_NM, rel);
  if (existsSync(full)) {
    savedBytes += dirBytes(full);
    rmSync(full, { force: true });
    removedCount += 1;
  }
}

const DOC_FILENAMES = new Set([
  "readme.md",
  "changelog.md",
  "history.md",
  "contributing.md",
  "security.md",
  "code_of_conduct.md",
  "authors.md",
  "roadmap.md",
]);

function walkAndStrip(dir) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  const normalizedDir = dir.replace(/\\/g, "/");
  const isFirestoreDist = normalizedDir.endsWith("/@firebase/firestore/dist");

  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkAndStrip(full);
    } else if (entry.isFile()) {
      const lower = entry.name.toLowerCase();
      const shouldDelete =
        lower.endsWith(".map") ||
        DOC_FILENAMES.has(lower) ||
        lower.endsWith(".rn.js") ||
        lower.endsWith(".rn.cjs.js") ||
        lower.endsWith(".rn.esm.js") ||
        (isFirestoreDist &&
          (lower.includes(".node.") ||
            lower.startsWith("pipelines.") ||
            lower.endsWith(".cjs.js")));

      if (shouldDelete) {
        try {
          savedBytes += statSync(full).size;
          rmSync(full, { force: true });
          removedCount += 1;
        } catch {
          // ignore
        }
      }
    }
  }
}

if (existsSync(ROOT_NM)) {
  walkAndStrip(ROOT_NM);
}

if (removedCount > 0) {
  console.log(
    `[postinstall] Trimmed ${removedCount} non-runtime files/dirs from node_modules (${(savedBytes / 1024 / 1024).toFixed(1)} MB saved).`,
  );
}
