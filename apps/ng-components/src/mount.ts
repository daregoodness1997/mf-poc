/**
 * mount.ts — lets the React shell embed this Angular micro-frontend
 * into a plain DOM element.
 */
import 'zone.js';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { NgModule, Component }    from '@angular/core';
import { BrowserModule }          from '@angular/platform-browser';
import NgComponentsDemoComponent  from './app/pages/ng-components-demo.component';

let platform: ReturnType<typeof platformBrowserDynamic> | null = null;

export async function mount(el: HTMLElement): Promise<() => void> {
  el.innerHTML = '';
  const host = document.createElement('app-ng-mount-root');
  el.appendChild(host);

  @Component({
    selector: 'app-ng-mount-root',
    template: '<app-ng-components-demo></app-ng-components-demo>',
  })
  class MountRootComponent {}

  @NgModule({
    declarations: [MountRootComponent],
    imports:      [BrowserModule, NgComponentsDemoComponent],
    bootstrap:    [MountRootComponent],
  })
  class MountModule {}

  platform = platformBrowserDynamic();
  await platform.bootstrapModule(MountModule);

  return () => {
    platform?.destroy();
    platform = null;
  };
}

export function unmount() {
  platform?.destroy();
  platform = null;
}
