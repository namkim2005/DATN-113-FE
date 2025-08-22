<template>
  <div class="register-panel">
    <template v-if="!showForm">
      <h2>Hello, Friend!</h2>
      <p>Đăng ký với thông tin cá nhân của bạn để sử dụng tất cả các tính năng của trang web</p>
      <button class="register-btn" @click="showForm = true">ĐĂNG KÝ</button>
    </template>
    <template v-else>
      <h2>Đăng ký tài khoản</h2>
      <form @submit.prevent="handleRegister" class="register-form">
        <div class="form-group">
          <input v-model="form.username" type="text" placeholder="Username" required />
        </div>
        <div class="form-group">
          <input v-model="form.email" type="email" placeholder="Email" required />
        </div>
        <div class="form-group">
          <input v-model="form.password" type="password" placeholder="Mật khẩu" required />
        </div>
        <div class="form-group">
          <input v-model="form.firstname" type="text" placeholder="Firtname" required />
        </div>
        <div class="form-group">
          <input v-model="form.lastname" type="text" placeholder="Lastname" required />
        </div>
        <div v-if="error" class="error">{{ error }}</div>
        <div class="form-actions">
          <button class="register-btn" type="submit">ĐĂNG KÝ</button>
          <button class="cancel-btn" type="button" @click="handleCancel">Quay lại</button>
        </div>
      </form>
    </template>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { register } from '../service/authServices'

const showForm = ref(false)
const form = reactive({
  username: '',
  password: '',
  email: '',
  firstname: '',
  lastname: ''
})
const error = ref('')

async function handleRegister() {
  error.value = ''
  if (!form.firstname || !form.lastname || !form.username || !form.email || !form.password) {
    error.value = 'Vui lòng nhập đầy đủ thông tin.'
    return
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
    error.value = 'Email không hợp lệ.'
    return
  }
  try {
    const res = await register({
      username: form.username,
      password: form.password,
      email: form.email,
      firstname: form.firstname,
      lastname: form.lastname
    })
    alert(res.data)
    showForm.value = false
    Object.keys(form).forEach(k => form[k] = '')
  } catch (err) {
    error.value = err.response?.data || 'Đăng ký thất bại!'
  }
}

function handleCancel() {
  error.value = ''
  showForm.value = false
  Object.keys(form).forEach(k => form[k] = '')
}
</script>

<style scoped>
.register-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #fff;
  text-align: center;
  padding: 40px 30px;
}
.register-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 320px;
}
.form-group input {
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 15px;
}
.error {
  color: #ff7675;
  margin-bottom: 8px;
}
.form-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}
.register-btn {
  padding: 10px 30px;
  background: transparent;
  border: 2px solid #fff;
  color: #fff;
  border-radius: 6px;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.register-btn:hover {
  background: #fff;
  color: #355c4a;
}
.cancel-btn {
  padding: 10px 20px;
  background: #fff;
  border: 2px solid #fff;
  color: #355c4a;
  border-radius: 6px;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.cancel-btn:hover {
  background: #eee;
  color: #222;
}
h2 {
  font-weight: 700;
  margin-bottom: 12px;
  font-size: 26px;
  color: #222;
}
p {
  color: #666;
  font-size: 15px;
  margin-bottom: 18px;
}
@media (max-width: 600px) {
  .register-panel {
    padding: 18px 4px;
    min-width: 0;
    max-width: 100%;
  }
}
</style> 