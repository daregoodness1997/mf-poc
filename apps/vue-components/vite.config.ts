import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'vueComponents',
      filename: 'remoteEntry.js',
      exposes: {
        './VButton':          './src/components/VButton.vue',
        './VCard':            './src/components/VCard.vue',
        './VInput':           './src/components/VInput.vue',
        './VModal':           './src/components/VModal.vue',
        './VBadge':           './src/components/VBadge.vue',
        './VSpinner':         './src/components/VSpinner.vue',
        './VueComponentsDemo':'./src/pages/VueComponentsDemo.vue',
        './mount':            './src/mount',
      },
      shared: ['vue', 'pinia'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server:  { port: 3007 },
  preview: { port: 3007 },
});
