/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Values from src/styles/tokens.css: --color-sky (theme bar) and --color-bg (splash background).
const THEME_COLOR = '#c4623f';
const BACKGROUND_COLOR = '#faf9f5';

export default defineConfig({
  // Relative base: the static build works from any sub-path (HashRouter handles routing).
  base: './',
  plugins: [
    react(),
    VitePWA({
      // 'prompt': a new version waits for the "Recharger" toast, never reloads mid-lesson.
      registerType: 'prompt',
      // Registration is done in src/pwa/registerPwa.ts (virtual:pwa-register) for the toasts.
      injectRegister: false,
      manifest: {
        id: './',
        name: 'Pocket Academy',
        short_name: 'Pocket Acad.',
        description: 'Les cours de Claude Academy en petites leçons, pour préparer les quiz officiels depuis ton téléphone.',
        lang: 'fr',
        dir: 'ltr',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        scope: './',
        theme_color: THEME_COLOR,
        background_color: BACKGROUND_COLOR,
        categories: ['education'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache everything the app can need offline: shell, every lazy course chunk, fonts, icons.
        globPatterns: ['**/*.{html,js,css,woff2,png,svg,webmanifest,txt}'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        // First install controls the open page at once (offline right away). No skipWaiting:
        // an update waits until the learner accepts it (SKIP_WAITING message from updateSW).
        clientsClaim: true,
      },
    }),
  ],
  test: {
    testTimeout: 20000,
    hookTimeout: 20000,
    environment: 'jsdom',
    globals: false,
    include: ['tests/**/*.test.{ts,tsx}', 'src/**/*.test.{ts,tsx}'],
    coverage: { provider: 'v8', include: ['src/**'] },
  },
});
