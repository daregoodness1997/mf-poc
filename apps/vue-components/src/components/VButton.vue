<script setup lang="ts">
type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';
type Size    = 'sm' | 'md' | 'lg';

const props = withDefaults(defineProps<{
  variant?:  Variant;
  size?:     Size;
  loading?:  boolean;
  disabled?: boolean;
  type?:     'button' | 'submit' | 'reset';
}>(), { variant: 'primary', size: 'md', loading: false, disabled: false, type: 'button' });

const emit = defineEmits<{ click: [e: MouseEvent] }>();
</script>

<template>
  <button
    :type="type"
    :class="['vbtn', `vbtn--${variant}`, `vbtn--${size}`]"
    :disabled="disabled || loading"
    @click="!disabled && !loading && emit('click', $event)"
  >
    <span v-if="loading" class="vbtn__spinner" aria-hidden="true" />
    <slot v-else />
  </button>
</template>

<style scoped>
.vbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
  white-space: nowrap;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  box-sizing: border-box;
}
.vbtn:disabled { opacity: 0.55; cursor: not-allowed; }

.vbtn--primary   { background: #0ea5e9; color: #fff; }
.vbtn--primary:hover:not(:disabled)   { background: #0284c7; }
.vbtn--secondary { background: #f1f5f9; color: #334155; }
.vbtn--secondary:hover:not(:disabled) { background: #e2e8f0; }
.vbtn--danger    { background: #ef4444; color: #fff; }
.vbtn--danger:hover:not(:disabled)    { background: #dc2626; }
.vbtn--ghost     { background: transparent; color: #64748b; border: 1.5px solid #e2e8f0; }
.vbtn--ghost:hover:not(:disabled)     { background: #f8fafc; }

.vbtn--sm { padding: 0.35rem 0.75rem; font-size: 0.8rem; }
.vbtn--md { padding: 0.55rem 1.1rem;  font-size: 0.9rem; }
.vbtn--lg { padding: 0.75rem 1.5rem;  font-size: 1rem;   }

.vbtn__spinner {
  display: inline-block;
  width: 14px; height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: vbtn-spin 0.6s linear infinite;
}
@keyframes vbtn-spin { to { transform: rotate(360deg); } }
</style>
