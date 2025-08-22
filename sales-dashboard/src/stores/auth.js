import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login, register } from '../service/authServices'

export const useAuthStore = defineStore('auth', () => {
  // state
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))
  const loading = ref(false)
  const error = ref(null)

  // getters
  const isAuthenticated = computed(() => !!token.value)
  const userRole = computed(() => user.value?.role)

  // actions
  async function loginUser(username, password) {
    loading.value = true
    error.value = null
    try {
      const res = await login(username, password)
      token.value = res.data.token
      user.value = res.data.user
      localStorage.setItem('token', res.data.token)
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function registerUser(userData) {
    loading.value = true
    error.value = null
    try {
      const res = await register(userData)
      return res.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Registration failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    // Nếu muốn chuyển hướng về trang login sau khi logout, hãy gọi router.push('/') ở component Vue
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    userRole,
    loginUser,
    registerUser,
    logout
  }
})
