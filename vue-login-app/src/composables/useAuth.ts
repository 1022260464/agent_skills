import { computed, shallowRef } from 'vue'

export interface LoginFormState {
  username: string
  password: string
}

const authUser = shallowRef<string | null>(null)

export function isAuthenticated() {
  return authUser.value !== null
}

export function useAuth() {
  const currentUser = computed(() => authUser.value)
  const loggedIn = computed(() => authUser.value !== null)

  async function login(form: LoginFormState) {
    const username = form.username.trim()
    const password = form.password.trim()

    await new Promise((resolve) => window.setTimeout(resolve, 500))

    if (!username || !password) {
      throw new Error('用户名和密码不能为空')
    }

    if (username !== 'admin' || password !== '123456') {
      throw new Error('账号或密码错误，请使用 admin / 123456')
    }

    authUser.value = username
  }

  function logout() {
    authUser.value = null
  }

  return {
    currentUser,
    loggedIn,
    login,
    logout,
  }
}
