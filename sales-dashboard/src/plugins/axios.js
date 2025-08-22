import axios from 'axios'
import { useAuthStore } from '../stores/auth'

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:8080/api'
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore()
    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const authStore = useAuthStore()
    
    if (error.response?.status === 401) {
      authStore.logout()
      window.location.href = '/'
    }
    
    return Promise.reject(error)
  }
)

export default api
