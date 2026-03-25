<script setup lang="ts">
defineProps<{
  title:    string;
  value:    string;
  change:   string;
  positive: boolean;
  icon:     string;
}>();
</script>

<template>
  <div class="stats-card">
    <div class="stats-card__icon">{{ icon }}</div>
    <div class="stats-card__body">
      <p class="stats-card__title">{{ title }}</p>
      <p class="stats-card__value">{{ value }}</p>
      <span class="stats-card__change" :class="positive ? 'positive' : 'negative'">
        {{ change }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.stats-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stats-card__icon { font-size: 2rem; }

.stats-card__title { font-size: 0.78rem; color: #64748b; margin: 0 0 0.25rem; }
.stats-card__value { font-size: 1.4rem; font-weight: 700; color: #1e293b; margin: 0 0 0.3rem; }

.stats-card__change {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 999px;
}
.positive { background: #dcfce7; color: #16a34a; }
.negative { background: #fee2e2; color: #dc2626; }
</style>
