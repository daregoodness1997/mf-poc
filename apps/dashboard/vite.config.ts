import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'dashboard',
      filename: 'remoteEntry.js',
      exposes: {
        './Dashboard':    './src/pages/Dashboard.vue',
        './StatsCard':    './src/components/StatsCard.vue',
        './ActivityFeed': './src/components/ActivityFeed.vue',
        // Export a mount/unmount helper so React shell can embed this Vue app
        './mount':        './src/mount',
      },
      shared: ['vue', 'vue-router', 'pinia'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: { port: 3002 },
  preview: { port: 3002 },
});
