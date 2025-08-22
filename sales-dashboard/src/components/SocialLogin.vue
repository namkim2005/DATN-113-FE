<template>
  <div class="social-login">
    <button class="social-btn"><i class="fab fa-google"></i></button>
    <button class="social-btn"><i class="fab fa-facebook-f"></i></button>
    <button class="social-btn"><i class="fab fa-linkedin-in"></i></button>
  </div>
</template>

<style scoped>
.social-login {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 20px;
}
.social-btn {
  border: 1px solid #ccc;
  background: #fff;
  border-radius: 50%;
  width: 40px; height: 40px;
  display: flex; align-items: center; justify-content: center;
  font-size: 18px;
  cursor: pointer;
  transition: box-shadow 0.2s;
}
.social-btn:hover {
  box-shadow: 0 2px 8px #b2bec3;
}
</style> 