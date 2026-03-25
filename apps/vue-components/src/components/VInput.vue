<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  label?:       string;
  error?:       string;
  helperText?:  string;
  modelValue?:  string;
  type?:        string;
  placeholder?: string;
  required?:    boolean;
}>();

const emit = defineEmits<{ 'update:modelValue': [v: string] }>();

const uid = `vinput-${Math.random().toString(36).slice(2, 8)}`;
const inputId = computed(() =>
  props.label ? props.label.toLowerCase().replace(/\s+/g, '-') : uid
);
</script>

<template>
  <div class="vinput">
    <label v-if="label" :for="inputId" class="vinput__label">
      {{ label }}<span v-if="required" class="vinput__req">*</span>
    </label>
    <div :class="['vinput__field', { 'vinput__field--error': !!error }]">
      <input
        :id="inputId"
        :type="type ?? 'text'"
        :placeholder="placeholder"
        :value="modelValue"
        :required="required"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
    </div>
    <p v-if="error"             class="vinput__error">{{ error }}</p>
    <p v-else-if="helperText"   class="vinput__helper">{{ helperText }}</p>
  </div>
</template>

<style scoped>
.vinput { display: flex; flex-direction: column; gap: 0.35rem; }
.vinput__label {
  font-size: 0.85rem; font-weight: 500; color: #374151;
  font-family: -apple-system, sans-serif;
}
.vinput__req { color: #ef4444; margin-left: 2px; }

.vinput__field {
  display: flex; align-items: center;
  border: 1.5px solid #e2e8f0; border-radius: 8px; overflow: hidden;
  transition: border-color 0.15s;
}
.vinput__field:focus-within   { border-color: #0ea5e9; }
.vinput__field--error         { border-color: #ef4444; }

.vinput__field input {
  flex: 1; padding: 0.55rem 0.85rem;
  border: none; outline: none; font-size: 0.9rem; color: #1e293b;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  width: 100%;
}
.vinput__error  { font-size: 0.78rem; color: #ef4444; margin: 0; font-family: -apple-system, sans-serif; }
.vinput__helper { font-size: 0.78rem; color: #94a3b8; margin: 0; font-family: -apple-system, sans-serif; }
</style>
