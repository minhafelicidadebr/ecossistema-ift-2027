import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import firebaseRulesPlugin from "@firebase/eslint-plugin-security-rules";

export default tseslint.config(
  // `supabase/.temp` guarda artefatos gerados pelo Supabase CLI ao subir o
  // stack local (inclusive bundles minificados do edge runtime). Não é código
  // do projeto e não deve derrubar o gate de qualidade de quem roda o ambiente
  // local — TRUST-1.1B.
  // `.trust1-*` são diretórios de trabalho e evidência das ondas TRUST (também
  // no .gitignore). Guardam snapshots de schema e tipos gerados para comparação
  // — não são código do projeto — TRUST-1.5.
  // `dev-dist` guarda o service worker Workbox gerado pelo vite-plugin-pwa em dev.
  { ignores: ["dist/**/*", "dev-dist/**/*", "supabase/.temp/**/*", ".trust1-*/**/*"] },
  firebaseRulesPlugin.configs["flat/recommended"],
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
  {
    files: ["src/components/ui/**/*.{ts,tsx}"],
    rules: {
      // shadcn/ui intentionally colocates variant helpers and primitives.
      "react-refresh/only-export-components": "off",
    },
  },
  {
    files: [
      "src/components/learning/LearningFX.tsx",
      "src/components/learning/NarrativeJourney.tsx",
      "src/components/learning/NeonConfettiFX.tsx",
    ],
    rules: {
      // These learning kits intentionally colocate visual primitives, hooks, and reusable content definitions.
      "react-refresh/only-export-components": "off",
    },
  },
  {
    files: ["src/contexts/DashboardContext.tsx"],
    rules: {
      // TRUST-1.3: Provider e hook de acesso ficam intencionalmente no mesmo
      // arquivo — é a fonte canônica única de contexto institucional, e o
      // hook de compatibilidade (useDashboardContext.ts) só reexporta daqui.
      "react-refresh/only-export-components": "off",
    },
  },
  {
    files: ["src/nr1/**/*.{ts,tsx}"],
    rules: {
      // Imported isolated NR-1 module (bounded context) includes shadcn/ui primitives,
      // router compat shims, and legacy @ts-nocheck / any types from nr1dafelicidade.
      "react-refresh/only-export-components": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "no-empty": "off",
    },
  },
);
