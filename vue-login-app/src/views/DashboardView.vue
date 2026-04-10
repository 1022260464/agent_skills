<script setup lang="ts">
import { computed } from 'vue'

const stats = computed(() => [
  { label: '今日访问', value: '1,284' },
  { label: '待处理工单', value: '12' },
  { label: '活跃用户', value: '328' },
  { label: '系统健康', value: '100%' },
])
</script>

<template>
  <section class="dashboard">
    <header class="dashboard__header">
      <h1 class="dashboard__title">仪表盘</h1>
      <p class="dashboard__subtitle">这里是后台管理布局页的内容区域示例。</p>
    </header>

    <div class="dashboard__grid">
      <article v-for="item in stats" :key="item.label" class="dashboard__card">
        <p class="dashboard__card-label">{{ item.label }}</p>
        <p class="dashboard__card-value">{{ item.value }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dashboard__header {
  padding: 18px 20px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 16px 30px rgba(15, 23, 42, 0.1);
}

.dashboard__title {
  margin: 0;
  font-size: 22px;
  color: #0f172a;
}

.dashboard__subtitle {
  margin: 8px 0 0;
  color: #475569;
}

.dashboard__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

.dashboard__card {
  padding: 18px 18px 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 16px 30px rgba(15, 23, 42, 0.1);
}

.dashboard__card-label {
  margin: 0;
  font-size: 13px;
  color: #64748b;
}

.dashboard__card-value {
  margin: 10px 0 0;
  font-size: 26px;
  font-weight: 800;
  color: #0f172a;
}
</style>
