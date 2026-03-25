import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'sales',
      filename: 'remoteEntry.js',
      // Consume shared component & utility remotes
      remotes: {
        components:  process.env.VITE_REMOTE_COMPONENTS   || 'http://localhost:3003/assets/remoteEntry.js',
        sharedUtils: process.env.VITE_REMOTE_SHARED_UTILS || 'http://localhost:3005/assets/remoteEntry.js',
      },
      exposes: {
        './SalesDashboard': './src/pages/SalesDashboard',
        './SalesTable':     './src/pages/SalesTable',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server:  { port: 3006 },
  preview: { port: 3006 },
});
