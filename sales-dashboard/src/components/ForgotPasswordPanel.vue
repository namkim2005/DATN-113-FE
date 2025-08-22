<template>
  <div class="forgot-panel">
    <template v-if="!showForm">
      <button class="forgot-btn" @click="showForm = true">Quên mật khẩu?</button>
    </template>
    <template v-else>
      <h2>Quên mật khẩu</h2>
      <form @submit.prevent="handleForgot" class="forgot-form">
        <div class="form-group">
          <input v-model="username" type="text" placeholder="Nhập tên đăng nhập của bạn" required />
        </div>
        <div v-if="error" class="error">{{ error }}</div>
        <div v-if="success" class="success">{{ success }}</div>
        <div class="form-actions">
          <button class="forgot-btn" type="submit">Gửi lại mật khẩu</button>
          <button class="cancel-btn" type="button" @click="handleCancel">Quay lại</button>
        </div>
      </form>
    </template>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  onBack: Function
})

const showForm = ref(true)
const username = ref('')
const error = ref('')
const success = ref('')

function handleForgot() {
  error.value = ''
  success.value = ''
  if (!username.value) {
    error.value = 'Vui lòng nhập tên đăng nhập.'
    return
  }
  // Gửi yêu cầu quên mật khẩu tới server tại đây (nếu có)
  success.value = 'Nếu tài khoản tồn tại, mật khẩu mới đã được gửi về email của bạn!'
  username.value = ''
}

function handleCancel() {
  error.value = ''
  success.value = ''
  showForm.value = false
  username.value = ''
  if (props.onBack) props.onBack()
}
</script>

<style scoped>
.forgot-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-align: center;
  padding: 20px 10px;
}
.forgot-form {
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
.success {
  color: #00b894;
  margin-bottom: 8px;
}
.form-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}
.forgot-btn {
  padding: 8px 18px;
  background: #fff;
  border: 2px solid #355c4a;
  color: #355c4a;
  border-radius: 6px;
  font-weight: bold;
  font-size: 14px;
  cursor: pointer;
  margin-top: 8px;
  transition: background 0.2s, color 0.2s, border 0.2s;
}
.forgot-btn:hover {
  background: #355c4a;
  color: #fff;
  border: 2px solid #355c4a;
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
</style> 