import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'auth',
      filename: 'remoteEntry.js',
      // Consume the shared React component library remote
      remotes: {
        components: process.env.VITE_REMOTE_COMPONENTS || 'http://localhost:3003/assets/remoteEntry.js',
      },
      exposes: {
        './LoginPage':    './src/pages/LoginPage',
        './RegisterPage': './src/pages/RegisterPage',
        './AuthProvider': './src/AuthProvider',
        './authService':  './src/authService',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: { port: 3001 },
  preview: { port: 3001 },
});
