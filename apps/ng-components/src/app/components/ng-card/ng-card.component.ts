import { Component, Input } from '@angular/core';
import { CommonModule }    from '@angular/common';

@Component({
  selector:   'ng-card',
  standalone: true,
  imports:    [CommonModule],
  template: `
    <div class="ngcard">
      <div *ngIf="title || subtitle" class="ngcard__header">
        <h3 *ngIf="title"    class="ngcard__title">{{ title }}</h3>
        <p  *ngIf="subtitle" class="ngcard__subtitle">{{ subtitle }}</p>
      </div>
      <div class="ngcard__body">
        <ng-content></ng-content>
      </div>
      <div *ngIf="showFooter" class="ngcard__footer">
        <ng-content select="[card-footer]"></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .ngcard { background:#fff; border:1px solid #e2e8f0; border-radius:12px; overflow:hidden; }
    .ngcard__header { padding:1rem 1.25rem; border-bottom:1px solid #f1f5f9; }
    .ngcard__title  { font-size:1rem; font-weight:600; color:#1e293b; margin:0 0 0.2rem; font-family:-apple-system,sans-serif; }
    .ngcard__subtitle { font-size:0.82rem; color:#64748b; margin:0; font-family:-apple-system,sans-serif; }
    .ngcard__body   { padding:1.25rem; }
    .ngcard__footer { padding:0.9rem 1.25rem; background:#f8fafc; border-top:1px solid #f1f5f9; }
  `],
})
export default class NgCardComponent {
  @Input() title?:      string;
  @Input() subtitle?:   string;
  @Input() showFooter = false;
}
