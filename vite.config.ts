import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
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
        },
      },
    },
  },
});
