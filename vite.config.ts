import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@nr1": path.resolve(__dirname, "./src/nr1"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
    hmr: false,
    allowedHosts: true,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
