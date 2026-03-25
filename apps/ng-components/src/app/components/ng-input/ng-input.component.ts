import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule }  from '@angular/forms';

@Component({
  selector:   'ng-input',
  standalone: true,
  imports:    [CommonModule, FormsModule],
  template: `
    <div class="nginput">
      <label *ngIf="label" [for]="inputId" class="nginput__label">
        {{ label }}<span *ngIf="required" class="nginput__req">*</span>
      </label>
      <div [class]="'nginput__field' + (error ? ' nginput__field--error' : '')">
        <input
          [id]="inputId"
          [type]="type"
          [placeholder]="placeholder || ''"
          [value]="value"
          [required]="required"
          (input)="onInput($event)"
        />
      </div>
      <p *ngIf="error"               class="nginput__error">{{ error }}</p>
      <p *ngIf="!error && helperText" class="nginput__helper">{{ helperText }}</p>
    </div>
  `,
  styles: [`
    .nginput { display:flex; flex-direction:column; gap:0.35rem; }
    .nginput__label { font-size:0.85rem; font-weight:500; color:#374151; font-family:-apple-system,sans-serif; }
    .nginput__req   { color:#ef4444; margin-left:2px; }
    .nginput__field {
      display:flex; align-items:center;
      border:1.5px solid #e2e8f0; border-radius:8px; overflow:hidden;
      transition:border-color 0.15s;
    }
    .nginput__field:focus-within { border-color:#0ea5e9; }
    .nginput__field--error       { border-color:#ef4444; }
    .nginput__field input {
      flex:1; padding:0.55rem 0.85rem; border:none; outline:none;
      font-size:0.9rem; color:#1e293b; width:100%;
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
    }
    .nginput__error  { font-size:0.78rem; color:#ef4444; margin:0; font-family:-apple-system,sans-serif; }
    .nginput__helper { font-size:0.78rem; color:#94a3b8; margin:0; font-family:-apple-system,sans-serif; }
  `],
})
export default class NgInputComponent {
  @Input() label?:       string;
  @Input() error?:       string;
  @Input() helperText?:  string;
  @Input() type         = 'text';
  @Input() placeholder?: string;
  @Input() value        = '';
  @Input() required     = false;
  @Output() valueChange = new EventEmitter<string>();

  get inputId() {
    return this.label?.toLowerCase().replace(/\s+/g, '-') ?? `nginput-${Math.random().toString(36).slice(2, 6)}`;
  }

  onInput(e: Event) {
    this.valueChange.emit((e.target as HTMLInputElement).value);
  }
}
