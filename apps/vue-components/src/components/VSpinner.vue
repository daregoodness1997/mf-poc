<script setup lang="ts">
withDefaults(defineProps<{
  size?:  'sm' | 'md' | 'lg';
  color?: string;
}>(), { size: 'md' });
</script>

<template>
  <span
    :class="['vspinner', `vspinner--${size}`]"
    :style="color ? { borderTopColor: color } : undefined"
    role="status"
    aria-label="Loading"
  />
</template>

<style scoped>
.vspinner {
  display: inline-block;
  border-radius: 50%;
  border: 3px solid #e2e8f0;
  border-top-color: #0ea5e9;
  animation: vspinner-spin 0.7s linear infinite;
}
.vspinner--sm { width: 16px; height: 16px; }
.vspinner--md { width: 28px; height: 28px; }
.vspinner--lg { width: 44px; height: 44px; }
@keyframes vspinner-spin { to { transform: rotate(360deg); } }
</style>
