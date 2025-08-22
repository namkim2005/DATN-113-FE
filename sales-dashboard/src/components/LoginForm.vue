<template>
  <div class="login-form">
    <template v-if="!showForgot">
      <h2>Đăng nhập</h2>
      <SocialLogin />
      <div class="subtitle">Sử dụng tài khoản của bạn</div>
      <form @submit.prevent="handleLogin" class="login-form-inner">
        <input v-model="username" type="text" placeholder="Username" required />
        <input v-model="password" type="password" placeholder="Password" required />
        <button class="forgot-btn" type="button" @click="showForgot = true">Quên mật khẩu?</button>
        <button class="login-btn" type="submit" :disabled="loading">{{ loading ? 'Đang đăng nhập...' : 'ĐĂNG NHẬP' }}</button>
        <div v-if="error" class="error">{{ error }}</div>
      </form>
    </template>
    <template v-else>
      <ForgotPasswordPanel :onBack="() => showForgot = false" />
    </template>
  </div>
</template>

<script setup>

import { ref } from 'vue'
import SocialLogin from './SocialLogin.vue'
import ForgotPasswordPanel from './ForgotPasswordPanel.vue'
import { login } from '../service/authServices'
import { useRouter } from 'vue-router'
const router = useRouter()
const username = ref('')
const password = ref('')
const showForgot = ref(false)
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  error.value = ''
  if (!username.value || !password.value) {
    error.value = 'Vui lòng nhập đầy đủ thông tin!';
    return;
  }
  loading.value = true
  try {
    const res = await login(username.value, password.value)
    // Lưu token vào localStorage nếu có
    if (res.data && res.data.token) {
      localStorage.setItem('token', res.data.token)
      if (res.data.role) localStorage.setItem('role', res.data.role)
    }
    alert('Đăng nhập thành công!')
    // Reset form
    username.value = ''
    password.value = ''
    // Debug chuyển trang
    console.log('Đăng nhập thành công, chuẩn bị chuyển sang /admin', router)
    if (router && typeof router.push === 'function') {
      router.push('/admin')
    } else {
      error.value = 'Không tìm thấy router để chuyển trang!'
      console.error('Router không tồn tại hoặc không đúng kiểu:', router)
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Đăng nhập thất bại!';
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 40px 30px;
}
h2 {
  font-weight: bold;
  margin-bottom: 10px;
}
.subtitle {
  font-size: 13px;
  color: #888;
  margin-bottom: 10px;
}
.login-form-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
input {
  width: 220px;
  margin-bottom: 10px;
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 15px;
}
.forgot-btn {
  align-self: flex-end;
  font-size: 13px;
  color: #355c4a;
  background: #fff;
  border: 2px solid #355c4a;
  border-radius: 6px;
  font-weight: bold;
  padding: 8px 18px;
  margin-bottom: 15px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border 0.2s;
}
.forgot-btn:hover {
  background: #355c4a;
  color: #fff;
  border: 2px solid #355c4a;
}
.login-btn {
  width: 100%;
  padding: 10px 0;
  background: #355c4a;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}
.login-btn:hover {
  background: #2d4d3e;
}
.error {
  color: #ff7675;
  margin-top: 8px;
  margin-bottom: 0;
}
</style>