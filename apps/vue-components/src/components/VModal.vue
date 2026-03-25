<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

const props = withDefaults(defineProps<{
  open:   boolean;
  title?: string;
  size?:  'sm' | 'md' | 'lg';
}>(), { size: 'md' });

const emit = defineEmits<{ close: [] }>();

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) emit('close');
}
onMounted(()  => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <Teleport to="body">
    <Transition name="vmodal">
      <div
        v-if="open"
        class="vmodal-overlay"
        role="dialog"
        aria-modal="true"
        @click.self="emit('close')"
      >
        <div :class="['vmodal', `vmodal--${size}`]">
          <div class="vmodal__header">
            <h2 v-if="title" class="vmodal__title">{{ title }}</h2>
            <button class="vmodal__close" aria-label="Close" @click="emit('close')">✕</button>
          </div>
          <div class="vmodal__body"><slot /></div>
          <div v-if="$slots.footer" class="vmodal__footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.vmodal-overlay {
  position: fixed; inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex; align-items: center; justify-content: center;
  z-index: 1000; padding: 1rem;
}
.vmodal {
  background: #fff; border-radius: 14px; width: 100%; max-height: 90vh;
  display: flex; flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
}
.vmodal--sm { max-width: 360px; }
.vmodal--md { max-width: 520px; }
.vmodal--lg { max-width: 760px; }

.vmodal__header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.1rem 1.4rem; border-bottom: 1px solid #f1f5f9;
}
.vmodal__title { font-size: 1.1rem; font-weight: 600; margin: 0; color: #1e293b; font-family: -apple-system, sans-serif; }
.vmodal__close {
  background: none; border: none; font-size: 1rem; color: #94a3b8;
  cursor: pointer; padding: 4px; line-height: 1;
}
.vmodal__close:hover { color: #334155; }
.vmodal__body   { padding: 1.4rem; overflow-y: auto; flex: 1; }
.vmodal__footer {
  padding: 1rem 1.4rem; border-top: 1px solid #f1f5f9;
  display: flex; justify-content: flex-end; gap: 0.75rem;
}

/* Transition */
.vmodal-enter-active, .vmodal-leave-active { transition: opacity 0.2s; }
.vmodal-enter-from,  .vmodal-leave-to      { opacity: 0; }
</style>
