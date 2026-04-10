<script setup lang="ts">
import { useAuth } from '../composables/useAuth'

const { currentUser } = useAuth()
</script>

<template>
  <section class="profile">
    <header class="profile__header">
      <h1 class="profile__title">个人中心</h1>
      <p class="profile__subtitle">演示一个后台子页面（嵌套路由内容）。</p>
    </header>

    <div class="profile__card">
      <p class="profile__row">
        <span class="profile__label">用户名</span>
        <span class="profile__value">{{ currentUser }}</span>
      </p>
      <p class="profile__row">
        <span class="profile__label">角色</span>
        <span class="profile__value">管理员</span>
      </p>
      <p class="profile__row">
        <span class="profile__label">状态</span>
        <span class="profile__value">正常</span>
      </p>
    </div>
  </section>
</template>

<style scoped>
.profile {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.profile__header {
  padding: 18px 20px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 16px 30px rgba(15, 23, 42, 0.1);
}

.profile__title {
  margin: 0;
  font-size: 22px;
  color: #0f172a;
}

.profile__subtitle {
  margin: 8px 0 0;
  color: #475569;
}

.profile__card {
  padding: 18px 18px 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 16px 30px rgba(15, 23, 42, 0.1);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.profile__row {
  margin: 0;
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.profile__label {
  color: #64748b;
  font-size: 13px;
}

.profile__value {
  color: #0f172a;
  font-weight: 700;
}
</style>
