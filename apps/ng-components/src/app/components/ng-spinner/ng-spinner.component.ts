import { Component, Input } from '@angular/core';

@Component({
  selector:   'ng-spinner',
  standalone: true,
  template: `<span [class]="'ngspinner ngspinner--' + size" [style.borderTopColor]="color" role="status" aria-label="Loading"></span>`,
  styles: [`
    .ngspinner {
      display:inline-block; border-radius:50%;
      border:3px solid #e2e8f0; border-top-color:#0ea5e9;
      animation:ngspinner-spin 0.7s linear infinite;
    }
    .ngspinner--sm { width:16px; height:16px; }
    .ngspinner--md { width:28px; height:28px; }
    .ngspinner--lg { width:44px; height:44px; }
    @keyframes ngspinner-spin { to { transform: rotate(360deg); } }
  `],
})
export default class NgSpinnerComponent {
  @Input() size:  'sm' | 'md' | 'lg' = 'md';
  @Input() color?: string;
}
