<script setup lang="ts">
import { computed, reactive } from 'vue'
import type { LoginFormState } from '../../composables/useAuth'

interface Props {
  loading?: boolean
  errorMessage?: string
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  errorMessage: '',
})

const emit = defineEmits<{
  submit: [payload: LoginFormState]
}>()

const formState = reactive<LoginFormState>({
  username: 'admin',
  password: '123456',
})

const submitDisabled = computed(() => {
  return (
    props.loading ||
    formState.username.trim().length === 0 ||
    formState.password.trim().length === 0
  )
})

function handleSubmit() {
  emit('submit', {
    username: formState.username,
    password: formState.password,
  })
}
</script>

<template>
  <form class="login-form" @submit.prevent="handleSubmit">
    <div class="login-form__header">
      <p class="login-form__eyebrow">Vue 3 基础工程</p>
      <h1 class="login-form__title">欢迎登录</h1>
      <p class="login-form__tip">默认账号：admin，默认密码：123456</p>
    </div>

    <label class="login-form__field">
      <span class="login-form__label">用户名</span>
      <input
        v-model="formState.username"
        class="login-form__input"
        type="text"
        placeholder="请输入用户名"
        autocomplete="username"
      />
    </label>

    <label class="login-form__field">
      <span class="login-form__label">密码</span>
      <input
        v-model="formState.password"
        class="login-form__input"
        type="password"
        placeholder="请输入密码"
        autocomplete="current-password"
      />
    </label>

    <p v-if="props.errorMessage" class="login-form__error">
      {{ props.errorMessage }}
    </p>

    <button class="login-form__button" type="submit" :disabled="submitDisabled">
      {{ props.loading ? '登录中...' : '登录' }}
    </button>
  </form>
</template>

<style scoped>
.login-form {
  width: min(100%, 380px);
  padding: 32px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.login-form__header {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.login-form__eyebrow {
  margin: 0;
  font-size: 14px;
  color: #6366f1;
}

.login-form__title {
  margin: 0;
  font-size: 32px;
  color: #111827;
}

.login-form__tip {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
}

.login-form__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.login-form__label {
  font-size: 14px;
  color: #374151;
}

.login-form__input {
  box-sizing: border-box;
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  font-size: 15px;
  color: #111827;
  background: #ffffff;
}

.login-form__input:focus {
  outline: 2px solid #818cf8;
  outline-offset: 1px;
  border-color: #818cf8;
}

.login-form__error {
  margin: 0;
  padding: 10px 12px;
  border-radius: 10px;
  color: #b91c1c;
  background: #fee2e2;
  font-size: 14px;
}

.login-form__button {
  border: none;
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  cursor: pointer;
}

.login-form__button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

@media (max-width: 640px) {
  .login-form {
    padding: 24px;
    border-radius: 16px;
  }

  .login-form__title {
    font-size: 28px;
  }
}
</style>
