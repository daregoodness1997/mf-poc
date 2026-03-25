<script setup lang="ts">
const activities = [
  { user: 'Alice Chen',   action: 'deployed a new release',       time: '2 min ago',  avatar: 'AC' },
  { user: 'Bob Martin',   action: 'opened a pull request',         time: '15 min ago', avatar: 'BM' },
  { user: 'Carol White',  action: 'merged feature/dashboard',      time: '1 hr ago',   avatar: 'CW' },
  { user: 'Dave Luo',     action: 'created a new micro-frontend',  time: '3 hr ago',   avatar: 'DL' },
  { user: 'Eve Torres',   action: 'updated shared-utils package',  time: '5 hr ago',   avatar: 'ET' },
];
</script>

<template>
  <div class="feed">
    <h2 class="feed__heading">Recent Activity</h2>
    <ul class="feed__list">
      <li v-for="item in activities" :key="item.time" class="feed__item">
        <span class="feed__avatar">{{ item.avatar }}</span>
        <div class="feed__detail">
          <p class="feed__text"><strong>{{ item.user }}</strong> {{ item.action }}</p>
          <p class="feed__time">{{ item.time }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.feed {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.25rem;
}

.feed__heading { font-size: 1rem; color: #1e293b; margin: 0 0 1rem; }
.feed__list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1rem; }
.feed__item { display: flex; align-items: flex-start; gap: 0.75rem; }

.feed__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e0f2fe;
  color: #0369a1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  flex-shrink: 0;
}

.feed__text { font-size: 0.85rem; color: #374151; margin: 0 0 0.15rem; }
.feed__time { font-size: 0.75rem; color: #94a3b8; margin: 0; }
</style>
