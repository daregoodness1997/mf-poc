import { defineConfig } from 'vite';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    federation({
      name: 'sharedUtils',
      filename: 'remoteEntry.js',
      exposes: {
        './utils':      './src/utils/index',
        './api':        './src/utils/api',
        './auth':       './src/utils/auth',
        './formatters': './src/utils/formatters',
        './validators': './src/utils/validators',
        './store':      './src/store/index',
      },
      shared: ['zustand'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: './src/index.ts',
    },
  },
  server: { port: 3005 },
  preview: { port: 3005 },
});
