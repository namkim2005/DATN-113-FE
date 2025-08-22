import { createRouter, createWebHistory } from 'vue-router'

// Layouts & Dashboard
import AuthView from '../view/AuthView.vue'
import AdminLayout from '../view/AdminLayout.vue'
import AdminDashboard from '../view/AdminDashboard.vue'

// Quản lý sản phẩm và thuộc tính
import SanPham from '../view/SanPham.vue'
import SanPhamChiTiet from '../view/SanPhamChiTiet.vue'
import DanhMuc from '../view/DanhMuc.vue'
import ChatLieu from '../view/ChatLieu.vue'
import KichThuoc from '../view/KichThuoc.vue'
import KieuDang from '../view/KieuDang.vue'
import MauSac from '../view/MauSac.vue'
import ThuongHieu from '../view/ThuongHieu.vue'
import XuatXu from '../view/XuatXu.vue'



// Quản lý hệ thống
import NhanVien from '../view/NhanVien.vue'
import KhachHang from '../view/KhachHang.vue'

// Quản lý khuyến mãi
import KhuyenMai from '../view/KhuyenMai.vue'
import MaGiamGia from '../view/MaGiamGia.vue'

// Quản lý hóa đơn
import HoaDon from '../view/HoaDon.vue'
import HoaDonChiTiet from '../view/HoaDonChiTiet.vue'


const routes = [
  { path: '/', component: AuthView },
  {
    path: '/admin',
    component: AdminLayout,
    redirect: '/admin/ban-hang',
    children: [
      { path: 'ban-hang', component: AdminDashboard },
      
      // Quản lý sản phẩm và thuộc tính
      { path: 'san-pham', component: SanPham },
      { path: 'san-pham-chi-tiet', component: SanPhamChiTiet },
      { path: 'san-pham/danh-muc', component: DanhMuc },
      { path: 'san-pham/chat-lieu', component: ChatLieu },
      { path: 'san-pham/kich-thuoc', component: KichThuoc },
      { path: 'san-pham/kieu-dang', component: KieuDang },
      { path: 'san-pham/mau-sac', component: MauSac },
      { path: 'san-pham/thuong-hieu', component: ThuongHieu },
      { path: 'san-pham/xuat-xu', component: XuatXu },
   
      
      // Quản lý hệ thống
      { path: 'nhan-vien', component: NhanVien },
      { path: 'khach-hang', component: KhachHang },

      // Quản lý khuyến mãi
      { path: 'khuyen-mai', component: KhuyenMai },
      { path: 'ma-giam-gia', component: MaGiamGia },
      
      // Quản lý đơn hàng
      { path: 'hoa-don', component: HoaDon },
      { path: 'hoa-don/:id', component: HoaDonChiTiet }
    ]
  },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router