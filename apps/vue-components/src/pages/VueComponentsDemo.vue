<script setup lang="ts">
import { ref } from 'vue';
import VButton  from '../components/VButton.vue';
import VCard    from '../components/VCard.vue';
import VInput   from '../components/VInput.vue';
import VModal   from '../components/VModal.vue';
import VBadge   from '../components/VBadge.vue';
import VSpinner from '../components/VSpinner.vue';

const modalOpen = ref(false);
const loading   = ref(false);
const inputVal  = ref('');
const email     = ref('');
const username  = ref('');

function simulateLoad() {
  loading.value = true;
  setTimeout(() => (loading.value = false), 1500);
}
</script>

<template>
  <div class="vdemo">
    <div class="vdemo__header">
      <h1 class="vdemo__title">Vue Component Library</h1>
      <p class="vdemo__sub">Vue 3 micro-frontend · native components with scoped styles &amp; Composition API</p>
    </div>

    <!-- ── Buttons ─────────────────────────────────────────────────────── -->
    <VCard title="Buttons" subtitle="Variants, sizes and loading state">
      <div class="vdemo__row">
        <VButton variant="primary">Primary</VButton>
        <VButton variant="secondary">Secondary</VButton>
        <VButton variant="danger">Danger</VButton>
        <VButton variant="ghost">Ghost</VButton>
        <VButton :loading="loading" @click="simulateLoad">
          {{ loading ? '' : 'Click to load' }}
        </VButton>
      </div>
      <div class="vdemo__row" style="margin-top: 0.75rem">
        <VButton size="sm">Small</VButton>
        <VButton size="md">Medium</VButton>
        <VButton size="lg">Large</VButton>
        <VButton :disabled="true">Disabled</VButton>
      </div>
    </VCard>

    <!-- ── Inputs ──────────────────────────────────────────────────────── -->
    <VCard title="Inputs" subtitle="v-model, labels, error and helper text">
      <div class="vdemo__grid">
        <VInput
          v-model="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          :required="true"
        />
        <VInput
          v-model="inputVal"
          label="Password"
          type="password"
          placeholder="••••••••"
        />
        <VInput
          label="With Error"
          error="This field is required"
          placeholder="Enter a value"
        />
        <VInput
          v-model="username"
          label="Username"
          helper-text="Must be 3–20 characters"
          placeholder="cool_username"
        />
      </div>
      <p v-if="email" class="vdemo__preview">Email value: <strong>{{ email }}</strong></p>
    </VCard>

    <!-- ── Badges ──────────────────────────────────────────────────────── -->
    <VCard title="Badges" subtitle="Status and label indicators">
      <div class="vdemo__row">
        <VBadge>Default</VBadge>
        <VBadge variant="success" :dot="true">Success</VBadge>
        <VBadge variant="warning" :dot="true">Warning</VBadge>
        <VBadge variant="danger"  :dot="true">Danger</VBadge>
        <VBadge variant="info">Info</VBadge>
      </div>
    </VCard>

    <!-- ── Spinners ────────────────────────────────────────────────────── -->
    <VCard title="Spinners" subtitle="Loading indicators in three sizes">
      <div class="vdemo__row" style="align-items: center; gap: 1.5rem">
        <div class="vdemo__col">
          <VSpinner size="sm" />
          <span class="vdemo__size-label">sm</span>
        </div>
        <div class="vdemo__col">
          <VSpinner size="md" />
          <span class="vdemo__size-label">md</span>
        </div>
        <div class="vdemo__col">
          <VSpinner size="lg" />
          <span class="vdemo__size-label">lg</span>
        </div>
        <div class="vdemo__col">
          <VSpinner size="md" color="#8b5cf6" />
          <span class="vdemo__size-label">custom</span>
        </div>
      </div>
    </VCard>

    <!-- ── Card & Slots ────────────────────────────────────────────────── -->
    <VCard title="Card with Slots" subtitle="header, default (body), footer named slots">
      <VCard title="Nested Card" subtitle="Slot composition">
        <p style="margin: 0; color: #64748b; font-size: 0.9rem">
          Default slot content goes here. Use the <code>footer</code> named slot for actions.
        </p>
        <template #footer>
          <div style="display: flex; gap: 0.5rem">
            <VButton size="sm" variant="ghost">Cancel</VButton>
            <VButton size="sm">Save</VButton>
          </div>
        </template>
      </VCard>
    </VCard>

    <!-- ── Modal ──────────────────────────────────────────────────────── -->
    <VCard title="Modal" subtitle="Teleport-based dialog with Transition animation">
      <VButton @click="modalOpen = true">Open Modal</VButton>

      <VModal :open="modalOpen" title="Vue Modal" size="md" @close="modalOpen = false">
        <p style="margin: 0; color: #64748b; line-height: 1.7; font-family: -apple-system, sans-serif">
          This dialog is rendered via Vue 3 <code style="background:#f1f5f9; padding:1px 5px; border-radius:4px">&lt;Teleport to="body"&gt;</code>
          with a CSS <code style="background:#f1f5f9; padding:1px 5px; border-radius:4px">&lt;Transition&gt;</code> for smooth open/close.
          Press <kbd style="background:#f1f5f9; padding:1px 5px; border-radius:4px">Esc</kbd> or click the backdrop to dismiss.
        </p>
        <template #footer>
          <VButton variant="ghost" @click="modalOpen = false">Cancel</VButton>
          <VButton @click="modalOpen = false">Confirm</VButton>
        </template>
      </VModal>
    </VCard>
  </div>
</template>

<style scoped>
*, *::before, *::after { box-sizing: border-box; }

.vdemo {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 900px;
}

.vdemo__header { margin-bottom: 0.25rem; }
.vdemo__title  { font-size: 1.6rem; color: #1e293b; margin: 0; font-family: -apple-system, sans-serif; }
.vdemo__sub    { color: #64748b; font-size: 0.85rem; margin: 0.25rem 0 0; font-family: -apple-system, sans-serif; }

.vdemo__row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: flex-start;
}

.vdemo__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.vdemo__col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
}

.vdemo__size-label {
  font-size: 0.72rem;
  color: #94a3b8;
  font-family: monospace;
}

.vdemo__preview {
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
  color: #64748b;
  font-family: -apple-system, sans-serif;
}

@media (max-width: 600px) {
  .vdemo__grid { grid-template-columns: 1fr; }
}
</style>
