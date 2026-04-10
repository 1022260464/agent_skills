<script setup lang="ts">
import { shallowRef } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import LoginForm from '../components/login/LoginForm.vue'
import type { LoginFormState } from '../composables/useAuth'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const route = useRoute()
const { login } = useAuth()
const loading = shallowRef(false)
const errorMessage = shallowRef('')

async function handleLogin(payload: LoginFormState) {
  loading.value = true
  errorMessage.value = ''

  try {
    await login(payload)
    const redirect =
      typeof route.query.redirect === 'string' ? route.query.redirect : undefined
    await router.push(redirect ?? { name: 'dashboard' })
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : '登录失败，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="login-view">
    <section class="login-view__panel">
      <div class="login-view__content">
        <p class="login-view__badge">Composition API / TypeScript / Vue Router</p>
        <h2 class="login-view__headline">开箱即用的 Vue 基础工程</h2>
        <p class="login-view__description">
          项目已经包含路由、组合式 API 页面结构，以及一个带基础校验与路由守卫的登录示例。
        </p>
      </div>
      <LoginForm
        :loading="loading"
        :error-message="errorMessage"
        @submit="handleLogin"
      />
    </section>
  </main>
</template>

<style scoped>
.login-view {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.login-view__panel {
  width: min(1120px, 100%);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 420px);
  gap: 32px;
  align-items: center;
}

.login-view__content {
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.login-view__badge {
  margin: 0;
  font-size: 14px;
  color: #c7d2fe;
}

.login-view__headline {
  margin: 0;
  font-size: clamp(36px, 6vw, 56px);
  line-height: 1.1;
}

.login-view__description {
  margin: 0;
  max-width: 560px;
  color: #dbeafe;
  line-height: 1.7;
}

@media (max-width: 900px) {
  .login-view__panel {
    grid-template-columns: 1fr;
  }

  .login-view__content {
    text-align: center;
    align-items: center;
  }
}
</style>
