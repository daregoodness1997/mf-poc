/**
 * mount.ts
 * Exposes mount / unmount helpers so the React shell can embed
 * this Vue 3 component library demo into a plain DOM element.
 */
import { createApp, type App as VueApp } from 'vue';
import { createPinia } from 'pinia';
import VueComponentsDemo from './pages/VueComponentsDemo.vue';

let app: VueApp | null = null;

export function mount(el: HTMLElement): () => void {
  el.innerHTML = '';
  app = createApp(VueComponentsDemo);
  app.use(createPinia());
  app.mount(el);
  return () => {
    app?.unmount();
    app = null;
  };
}

export function unmount() {
  app?.unmount();
  app = null;
}
