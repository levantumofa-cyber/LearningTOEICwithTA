import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Có bản mới thì hỏi người học (UpdateToast), không tự tải lại trang giữa lúc đang làm đề.
      registerType: 'prompt',
      injectRegister: false,
      // Manifest viết tay ở public/manifest.webmanifest.
      manifest: false,
      workbox: {
        // Lưu sẵn cả app, ngân hàng đề và ảnh Part 1 (khoảng 6,6 MB) để học được khi mất mạng.
        globPatterns: ['**/*.{js,css,html,webp,png,webmanifest}'],
        globIgnores: ['screenshots/**'],
        cleanupOutdatedCaches: true,
        navigateFallback: 'index.html',
        // /__/auth/... là trang đăng nhập Google do Firebase Hosting phục vụ, không được trả về index.html.
        navigateFallbackDenylist: [/^\/__\//],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.googleapis.com',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'google-fonts-css' },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.gstatic.com',
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-files',
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
        ],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('firebase')) return 'vendor-firebase';
            if (id.includes('@google/genai')) return 'vendor-genai';
            if (id.includes('lucide-react')) return 'vendor-icons';
            return 'vendor-react';
          }
          if (id.includes('src/data/test1') || id.includes('src/data/test2')) return 'toeic-bank-1-2';
          if (id.includes('src/data/test3') || id.includes('src/data/test4')) return 'toeic-bank-3-4';
          if (id.includes('src/data/test5') || id.includes('src/data/test6')) return 'toeic-bank-5-6';
          if (id.includes('src/data/test7') || id.includes('src/data/test8')) return 'toeic-bank-7-8';
          if (id.includes('src/data/trend2026')) return 'toeic-bank-trend-2026';
          if (id.includes('src/data/part1Scenes')) return 'toeic-scenes';
          if (id.includes('src/data/aptis')) return 'aptis-bank';
        },
      },
    },
  },
});
