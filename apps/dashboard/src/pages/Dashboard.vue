<script setup lang="ts">
import StatsCard    from '../components/StatsCard.vue';
import ActivityFeed from '../components/ActivityFeed.vue';
import QuickActions from '../components/QuickActions.vue';

const stats = [
  { title: 'Total Users',    value: '24,521', change: '+12%', positive: true,  icon: '👥' },
  { title: 'Revenue',        value: '$84,213', change: '+8%',  positive: true,  icon: '💰' },
  { title: 'Active Sessions',value: '1,403',  change: '-3%',  positive: false, icon: '📡' },
  { title: 'Conversion Rate',value: '3.6%',   change: '+0.4%',positive: true,  icon: '🎯' },
];
</script>

<template>
  <div class="dashboard">
    <div class="dashboard__header">
      <h1 class="dashboard__title">Dashboard</h1>
      <p class="dashboard__sub">Vue 3 micro-frontend · pinia store</p>
    </div>

    <!-- Stats grid -->
    <div class="dashboard__stats">
      <StatsCard
        v-for="stat in stats"
        :key="stat.title"
        v-bind="stat"
      />
    </div>

    <!-- Body -->
    <div class="dashboard__body">
      <ActivityFeed />
      <QuickActions />
    </div>
  </div>
</template>

<style scoped>
.dashboard { padding: 1.5rem; }
.dashboard__header { margin-bottom: 1.5rem; }
.dashboard__title { font-size: 1.6rem; color: #1e293b; }
.dashboard__sub   { color: #64748b; font-size: 0.85rem; margin: 0.25rem 0 0; }

.dashboard__stats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.dashboard__body {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1rem;
}

@media (max-width: 768px) {
  .dashboard__body { grid-template-columns: 1fr; }
}
</style>
