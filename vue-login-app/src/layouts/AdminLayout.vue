<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { currentUser, logout } = useAuth()

const navItems = computed(() => [
  { name: 'dashboard', label: '仪表盘' },
  { name: 'profile', label: '个人中心' },
])

async function handleLogout() {
  logout()
  await router.push({ name: 'login' })
}
</script>

<template>
  <div class="admin-layout">
    <aside class="admin-layout__sidebar">
      <div class="admin-layout__brand">
        <div class="admin-layout__logo" aria-hidden="true">A</div>
        <div class="admin-layout__brand-text">
          <p class="admin-layout__brand-title">Admin</p>
          <p class="admin-layout__brand-subtitle">后台管理</p>
        </div>
      </div>

      <nav class="admin-layout__nav" aria-label="主导航">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          class="admin-layout__nav-item"
          :to="{ name: item.name }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="admin-layout__sidebar-footer">
        <p class="admin-layout__user">
          当前用户：<span class="admin-layout__user-name">{{ currentUser }}</span>
        </p>
        <button class="admin-layout__logout" type="button" @click="handleLogout">
          退出登录
        </button>
      </div>
    </aside>

    <div class="admin-layout__main">
      <header class="admin-layout__topbar">
        <div class="admin-layout__topbar-left">
          <p class="admin-layout__topbar-title">后台管理系统</p>
          <p class="admin-layout__topbar-desc">Vue 3 / Composition API / TypeScript</p>
        </div>
        <div class="admin-layout__topbar-right">
          <span class="admin-layout__pill">已登录</span>
        </div>
      </header>

      <main class="admin-layout__content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.admin-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  color: #0f172a;
}

.admin-layout__sidebar {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: rgba(255, 255, 255, 0.92);
  border-right: 1px solid rgba(226, 232, 240, 0.9);
  backdrop-filter: blur(10px);
}

.admin-layout__brand {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 10px 10px 6px;
}

.admin-layout__logo {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-weight: 800;
  color: #ffffff;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
}

.admin-layout__brand-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.admin-layout__brand-title {
  margin: 0;
  font-weight: 800;
  letter-spacing: 0.4px;
}

.admin-layout__brand-subtitle {
  margin: 0;
  font-size: 12px;
  color: #64748b;
}

.admin-layout__nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.admin-layout__nav-item {
  padding: 10px 12px;
  border-radius: 14px;
  text-decoration: none;
  color: #0f172a;
  background: rgba(248, 250, 252, 0.9);
  border: 1px solid rgba(226, 232, 240, 0.9);
}

.admin-layout__nav-item.router-link-active {
  background: rgba(99, 102, 241, 0.14);
  border-color: rgba(99, 102, 241, 0.4);
  color: #312e81;
}

.admin-layout__sidebar-footer {
  margin-top: auto;
  padding: 12px 10px 4px;
  border-top: 1px solid rgba(226, 232, 240, 0.9);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.admin-layout__user {
  margin: 0;
  font-size: 13px;
  color: #475569;
}

.admin-layout__user-name {
  font-weight: 700;
  color: #0f172a;
}

.admin-layout__logout {
  border: none;
  border-radius: 12px;
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  background: #0f172a;
  cursor: pointer;
}

.admin-layout__main {
  min-width: 0;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
}

.admin-layout__topbar {
  padding: 20px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffffff;
}

.admin-layout__topbar-title {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
}

.admin-layout__topbar-desc {
  margin: 4px 0 0;
  font-size: 12px;
  color: rgba(219, 234, 254, 0.9);
}

.admin-layout__pill {
  display: inline-flex;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.35);
  border: 1px solid rgba(199, 210, 254, 0.35);
  color: #e0e7ff;
  font-size: 13px;
}

.admin-layout__content {
  padding: 22px;
}

@media (max-width: 900px) {
  .admin-layout {
    grid-template-columns: 1fr;
  }

  .admin-layout__sidebar {
    border-right: none;
    border-bottom: 1px solid rgba(226, 232, 240, 0.9);
  }
}
</style>
