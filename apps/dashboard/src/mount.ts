/**
 * mount.ts
 * Exposes mount / unmount helpers so the React shell can embed
 * this Vue micro-frontend into a plain DOM element.
 */
import { createApp, type App as VueApp } from 'vue';
import { createPinia } from 'pinia';
import Dashboard from './pages/Dashboard.vue';

let app: VueApp | null = null;

export function mount(el: HTMLElement) {
  app = createApp(Dashboard);
  app.use(createPinia());
  app.mount(el);
}

export function unmount() {
  app?.unmount();
  app = null;
}
