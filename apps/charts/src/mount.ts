/**
 * mount.ts
 * Exposes mount / unmount helpers so the React shell can embed
 * this Angular micro-frontend into a plain DOM element.
 */
import 'zone.js';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { NgModule, Component, ViewEncapsulation } from '@angular/core';
import { BrowserModule }  from '@angular/platform-browser';
import ChartsPageComponent from './app/pages/charts-page.component';

let platform: ReturnType<typeof platformBrowserDynamic> | null = null;

export async function mount(el: HTMLElement) {
  el.innerHTML = '';
  const host = document.createElement('mf-charts-root');
  el.appendChild(host);

  @Component({ selector: 'mf-charts-root', template: '<app-charts-page></app-charts-page>', encapsulation: ViewEncapsulation.None })
  class MountComponent {}

  @NgModule({
    imports:      [BrowserModule, ChartsPageComponent],
    declarations: [MountComponent],
    bootstrap:    [MountComponent],
  })
  class MountModule {}

  platform = platformBrowserDynamic();
  await platform.bootstrapModule(MountModule);
}

export function unmount() {
  platform?.destroy();
  platform = null;
}
