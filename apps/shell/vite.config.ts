import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

// Remote URLs are read from environment variables so you can override per-environment.
// Defaults point to local preview servers that must be running before the shell starts.
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      remotes: {
        auth:          process.env.VITE_REMOTE_AUTH         || 'http://localhost:3001/assets/remoteEntry.js',
        dashboard:     process.env.VITE_REMOTE_DASHBOARD    || 'http://localhost:3002/assets/remoteEntry.js',
        components:    process.env.VITE_REMOTE_COMPONENTS   || 'http://localhost:3003/assets/remoteEntry.js',
        // Webpack (Angular) remotes must use format:'var' so the Vite runtime
        // loads remoteEntry.js via <script> tag and reads window[remoteName].
        // The default format:'esm' tries import(url) which returns {} for webpack
        // var-format bundles, causing "lib.init is not a function".
        charts: {
          external: process.env.VITE_REMOTE_CHARTS || 'http://localhost:3004/remoteEntry.js',
          from: 'webpack',
          format: 'var',
          externalType: 'url',
        },
        sharedUtils:   process.env.VITE_REMOTE_SHARED_UTILS || 'http://localhost:3005/assets/remoteEntry.js',
        sales:         process.env.VITE_REMOTE_SALES        || 'http://localhost:3006/assets/remoteEntry.js',
        vueComponents: process.env.VITE_REMOTE_VUE_COMPONENTS || 'http://localhost:3007/assets/remoteEntry.js',
        ngComponents: {
          external: process.env.VITE_REMOTE_NG_COMPONENTS || 'http://localhost:3008/remoteEntry.js',
          from: 'webpack',
          format: 'var',
          externalType: 'url',
        },
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 3000,
  },
});
