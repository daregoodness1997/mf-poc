<script setup lang="ts">
defineProps<{
  title?:    string;
  subtitle?: string;
}>();
</script>

<template>
  <div class="vcard">
    <div v-if="title || subtitle" class="vcard__header">
      <h3 v-if="title" class="vcard__title">{{ title }}</h3>
      <p  v-if="subtitle" class="vcard__subtitle">{{ subtitle }}</p>
    </div>
    <div class="vcard__body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="vcard__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.vcard {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
}
.vcard__header { padding: 1rem 1.25rem; border-bottom: 1px solid #f1f5f9; }
.vcard__title  { font-size: 1rem; font-weight: 600; color: #1e293b; margin: 0 0 0.2rem; font-family: -apple-system, sans-serif; }
.vcard__subtitle { font-size: 0.82rem; color: #64748b; margin: 0; font-family: -apple-system, sans-serif; }
.vcard__body   { padding: 1.25rem; }
.vcard__footer { padding: 0.9rem 1.25rem; background: #f8fafc; border-top: 1px solid #f1f5f9; }
</style>
