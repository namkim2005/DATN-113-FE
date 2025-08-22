<template>
  <div class="auth-outer">
    <div class="auth-container">
      <div class="auth-left">
        <LoginForm />
      </div>
      <div class="auth-right">
        <RegisterPanel />
      </div>
    </div>
  </div>
</template>

<script setup>
import LoginForm from '../components/LoginForm.vue'
import RegisterPanel from '../components/RegisterPanel.vue'
</script>

<style scoped>
.auth-outer {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e9ecef;
}
.auth-container {
  display: flex;
  width: 700px;
  height: 400px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 4px 24px #b2bec3;
  overflow: hidden;
 
}
.auth-left {
  flex: 1;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}
.auth-right {
  flex: 1;
  background: linear-gradient(135deg, #355c4a 60%, #2d4d3e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  border-top-left-radius: 120px 200px;
}
</style> 