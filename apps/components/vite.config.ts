import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'components',
      filename: 'remoteEntry.js',
      exposes: {
        './Button':         './src/components/Button',
        './Card':           './src/components/Card',
        './Input':          './src/components/Input',
        './Modal':          './src/components/Modal',
        './Badge':          './src/components/Badge',
        './Spinner':        './src/components/Spinner',
        './ComponentsDemo': './src/pages/ComponentsDemo',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: { port: 3003 },
  preview: { port: 3003 },
});
