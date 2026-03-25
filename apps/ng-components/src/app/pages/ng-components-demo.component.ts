import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import NgButtonComponent  from '../components/ng-button/ng-button.component';
import NgCardComponent    from '../components/ng-card/ng-card.component';
import NgInputComponent   from '../components/ng-input/ng-input.component';
import NgBadgeComponent   from '../components/ng-badge/ng-badge.component';
import NgSpinnerComponent from '../components/ng-spinner/ng-spinner.component';

@Component({
  selector:   'app-ng-components-demo',
  standalone: true,
  imports:    [CommonModule, NgButtonComponent, NgCardComponent, NgInputComponent, NgBadgeComponent, NgSpinnerComponent],
  template: `
    <div class="ngdemo">
      <div class="ngdemo__header">
        <h1 class="ngdemo__title">Angular Component Library</h1>
        <p class="ngdemo__sub">Angular 17 micro-frontend · standalone components · Module Federation</p>
      </div>

      <!-- Buttons -->
      <ng-card title="Buttons" subtitle="All variants, sizes and loading state">
        <div class="ngdemo__row">
          <ng-button variant="primary">Primary</ng-button>
          <ng-button variant="secondary">Secondary</ng-button>
          <ng-button variant="danger">Danger</ng-button>
          <ng-button variant="ghost">Ghost</ng-button>
          <ng-button [loading]="loading" (btnClick)="simulateLoad()">
            {{ loading ? '' : 'Click to load' }}
          </ng-button>
        </div>
        <div class="ngdemo__row" style="margin-top:0.75rem">
          <ng-button size="sm">Small</ng-button>
          <ng-button size="md">Medium</ng-button>
          <ng-button size="lg">Large</ng-button>
          <ng-button [disabled]="true">Disabled</ng-button>
        </div>
      </ng-card>

      <!-- Inputs -->
      <ng-card title="Inputs" subtitle="Labels, errors and helper text">
        <div class="ngdemo__grid">
          <ng-input label="Email"       type="email"    placeholder="you@example.com" [required]="true"></ng-input>
          <ng-input label="Password"    type="password" placeholder="••••••••"></ng-input>
          <ng-input label="With Error"  error="This field is required" placeholder="Enter a value"></ng-input>
          <ng-input label="Username"    helperText="3–20 characters" placeholder="cool_username"></ng-input>
        </div>
      </ng-card>

      <!-- Badges -->
      <ng-card title="Badges" subtitle="Status indicators">
        <div class="ngdemo__row">
          <ng-badge>Default</ng-badge>
          <ng-badge variant="success" [dot]="true">Success</ng-badge>
          <ng-badge variant="warning" [dot]="true">Warning</ng-badge>
          <ng-badge variant="danger"  [dot]="true">Danger</ng-badge>
          <ng-badge variant="info">Info</ng-badge>
        </div>
      </ng-card>

      <!-- Spinners -->
      <ng-card title="Spinners" subtitle="Loading indicators">
        <div class="ngdemo__row" style="align-items:center;gap:1.5rem">
          <div class="ngdemo__col">
            <ng-spinner size="sm"></ng-spinner>
            <span class="ngdemo__size-label">sm</span>
          </div>
          <div class="ngdemo__col">
            <ng-spinner size="md"></ng-spinner>
            <span class="ngdemo__size-label">md</span>
          </div>
          <div class="ngdemo__col">
            <ng-spinner size="lg"></ng-spinner>
            <span class="ngdemo__size-label">lg</span>
          </div>
          <div class="ngdemo__col">
            <ng-spinner size="md" color="#8b5cf6"></ng-spinner>
            <span class="ngdemo__size-label">custom</span>
          </div>
        </div>
      </ng-card>

      <!-- Card composition -->
      <ng-card title="Card" subtitle="Content projection with ng-content">
        <ng-card title="Nested Card" subtitle="Slot composition">
          <p style="margin:0;color:#64748b;font-size:0.9rem;font-family:-apple-system,sans-serif">
            Default slot content. Use <code style="background:#f1f5f9;padding:1px 5px;border-radius:4px">[card-footer]</code>
            attribute for footer projection.
          </p>
          <div card-footer style="display:flex;gap:0.5rem;padding:0.9rem 1.25rem;background:#f8fafc;border-top:1px solid #f1f5f9">
            <ng-button size="sm" variant="ghost">Cancel</ng-button>
            <ng-button size="sm">Save</ng-button>
          </div>
        </ng-card>
      </ng-card>
    </div>
  `,
  styles: [`
    *, *::before, *::after { box-sizing: border-box; }
    .ngdemo {
      display: flex; flex-direction: column; gap: 1.25rem; max-width: 900px;
    }
    .ngdemo__title { font-size:1.6rem; color:#1e293b; margin:0; font-family:-apple-system,sans-serif; }
    .ngdemo__sub   { color:#64748b; font-size:0.85rem; margin:0.25rem 0 0; font-family:-apple-system,sans-serif; }
    .ngdemo__row   { display:flex; flex-wrap:wrap; gap:0.6rem; align-items:flex-start; }
    .ngdemo__grid  { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
    .ngdemo__col   { display:flex; flex-direction:column; align-items:center; gap:0.4rem; }
    .ngdemo__size-label { font-size:0.72rem; color:#94a3b8; font-family:monospace; }
    @media (max-width:600px) { .ngdemo__grid { grid-template-columns:1fr; } }
  `],
})
export default class NgComponentsDemoComponent {
  loading = false;
  simulateLoad() {
    this.loading = true;
    setTimeout(() => (this.loading = false), 1500);
  }
}
