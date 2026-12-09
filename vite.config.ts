import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import path from "node:path";
import { fileURLToPath } from "node:url";

// O CLI do Vite (vite / vite preview) só atende hosts locais. O preview do
// AI Studio passa pelo server.ts (middleware), que tem configuração própria.
const ALLOWED_HOSTS = ["localhost", "127.0.0.1"];

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: ALLOWED_HOSTS,
    hmr: false,
    ws: false,
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: ALLOWED_HOSTS,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.png",
        "apple-touch-icon.png",
        "pwa-192x192.png",
        "pwa-512x512.png",
        "pwa-maskable-512x512.png",
      ],
      manifest: {
        id: "/",
        name: "Minha Felicidade — Ciência do Bem-Estar",
        short_name: "Felicidade",
        description:
          "Plataforma educacional SaaS de ciência do bem-estar para redes escolares, educadores e adolescentes.",
        lang: "pt-BR",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait-primary",
        theme_color: "#0F141D",
        background_color: "#0F141D",
        categories: ["education", "health", "lifestyle"],
        icons: [
          {
            src: "/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/pwa-maskable-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
        shortcuts: [
          {
            name: "Minha Jornada",
            short_name: "Jornada",
            url: "/inicio",
            icons: [{ src: "/pwa-192x192.png", sizes: "192x192", type: "image/png" }],
          },
          {
            name: "Portal Escolas",
            short_name: "Escolas",
            url: "/escolas",
            icons: [{ src: "/pwa-192x192.png", sizes: "192x192", type: "image/png" }],
          },
          {
            name: "Auditoria SaaS",
            short_name: "Auditoria",
            url: "/auditoria-saas",
            icons: [{ src: "/pwa-192x192.png", sizes: "192x192", type: "image/png" }],
          },
        ],
      },
      workbox: {
        // Atualização imediata em publicações: nunca aprisiona index.html nem
        // centenas de chunks JS no precache. Navegações usam NetworkFirst para
        // exibir novas versões assim que publicadas, mantendo suporte PWA/ícones.
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        navigateFallback: null,
        globPatterns: ["favicon.png", "apple-touch-icon.png", "pwa-*.png", "manifest.webmanifest"],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: {
              cacheName: "app-shell-navigation-v2",
              networkTimeoutSeconds: 4,
              cacheableResponse: {
                statuses: [200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-stylesheets",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-webfonts",
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
        type: "module",
      },
    }),
  ],
  build: {
    sourcemap: false,
    target: "es2020",
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        chunkFileNames: (chunkInfo) => {
          const safeName = chunkInfo.name.replace(/Error/gi, "Alert");
          return `assets/${safeName}-[hash].js`;
        },
      },
    },
  },
  resolve: {
    dedupe: ["react", "react-dom", "react-router-dom"],
    alias: {
      "@nr1": path.resolve(rootDir, "./src/nr1"),
      "@": path.resolve(rootDir, "./src"),
    },
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "react-router-dom",
      "@tanstack/react-query",
      "framer-motion",
      "lucide-react",
      "sonner",
      "clsx",
      "tailwind-merge",
      "class-variance-authority",
      "@radix-ui/react-tooltip",
      "@radix-ui/react-toast",
      "@radix-ui/react-dialog",
      "@supabase/supabase-js",
      "firebase/app",
      "firebase/auth",
      "firebase/firestore",
    ],
  },
});
