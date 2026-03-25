<script setup lang="ts">
const actions = [
  { label: '➕  New Report',     color: '#0ea5e9' },
  { label: '📤  Export Data',    color: '#8b5cf6' },
  { label: '⚙️  Settings',       color: '#64748b' },
  { label: '📬  Invite User',    color: '#10b981' },
];
</script>

<template>
  <div class="quick">
    <h2 class="quick__heading">Quick Actions</h2>
    <div class="quick__grid">
      <button
        v-for="action in actions"
        :key="action.label"
        class="quick__btn"
        :style="{ borderColor: action.color, color: action.color }"
      >
        {{ action.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.quick {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.25rem;
}

.quick__heading { font-size: 1rem; color: #1e293b; margin: 0 0 1rem; }
.quick__grid { display: flex; flex-direction: column; gap: 0.6rem; }

.quick__btn {
  background: transparent;
  border: 1.5px solid;
  border-radius: 8px;
  padding: 0.55rem 1rem;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s;
}

.quick__btn:hover { background: #f8fafc; }
</style>
