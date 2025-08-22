<template>
  <div class="admin-layout">
    <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-top">
        <span class="logo" v-if="!sidebarCollapsed">YuKi Fashion</span>
        <button class="menu-btn" @click="toggleSidebar">&#9776;</button>
      </div>
      <nav>
        <router-link to="/admin/ban-hang">Bán Hàng</router-link>

        <!-- Submenu cho sản phẩm -->
        <div class="submenu">
          <div class="submenu-title" @click="toggleProductMenu">
            Sản Phẩm
            <span class="arrow" :class="{ open: productMenuOpen }">▼</span>
          </div>
          <div v-show="productMenuOpen" class="submenu-items">
            <router-link to="/admin/san-pham">Sản phẩm</router-link>
            <router-link to="/admin/san-pham-chi-tiet">Chi tiết sản phẩm</router-link>
            <router-link to="/admin/san-pham/xuat-xu">Xuất xứ</router-link>
            <router-link to="/admin/san-pham/thuong-hieu">Thương Hiệu</router-link>
            <router-link to="/admin/san-pham/mau-sac">Màu sắc</router-link>
            <router-link to="/admin/san-pham/kieu-dang">Kiểu dáng</router-link>
            <router-link to="/admin/san-pham/kich-thuoc">Kích thước</router-link>
            <router-link to="/admin/san-pham/danh-muc">Danh mục</router-link>
            <router-link to="/admin/san-pham/chat-lieu">Chất liệu</router-link>
          </div>
        </div>  

        <!-- submenu cho Hóa đơn -->
        <div class="submenu">
          <div class="submenu-title" @click="toggleInvoiceMenu">
            Hóa đơn
            <span class="arrow" :class="{ open: invoiceMenuOpen }">▼</span>
          </div>
          <div v-show="invoiceMenuOpen" class="submenu-items">
            <router-link to="/admin/hoa-don">Hóa đơn</router-link>
            <router-link to="/admin/hoa-don/hoa-don-chi-tiet">Chi tiết hóa đơn</router-link>
          </div>
        </div> 
        <router-link to="/admin/khach-hang">Khách Hàng</router-link>
        <router-link to="/admin/nhan-vien">Nhân Viên</router-link>
        <router-link to="/admin/khuyen-mai">Khuyến Mại</router-link>
        <router-link to="/admin/ma-giam-gia">Mã Giảm Giá</router-link>
        <router-link to="/admin/thong-ke">Thống Kê</router-link>
        <button class="btn-logout" @click="logout">Đăng xuất</button>
      </nav>
    </aside>

    <main class="main-content" :class="{ 'collapsed-content': sidebarCollapsed }">
      <router-view v-slot="{ Component }">
        <component :is="Component" @login-success="showSuccessToast" @forgot-password-success="showForgotPasswordToast" />
      </router-view>
      <transition name="fade">
        <div v-if="showSuccess" class="toast-success">
          {{ successMsg }}
        </div>
      </transition>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const sidebarCollapsed = ref(false)
const productMenuOpen = ref(false)
const invoiceMenuOpen = ref(false)
const router = useRouter()

// Thông báo thành công
const showSuccess = ref(false)
const successMsg = ref('')

function showSuccessToast(msg = 'Đăng nhập thành công!') {
  successMsg.value = msg
  showSuccess.value = true
  setTimeout(() => {
    showSuccess.value = false
  }, 2500)
}

// Thông báo gửi lại mật khẩu thành công
function showForgotPasswordToast(msg) {
  // Nếu không truyền msg thì mặc định là "Gửi lại mật khẩu thành công!"
  successMsg.value = msg || 'Gửi lại mật khẩu thành công!';
  showSuccess.value = true;
  setTimeout(() => {
    showSuccess.value = false;
  }, 3000);
}

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
}
function toggleProductMenu() {
  productMenuOpen.value = !productMenuOpen.value
}
function toggleInvoiceMenu() {
  invoiceMenuOpen.value = !invoiceMenuOpen.value
}
function logout() {
  localStorage.clear()
  router.push('/')
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  height: 100vh;
}

.sidebar {
  width: 220px;
  background: #f5f7fa;
  display: flex;
  flex-direction: column;
  transition: width 0.2s;
  overflow-y: auto;
  height: 100vh;
}

.sidebar.collapsed {
  width: 60px;
}

.sidebar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
}

.menu-btn {
  font-size: 24px;
  background: none;
  border: none;
  cursor: pointer;
}

.logo {
  font-size: 1.3em;
  font-weight: bold;
  white-space: nowrap;
}

/* NAVIGATION */
nav {
  display: flex;
  flex-direction: column;
  width: 100%;
}

nav a,
.submenu-title {
  color: #222;
  text-decoration: none;
  padding: 12px 24px;
  border-radius: 6px;
  width: 100%;
  box-sizing: border-box;
  font-weight: normal;
  cursor: pointer;
}

nav a.router-link-exact-active,
.submenu-items a.router-link-exact-active {
  background: #e3e9f7;
  font-weight: bold;
}

.submenu-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.submenu-items {
  display: flex;
  flex-direction: column;
  padding-left: 10px;
}

.submenu-items a {
  padding: 8px 24px;
  color: #333;
  text-decoration: none;
  border-radius: 4px;
}

/* Arrow toggle */
.arrow {
  transition: transform 0.2s ease;
  font-size: 12px;
}
.arrow.open {
  transform: rotate(180deg);
}

/* MAIN CONTENT */
.main-content {
  flex: 1;
  background: #f6f8fa;
  padding: 32px;
  min-height: 100vh;
  transition: none;
}

.btn-logout {
  margin: 16px 24px 0 24px;
  background: none;
  color: #222;
  border: none;
  border-radius: 6px;
  padding: 8px 0;
  font-size: 1em;
  cursor: pointer;
  width: calc(100% - 48px);
  transition: background 0.18s;
}
.btn-logout:hover {
  background: #f3f4f6;
}

.toast-success {
  position: fixed;
  top: 24px;
  right: 32px;
  background: #22c55e;
  color: #fff;
  padding: 14px 28px;
  border-radius: 8px;
  font-size: 1.08em;
  box-shadow: 0 2px 8px #0002;
  z-index: 2000;
  animation: fadeInOut 2.5s;
}
@keyframes fadeInOut {
  0% { opacity: 0; transform: translateY(-16px);}
  10% { opacity: 1; transform: translateY(0);}
  90% { opacity: 1; transform: translateY(0);}
  100% { opacity: 0; transform: translateY(-16px);}
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>