import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}", "server/**/*.test.ts", "firestore.rules.test.ts"],
  },
  resolve: {
    alias: {
      "@nr1": path.resolve(__dirname, "./src/nr1"),
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
