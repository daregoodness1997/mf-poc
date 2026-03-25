import { Component, Input } from '@angular/core';
import { CommonModule }    from '@angular/common';

type Variant = 'default' | 'success' | 'warning' | 'danger' | 'info';

@Component({
  selector:   'ng-badge',
  standalone: true,
  imports:    [CommonModule],
  template: `
    <span [class]="'ngbadge ngbadge--' + variant">
      <span *ngIf="dot" class="ngbadge__dot" aria-hidden="true"></span>
      <ng-content></ng-content>
    </span>
  `,
  styles: [`
    .ngbadge {
      display:inline-flex; align-items:center; gap:0.3rem;
      font-size:0.72rem; font-weight:600; padding:2px 8px; border-radius:999px;
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
    }
    .ngbadge--default { background:#f1f5f9; color:#64748b; }
    .ngbadge--success { background:#dcfce7; color:#16a34a; }
    .ngbadge--warning { background:#fef9c3; color:#ca8a04; }
    .ngbadge--danger  { background:#fee2e2; color:#dc2626; }
    .ngbadge--info    { background:#e0f2fe; color:#0369a1; }
    .ngbadge__dot { width:6px; height:6px; border-radius:50%; background:currentColor; flex-shrink:0; }
  `],
})
export default class NgBadgeComponent {
  @Input() variant: Variant = 'default';
  @Input() dot = false;
}
