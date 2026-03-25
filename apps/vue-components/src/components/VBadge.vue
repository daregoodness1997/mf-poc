<script setup lang="ts">
type Variant = 'default' | 'success' | 'warning' | 'danger' | 'info';

withDefaults(defineProps<{
  variant?: Variant;
  dot?:     boolean;
}>(), { variant: 'default', dot: false });
</script>

<template>
  <span :class="['vbadge', `vbadge--${variant}`]">
    <span v-if="dot" class="vbadge__dot" aria-hidden="true" />
    <slot />
  </span>
</template>

<style scoped>
.vbadge {
  display: inline-flex; align-items: center; gap: 0.3rem;
  font-size: 0.72rem; font-weight: 600; padding: 2px 8px; border-radius: 999px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
.vbadge--default { background: #f1f5f9; color: #64748b; }
.vbadge--success { background: #dcfce7; color: #16a34a; }
.vbadge--warning { background: #fef9c3; color: #ca8a04; }
.vbadge--danger  { background: #fee2e2; color: #dc2626; }
.vbadge--info    { background: #e0f2fe; color: #0369a1; }
.vbadge__dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex-shrink: 0; }
</style>
