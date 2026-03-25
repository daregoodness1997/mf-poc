import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';
type Size    = 'sm' | 'md' | 'lg';

@Component({
  selector:   'ng-button',
  standalone: true,
  imports:    [CommonModule],
  template: `
    <button
      [type]="type"
      [class]="'ngbtn ngbtn--' + variant + ' ngbtn--' + size"
      [disabled]="disabled || loading"
      (click)="!disabled && !loading && btnClick.emit($event)"
    >
      <span *ngIf="loading"  class="ngbtn__spinner" aria-hidden="true"></span>
      <ng-content *ngIf="!loading"></ng-content>
    </button>
  `,
  styles: [`
    .ngbtn {
      display: inline-flex; align-items: center; justify-content: center;
      gap: 0.4rem; border: none; border-radius: 8px;
      font-weight: 600; cursor: pointer; transition: all 0.15s; white-space: nowrap;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      box-sizing: border-box;
    }
    :host-context(.ngbtn):disabled,
    .ngbtn:disabled { opacity: 0.55; cursor: not-allowed; }

    .ngbtn--primary   { background: #0ea5e9; color: #fff; }
    .ngbtn--primary:hover:not([disabled])   { background: #0284c7; }
    .ngbtn--secondary { background: #f1f5f9; color: #334155; }
    .ngbtn--secondary:hover:not([disabled]) { background: #e2e8f0; }
    .ngbtn--danger    { background: #ef4444; color: #fff; }
    .ngbtn--danger:hover:not([disabled])    { background: #dc2626; }
    .ngbtn--ghost     { background: transparent; color: #64748b; border: 1.5px solid #e2e8f0; }
    .ngbtn--ghost:hover:not([disabled])     { background: #f8fafc; }

    .ngbtn--sm { padding: 0.35rem 0.75rem; font-size: 0.8rem; }
    .ngbtn--md { padding: 0.55rem 1.1rem;  font-size: 0.9rem; }
    .ngbtn--lg { padding: 0.75rem 1.5rem;  font-size: 1rem;   }

    .ngbtn__spinner {
      display: inline-block; width: 14px; height: 14px;
      border: 2px solid rgba(255,255,255,0.35); border-top-color: #fff;
      border-radius: 50%; animation: ngbtn-spin 0.6s linear infinite;
    }
    @keyframes ngbtn-spin { to { transform: rotate(360deg); } }
  `],
})
export default class NgButtonComponent {
  @Input() variant:  Variant = 'primary';
  @Input() size:     Size    = 'md';
  @Input() type:     'button' | 'submit' | 'reset' = 'button';
  @Input() loading  = false;
  @Input() disabled = false;
  @Output() btnClick = new EventEmitter<MouseEvent>();
}
