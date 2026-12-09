import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const REPO_BASE = '/english-learn-by-myself/';

export default defineConfig({
  base: REPO_BASE,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'icons/icon-192.png',
        'icons/icon-512.png',
        'images/level-beginner.jpg',
        'images/level-intermediate.jpg',
        'images/level-advanced.jpg',
      ],
      manifest: {
        name: 'Nativa — ไต่ระดับอังกฤษสู่ Native',
        short_name: 'Nativa',
        description:
          'เว็บแอป PWA เรียนภาษาอังกฤษแบบไต่ระดับ A1 ถึง C2 ฝึกฟัง เชื่อมเสียง และพูดได้เป็นธรรมชาติแบบเจ้าของภาษา',
        theme_color: '#C7D2C6',
        background_color: '#EAEFE9',
        display: 'standalone',
        orientation: 'portrait-primary',
        lang: 'th',
        start_url: REPO_BASE,
        scope: REPO_BASE,
        categories: ['education', 'lifestyle'],
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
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
        enabled: true,
      },
    }),
  ],
});
