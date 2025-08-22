<template>
  <div class="sale-container">
    <div class="sale-main">
      <!-- Bảng hóa đơn chờ -->
      <div class="panel panel-left">
        <div class="panel-title">Danh sách hóa đơn chờ</div>
        <div class="table-wrap">
          <table class="custom-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Id Hóa Đơn</th>
                <th>Nhân Viên</th>
                <th>Khách Hàng</th>
                <th>Ngày Tạo</th>
                <th>Trạng Thái</th>
              </tr>
            </thead>
            <tbody>
              <!-- Dữ liệu hóa đơn chờ -->
              <tr v-for="(hd, idx) in hoaDonCho" :key="hd.id" :class="{ 'row-selected': selectedHoaDonId === hd.id }"
                @click="selectHoaDon(hd)" style="cursor: pointer;">
                <td>{{ idx + 1 }}</td>
                <td>{{ hd.id }}</td>
                <td>{{ hd.tenNhanVien || hd.nhanVien || 'N/A' }}</td>
                <td>{{ hd.tenKhachHang || hd.khachHang || 'N/A' }}</td>
                <td>{{ formatDate(hd.ngayTao || hd.ngayDat) }}</td>
                <td>{{ hd.trangThai === 0 ? 'Chờ' : hd.trangThai }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Bảng giỏ hàng -->
        <div class="panel-title mt">Giỏ hàng</div>
        <div class="table-wrap">
          <table class="custom-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Mã Sản Phẩm</th>
                <th>Tên Sản Phẩm</th>
                <th>Số Lượng</th>
                <th>Đơn Giá</th>
                <th>Thành Tiền</th>
              </tr>
            </thead>
            <tbody>
              <!-- Dữ liệu giỏ hàng -->
              <tr v-for="(item, idx) in gioHang" :key="item.idSpct || idx"
                :class="{ 'row-selected': selectedCartIndex === idx }" @click="selectedCartIndex = idx">
                <td>{{ idx + 1 }}</td>
                <td>{{ item.maSpct }}</td>
                <td>{{ item.tenSanPham }}</td>
                <td>{{ item.soLuong }}</td>
                <td>{{ formatCurrency(item.donGia) }}</td>
                <td>{{ formatCurrency(item.donGia * item.soLuong) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="cart-actions">
          <button class="btn" @click="xoaTatCa">Xóa Tất Cả</button>
          <button class="btn" @click="xoaKhoiGio">Xóa Khỏi Giỏ Hàng</button>
          <button class="btn" @click="capNhatSoLuong">Cập nhập số lượng</button>
        </div>
      </div>

      <!-- Panel tạo hóa đơn -->
      <div class="panel panel-right">
        <div class="panel-title">Tạo hóa đơn</div>
        <div class="form-group">
          <label>Mã HD:</label>
          <input class="input" v-model="hoaDon.maHD" disabled />
        </div>
        <div class="form-group">
          <div class="group-search-khach-hang">
            <label>Tìm kiếm khách hàng:</label>
            <div class="search-khach-hang">
              <input class="input" v-model="searchSdt" placeholder="Nhập số điện thoại khách hàng..." />
              <button class="btn btn-add btn-khach-hang" @click="searchKhachHang">Tìm kiếm</button>
            </div>
            <div class="group-search-khach-hang">
              <label>Tên khách hàng:</label>
              <div class="search-khach-hang">
                <input class="input" v-model="hoaDon.tenKhachHang" disabled />
                <button class="btn btn-add btn-khach-hang" @click="showCreateKhachHangForm = true">Tạo mới</button>
              </div>
            </div>
          </div>
        </div>
        <div class="form-group">
          <label>Ca làm việc:</label>
          <select class="input" v-model.number="hoaDon.caLamViecId">
            <option v-for="ca in caLamViecList" :key="ca.id" :value="ca.id">{{ ca.id }} - {{ ca.trangThai || 'Ca' }}
            </option>
          </select>
        </div>
        <div class="form-group">
          <label>Tổng tiền:</label>
          <span class="money">{{ formatCurrency(tongTienLocal) }}</span>
        </div>
        <div class="form-group">
          <label>Giảm giá:</label>
          <span class="money">{{ formatCurrency(daGiamGiaLien) }}</span>
        </div>
        <div class="form-group">
          <label>Thành tiền:</label>
          <span class="money">{{ formatCurrency(thanhTien) }}</span>
        </div>
        <div class="form-group voucher-group">
          <label>Mã giảm giá:</label>
          <div class="voucher-input-wrapper">
            <input class="input" v-model="hoaDon.maGiamGia" placeholder="Nhập mã (tuỳ chọn)" :disabled="isVoucherApplied" />
            <button class="btn" :class="isVoucherApplied ? 'btn-cancel' : 'btn-apply'" 
                    @click="isVoucherApplied ? removeVoucherCode() : applyVoucherCode()">
              {{ isVoucherApplied ? 'Hủy áp dụng' : 'Áp dụng' }}
            </button>
          </div>
        </div>
        <div class="form-group">
          <label>Tiền khách trả:</label>
          <input class="input" v-model.number="hoaDon.tienKhachTra" />
        </div>
        <div class="form-group">
          <label>Tiền thừa:</label>
          <input class="input" :value="formatCurrency(tienThua)" disabled />
        </div>
        <div class="form-actions">
          <button class="btn btn-blue" @click="taoHoaDon">Tạo Hóa Đơn</button>
          <button class="btn btn-green" @click="thanhToan">Thanh Toán</button>
          <button class="btn btn-red" @click="huyHoaDon">Hủy Hóa Đơn</button>
        </div>
      </div>
    </div>
    <div class="panel panel-bottom">
      <!-- Danh sách sản phẩm -->
      <div class="panel-title">Danh sách sản phẩm</div>
      <div class="product-filter">
        <label>Tìm kiếm sản phẩm:</label>
        <input class="input" v-model="search" placeholder="Nhập tên sản phẩm..." />
        <label>Trạng thái</label>
        <select class="input" v-model="trangThai">
          <option value="">Tất cả</option>
          <option value="1">Còn hàng</option>
          <option value="0">Hết hàng</option>
        </select>
      </div>
      <div class="table-wrap">
        <table class="custom-table">
          <thead>
            <tr>
              <th>ID Sản Phẩm</th>
              <th>Mã Sản Phẩm</th>
              <th>Tên Sản Phẩm</th>
              <th>Giá Sản Phẩm</th>
              <th>Số Lượng</th>
              <th>Kích Thước</th>
              <th>Màu Sắc</th>
              <th>Thương Hiệu</th>
              <th>Chất Liệu</th>
              <th>Xuất Xứ</th>
              <th>Trạng Thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(sp, idx) in filteredProducts" :key="sp.id || idx">
              <td>{{ sp.id }}</td>
              <td>{{ sp.maSpct }}</td>
              <td>{{ sp.tenSanPham }}</td>
              <td>{{ formatCurrency(sp.giaSanPham) }}</td>
              <td>{{ sp.soLuong }}</td>
              <td>{{ sp.kichThuoc }}</td>
              <td>{{ sp.mauSac }}</td>
              <td>{{ sp.thuongHieu }}</td>
              <td>{{ sp.chatLieu }}</td>
              <td>{{ sp.xuatXu }}</td>
              <td>{{ sp.trangThaiText || (sp.trangThai === '1' ? 'Còn hàng' : 'Hết hàng') }}</td>
              <td>
                <button class="btn btn-blue" @click="addToCart(sp)">Thêm</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal tạo khách hàng nhanh -->
    <div v-if="showCreateKhachHangForm" class="modal-overlay" @click="showCreateKhachHangForm = false">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>Tạo khách hàng nhanh</h3>
          <button class="btn-close" @click="showCreateKhachHangForm = false">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Số điện thoại:</label>
            <input class="input" v-model="createKhachHangForm.soDienThoai" placeholder="Nhập số điện thoại..." />
          </div>
          <div class="form-group">
            <label>Tên khách hàng:</label>
            <input class="input" v-model="createKhachHangForm.tenKhachHang" placeholder="Nhập tên khách hàng..." />
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn" @click="showCreateKhachHangForm = false">Hủy</button>
          <button class="btn btn-blue" @click="createKhachHangNhanh">Tạo khách hàng</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getAllSanPhamChiTiet } from '@/service/SanPhamChiTietService'
import { getAllNhanVien } from '@/service/nhanVienService'
import { 
  getAllKhachHang, 
  searchKhachHangByPhone, 
  getKhachHangById, 
  createKhachHang 
} from '@/service/khachHangService'
import {
  getHoaDonByTrangThai,
  createHoaDon,
  updateHoaDon,
  addSanPhamToHoaDon,
  updateSanPhamInHoaDon,
  removeSanPhamFromHoaDon,
  applyVoucher,
  removeVoucher,
  thanhToanHoaDon,
  cancelHoaDon
} from '@/service/hoaDonService'
import { getHoaDonChiTietByHoaDonId } from '@/service/hoaDonChiTietService'

// ================================
// REACTIVE DATA
// ================================

// Danh sách và giỏ hàng
const hoaDonCho = ref([])
const gioHang = ref([])
const selectedCartIndex = ref(-1)

// Master data
const products = ref([])
const nhanVienList = ref([])
const khachHangList = ref([])
const caLamViecList = ref([])

// User hiện tại (sẽ lấy từ store thực tế)
const currentUser = ref({ id: 1, tenDangNhap: 'admin', hoTen: 'Admin User' })

// Form hóa đơn
const hoaDon = ref({
  maHD: '',
  nhanVienId: 1,
  khachHangId: 1,
  tenKhachHang: '',
  caLamViecId: 1,
  tienKhachTra: 0,
  maGiamGia: ''
})

// Tìm kiếm khách hàng
const searchSdt = ref('')
const foundKhachHang = ref(null)

// Form tạo khách hàng nhanh
const showCreateKhachHangForm = ref(false)
const createKhachHangForm = ref({
  tenKhachHang: '',
  soDienThoai: ''
})

// Voucher state
const isVoucherApplied = ref(false)

// Hóa đơn đang làm việc
const selectedHoaDonId = ref(null)

// Tính toán tổng tiền
const tongTien = ref(0)
const thanhTien = ref(0)
const daGiamGiaLien = ref(0)
const tienThua = computed(() => hoaDon.value.tienKhachTra - thanhTien.value)

// Tính tổng tiền từ giỏ hàng local (real-time)
const tongTienLocal = computed(() => {
  return gioHang.value.reduce((total, item) => {
    return total + (item.soLuong * item.donGia)
  }, 0)
})

// Cập nhật tổng tiền khi giỏ hàng thay đổi
const updateTotalsFromCart = () => {
  tongTien.value = tongTienLocal.value

  // Tính lại thành tiền: luôn trừ trực tiếp số tiền giảm giá
  if (daGiamGiaLien.value > 0) {
    thanhTien.value = tongTien.value - daGiamGiaLien.value
    console.log('Giảm giá trực tiếp:', daGiamGiaLien.value, 'Thành tiền:', thanhTien.value)
  } else {
    thanhTien.value = tongTien.value
    console.log('Không có giảm giá, thành tiền:', thanhTien.value)
  }
}

// Bộ lọc sản phẩm
const search = ref('')
const trangThai = ref('')

// ================================
// COMPUTED PROPERTIES
// ================================

const filteredProducts = computed(() => {
  return products.value.filter((p) => {
    const matchSearch = !search.value || p.tenSanPham?.toLowerCase().includes(search.value.toLowerCase())
    const matchStatus = !trangThai.value || p.trangThai === trangThai.value
    return matchSearch && matchStatus
  })
})

// ================================
// UTILITY FUNCTIONS
// ================================

function formatCurrency(val) {
  if (!val && val !== 0) return ''
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val)
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('vi-VN')
}

// ================================
// HÓA ĐƠN OPERATIONS
// ================================

// Load danh sách hóa đơn chờ (trạng thái = 0)
async function loadHoaDonCho() {
  try {
    const { data } = await getHoaDonByTrangThai(0)
    hoaDonCho.value = Array.isArray(data) ? data : []
    console.log('Loaded hóa đơn chờ:', hoaDonCho.value)
  } catch (error) {
    console.error('Lỗi tải danh sách hóa đơn chờ:', error)
    hoaDonCho.value = []
  }
}

// Chọn hóa đơn để làm việc
async function selectHoaDon(selectedHoaDon) {
  try {
    console.log('Selecting hóa đơn:', selectedHoaDon)

    selectedHoaDonId.value = selectedHoaDon.id
    hoaDon.value.maHD = selectedHoaDon.maHoaDon || `HD-${selectedHoaDon.id}`

    // Load thông tin hóa đơn vào form
    hoaDon.value.nhanVienId = selectedHoaDon.nhanVienId || currentUser.value.id
    hoaDon.value.khachHangId = selectedHoaDon.khachHangId || 1
    hoaDon.value.caLamViecId = selectedHoaDon.caLamViecId || 1
    hoaDon.value.maGiamGia = selectedHoaDon.maGiamGiaCode || ''
    hoaDon.value.tienKhachTra = selectedHoaDon.soTienNhan || 0

    // Set trạng thái voucher
    isVoucherApplied.value = !!(selectedHoaDon.maGiamGiaCode && selectedHoaDon.maGiamGiaCode.trim())

    // Load thông tin khách hàng
    if (selectedHoaDon.khachHangId) {
      try {
        const { data: customerData } = await getKhachHangById(selectedHoaDon.khachHangId)
        foundKhachHang.value = customerData
        hoaDon.value.tenKhachHang = customerData.tenKhachHang
        searchSdt.value = customerData.soDienThoai
        console.log('Loaded customer info:', customerData)
      } catch (error) {
        console.error('Error loading customer info:', error)
        foundKhachHang.value = null
        hoaDon.value.tenKhachHang = 'Không thể tải thông tin khách hàng'
        searchSdt.value = ''
      }
    } else {
      // Không có khách hàng
      foundKhachHang.value = null
      hoaDon.value.tenKhachHang = ''
      searchSdt.value = ''
    }

    // Cập nhật tổng tiền từ hóa đơn
    tongTien.value = tongTienLocal.value || 0
    daGiamGiaLien.value = selectedHoaDon.daGiamGiaLien || 0
    thanhTien.value = selectedHoaDon.tongTien || 0;

    // Load chi tiết hóa đơn vào giỏ hàng
    await loadCartFromHoaDon(selectedHoaDon.id)

  } catch (error) {
    console.error('Lỗi khi chọn hóa đơn:', error)
    alert('Có lỗi khi tải thông tin hóa đơn!')
  }
}

// Load sản phẩm chi tiết của hóa đơn vào giỏ hàng
async function loadCartFromHoaDon(hoaDonId) {
  try {
    const { data } = await getHoaDonChiTietByHoaDonId(hoaDonId)
    console.log('Response hóa đơn chi tiết:', data)

    const hoaDonChiTietList = Array.isArray(data) ? data : []

    // Clear giỏ hàng hiện tại
    gioHang.value = []

    // Map chi tiết hóa đơn với thông tin sản phẩm
    for (const hdct of hoaDonChiTietList) {
      // Tìm sản phẩm chi tiết từ danh sách products
      const spct = products.value.find(p => p.id === hdct.sanPhamChiTietId)

      if (spct) {
        gioHang.value.push({
          hoaDonChiTietId: hdct.idHoaDonChiTiet || hdct.id,
          idSpct: hdct.sanPhamChiTietId,
          maSpct: spct.maSpct,
          maSanPham: spct.maSanPham,
          tenSanPham: spct.tenSanPham,
          kichThuoc: spct.kichThuoc,
          mauSac: spct.mauSac,
          thuongHieu: spct.thuongHieu,
          chatLieu: spct.chatLieu,
          xuatXu: spct.xuatXu,
          soLuong: hdct.soLuong,
          donGia: hdct.donGia,
          tongTien: hdct.tongTien || (hdct.soLuong * hdct.donGia),
          trangThai: spct.trangThai,
          trangThaiText: spct.trangThai === '1' ? 'Còn hàng' : 'Hết hàng'
        })
      } else {
        // Fallback nếu không tìm thấy sản phẩm
        gioHang.value.push({
          hoaDonChiTietId: hdct.idHoaDonChiTiet || hdct.id,
          idSpct: hdct.sanPhamChiTietId,
          maSpct: `SPCT-${hdct.sanPhamChiTietId}`,
          maSanPham: `SP-${hdct.sanPhamChiTietId}`,
          tenSanPham: `Sản phẩm ${hdct.sanPhamChiTietId}`,
          kichThuoc: 'N/A',
          mauSac: 'N/A',
          thuongHieu: 'N/A',
          chatLieu: 'N/A',
          xuatXu: 'N/A',
          soLuong: hdct.soLuong,
          donGia: hdct.donGia,
          tongTien: hdct.tongTien || (hdct.soLuong * hdct.donGia),
          trangThai: '1',
          trangThaiText: 'N/A'
        })
      }
    }

    console.log('Final cart:', gioHang.value)

  } catch (error) {
    console.error('Lỗi load giỏ hàng từ hóa đơn:', error)
    gioHang.value = []
  }
}

// Tạo hóa đơn mới
async function taoHoaDon() {
  try {
    // Kiểm tra phải có khách hàng trước khi tạo hóa đơn
    if (!foundKhachHang.value || !hoaDon.value.khachHangId) {
      alert('Vui lòng tìm kiếm và chọn khách hàng trước khi tạo hóa đơn!')
      return
    }

    console.log('Creating invoice with customer:', {
      foundKhachHang: foundKhachHang.value,
      khachHangId: hoaDon.value.khachHangId,
      tenKhachHang: hoaDon.value.tenKhachHang
    })

    const request = {
      khachHangId: hoaDon.value.khachHangId,
      loaiBanHang: 'OFFLINE',
      nhanVienId: hoaDon.value.nhanVienId || currentUser.value.id,
      caLamViecId: hoaDon.value.caLamViecId || 1,
      ghiChu: hoaDon.value.ghiChu ? `${hoaDon.value.ghiChu}` : '',
      maGiamGiaCode: hoaDon.value.maGiamGia || null
    }

    console.log('Creating hóa đơn:', request)
    const { data } = await createHoaDon(request)

    selectedHoaDonId.value = data?.id || null
    hoaDon.value.maHD = data?.maHoaDon || `HD-${data?.id}`

    // Reset chỉ giỏ hàng và tổng tiền (giữ lại thông tin khách hàng để tiện mua tiếp)
    gioHang.value = []
    selectedCartIndex.value = -1
    tongTien.value = 0
    thanhTien.value = 0
    daGiamGiaLien.value = 0
    hoaDon.value.tienKhachTra = 0
    hoaDon.value.maGiamGia = ''
    isVoucherApplied.value = false

    await loadHoaDonCho()

    alert('Tạo hóa đơn thành công!')

  } catch (error) {
    console.error('Lỗi tạo hóa đơn:', error)
    alert('Tạo hóa đơn thất bại: ' + (error.response?.data || error.message))
  }
}

// ================================
// CART OPERATIONS (SỬ DỤNG API MỚI)
// ================================

// Thêm sản phẩm vào giỏ hàng
async function addToCart(sp) {
  if (!sp) return

  if (!selectedHoaDonId.value) {
    alert('Vui lòng tạo hóa đơn trước khi thêm sản phẩm!')
    return
  }

  try {
    // Kiểm tra sản phẩm đã có trong giỏ chưa
    const existingItem = gioHang.value.find(item => item.idSpct === sp.id)

    if (existingItem) {
      // Cập nhật số lượng sản phẩm có sẵn
      if (!existingItem.hoaDonChiTietId) {
        console.error('hoaDonChiTietId is null for existing item:', existingItem)
        alert('Lỗi: Không thể cập nhật sản phẩm do thiếu ID chi tiết hóa đơn!')
        return
      }

      const newQuantity = existingItem.soLuong + 1
      const updateData = {
        soLuong: newQuantity,
        donGia: existingItem.donGia
      }

      console.log('Updating existing product:', updateData, 'chiTietId:', existingItem.hoaDonChiTietId)
      const { data } = await updateSanPhamInHoaDon(selectedHoaDonId.value, existingItem.hoaDonChiTietId, updateData)

      // Cập nhật local state
      existingItem.soLuong = newQuantity
      existingItem.tongTien = newQuantity * existingItem.donGia

      // Cập nhật tổng tiền từ response
      updateTotalsFromResponse(data)

      // Cập nhật tổng tiền local
      updateTotalsFromCart()

    } else {
      // Thêm sản phẩm mới
      const addData = {
        sanPhamChiTietId: sp.id,
        soLuong: 1,
        donGia: Number(sp.giaSanPham) || 0
      }

      console.log('Adding new product:', addData)
      const { data } = await addSanPhamToHoaDon(selectedHoaDonId.value, addData)

      console.log('Add product response:', data) // Debug response

      // Thêm vào giỏ hàng local với hoaDonChiTietId từ response
      const newCartItem = {
        hoaDonChiTietId: null, // Sẽ được cập nhật sau khi reload
        idSpct: sp.id,
        maSpct: sp.maSpct,
        maSanPham: sp.maSanPham,
        tenSanPham: sp.tenSanPham,
        kichThuoc: sp.kichThuoc,
        mauSac: sp.mauSac,
        thuongHieu: sp.thuongHieu,
        chatLieu: sp.chatLieu,
        xuatXu: sp.xuatXu,
        soLuong: 1,
        donGia: Number(sp.giaSanPham) || 0,
        tongTien: Number(sp.giaSanPham) || 0,
        trangThai: sp.trangThai,
        trangThaiText: sp.trangThaiText
      }

      gioHang.value.push(newCartItem)

      // Cập nhật tổng tiền từ response
      updateTotalsFromResponse(data)

      // Cập nhật tổng tiền local
      updateTotalsFromCart()

      // Reload cart để lấy đúng hoaDonChiTietId
      await loadCartFromHoaDon(selectedHoaDonId.value)
    }

    selectedCartIndex.value = gioHang.value.length - 1

  } catch (error) {
    console.error('Lỗi khi thêm sản phẩm:', error)
    alert('Có lỗi xảy ra khi thêm sản phẩm: ' + (error.response?.data || error.message))
  }
}

// Xóa tất cả sản phẩm khỏi giỏ hàng
async function xoaTatCa() {
  if (!selectedHoaDonId.value) return

  if (!confirm('Bạn có chắc chắn muốn xóa tất cả sản phẩm?')) return

  try {
    // Xóa từng sản phẩm thông qua API
    for (const item of gioHang.value) {
      if (item.hoaDonChiTietId && item.hoaDonChiTietId !== null) {
        console.log('Removing item:', item.hoaDonChiTietId)
        await removeSanPhamFromHoaDon(selectedHoaDonId.value, item.hoaDonChiTietId)
      } else {
        console.warn('Skipping item without hoaDonChiTietId:', item)
      }
    }

    // Clear giỏ hàng local
    gioHang.value = []
    selectedCartIndex.value = -1

    // Reset tổng tiền
    tongTien.value = 0
    thanhTien.value = 0
    daGiamGiaLien.value = 0

  } catch (error) {
    console.error('Lỗi khi xóa tất cả sản phẩm:', error)
    alert('Có lỗi khi xóa sản phẩm!')
  }
}

// Xóa một sản phẩm khỏi giỏ hàng
async function xoaKhoiGio() {
  if (selectedCartIndex.value < 0 || !selectedHoaDonId.value) return

  try {
    const item = gioHang.value[selectedCartIndex.value]

    if (item.hoaDonChiTietId && item.hoaDonChiTietId !== null) {
      console.log('Removing product:', item.hoaDonChiTietId)
      const { data } = await removeSanPhamFromHoaDon(selectedHoaDonId.value, item.hoaDonChiTietId)

      // Cập nhật tổng tiền từ response
      updateTotalsFromResponse(data)
    } else {
      console.warn('Không thể xóa sản phẩm do thiếu hoaDonChiTietId:', item)
    }

    // Xóa khỏi giỏ hàng local
    gioHang.value.splice(selectedCartIndex.value, 1)
    selectedCartIndex.value = -1

  } catch (error) {
    console.error('Lỗi khi xóa sản phẩm khỏi giỏ:', error)
    alert('Có lỗi khi xóa sản phẩm!')
  }
}

// Cập nhật số lượng sản phẩm
async function capNhatSoLuong() {
  if (selectedCartIndex.value < 0 || !selectedHoaDonId.value) return

  try {
    const current = gioHang.value[selectedCartIndex.value]

    if (!current.hoaDonChiTietId || current.hoaDonChiTietId === null) {
      alert('Không thể cập nhật số lượng do thiếu ID chi tiết hóa đơn!')
      return
    }

    const result = prompt('Nhập số lượng mới', String(current.soLuong))
    if (result === null) return

    const newQty = Number(result)
    if (!Number.isFinite(newQty) || newQty <= 0) {
      alert('Số lượng không hợp lệ!')
      return
    }

    const updateData = {
      soLuong: newQty,
      donGia: current.donGia
    }

    console.log('Updating quantity:', updateData, 'chiTietId:', current.hoaDonChiTietId)
    const { data } = await updateSanPhamInHoaDon(selectedHoaDonId.value, current.hoaDonChiTietId, updateData)

    // Cập nhật local state
    current.soLuong = newQty
    current.tongTien = newQty * current.donGia

    // Cập nhật tổng tiền từ response
    updateTotalsFromResponse(data)

    // Cập nhật tổng tiền local
    updateTotalsFromCart()

  } catch (error) {
    console.error('Lỗi khi cập nhật số lượng:', error)
    alert('Có lỗi khi cập nhật số lượng!')
  }
}

// ================================
// VOUCHER OPERATIONS
// ================================

// Áp dụng mã giảm giá
async function applyVoucherCode() {
  if (!selectedHoaDonId.value) {
    alert('Vui lòng chọn hóa đơn trước!')
    return
  }

  if (!hoaDon.value.maGiamGia?.trim()) {
    alert('Vui lòng nhập mã giảm giá!')
    return
  }

  try {
    console.log('Applying voucher:', hoaDon.value.maGiamGia)
    const { data } = await applyVoucher(selectedHoaDonId.value, hoaDon.value.maGiamGia)

    // Cập nhật tổng tiền từ response
    updateTotalsFromResponse(data)

    // Set trạng thái voucher đã áp dụng
    isVoucherApplied.value = true

    alert('Áp dụng mã giảm giá thành công!')

  } catch (error) {
    console.error('Lỗi áp dụng mã giảm giá:', error)
    alert('Mã giảm giá không hợp lệ: ' + (error.response?.data || error.message))
  }
}

// Hủy áp dụng mã giảm giá
async function removeVoucherCode() {
  if (!selectedHoaDonId.value) {
    alert('Vui lòng chọn hóa đơn trước!')
    return
  }

  try {
    console.log('Removing voucher from hóa đơn:', selectedHoaDonId.value)
    const { data } = await removeVoucher(selectedHoaDonId.value)

    // Cập nhật tổng tiền từ response
    updateTotalsFromResponse(data)

    // Reset trạng thái voucher
    isVoucherApplied.value = false
    hoaDon.value.maGiamGia = ''

    alert('Hủy áp dụng mã giảm giá thành công!')

  } catch (error) {
    console.error('Lỗi hủy mã giảm giá:', error)
    alert('Hủy mã giảm giá thất bại: ' + (error.response?.data || error.message))
  }
}

// ================================
// PAYMENT OPERATIONS
// ================================

// Thanh toán hóa đơn
async function thanhToan() {
  try {
    if (!selectedHoaDonId.value) {
      alert('Vui lòng chọn hóa đơn để thanh toán!')
      return
    }

    if (!gioHang.value.length) {
      alert('Hóa đơn chưa có sản phẩm!')
      return
    }

    if (hoaDon.value.tienKhachTra < thanhTien.value) {
      alert('Tiền khách trả không đủ!')
      return
    }

    const paymentData = {
      phuongThucThanhToanId: 1,
      tienKhachDua: Number(hoaDon.value.tienKhachTra) || 0,
      maGiamGiaCode: hoaDon.value.maGiamGia || null
    }

    console.log('Processing payment:', paymentData)
    const { data } = await thanhToanHoaDon(selectedHoaDonId.value, paymentData)

    console.log('Payment successful:', data)

    // Reset form sau khi thanh toán thành công
    resetForm()
    await loadHoaDonCho()

    alert('Thanh toán thành công!')

  } catch (error) {
    console.error('Lỗi thanh toán:', error)
    alert('Thanh toán thất bại: ' + (error.response?.data || error.message))
  }
}

// Hủy hóa đơn
async function huyHoaDon() {
  try {
    if (!selectedHoaDonId.value) {
      alert('Không có hóa đơn để hủy!')
      return
    }

    const confirmResult = confirm('Bạn có chắc chắn muốn hủy hóa đơn này?')
    if (!confirmResult) return

    console.log('Cancelling hóa đơn:', selectedHoaDonId.value)
    await cancelHoaDon(selectedHoaDonId.value, 'Hủy bởi nhân viên')

    // Reset form
    resetForm()
    await loadHoaDonCho()

    alert('Hủy hóa đơn thành công!')

  } catch (error) {
    console.error('Lỗi hủy hóa đơn:', error)
    alert('Hủy hóa đơn thất bại: ' + (error.response?.data || error.message))
  }
}

// ================================
// HELPER FUNCTIONS
// ================================

// Cập nhật tổng tiền từ response API
function updateTotalsFromResponse(hoaDonData) {
  if (hoaDonData) {
    tongTien.value = hoaDonData.tongTien || 0
    daGiamGiaLien.value = hoaDonData.daGiamGiaLien || 0

    // Tính thành tiền: luôn trừ trực tiếp số tiền giảm giá
    if (daGiamGiaLien.value > 0) {
      thanhTien.value = tongTien.value - daGiamGiaLien.value
    } else {
      thanhTien.value = tongTien.value
    }

    console.log('Updated totals:', {
      tongTien: tongTien.value,
      daGiamGiaLien: daGiamGiaLien.value,
      thanhTien: thanhTien.value
    })
  }
}

// Reset form về trạng thái ban đầu
function resetForm() {
  selectedHoaDonId.value = null
  
  // Reset toàn bộ form hóa đơn về giá trị mặc định
  hoaDon.value.maHD = ''
  hoaDon.value.nhanVienId = currentUser.value.id || 1
  hoaDon.value.khachHangId = 1
  hoaDon.value.tenKhachHang = ''
  hoaDon.value.caLamViecId = 1
  hoaDon.value.tienKhachTra = 0
  hoaDon.value.maGiamGia = ''
  
  // Reset thông tin tìm kiếm khách hàng
  searchSdt.value = ''
  foundKhachHang.value = null
  
  // Reset giỏ hàng
  gioHang.value = []
  selectedCartIndex.value = -1
  
  // Reset tổng tiền
  tongTien.value = 0
  thanhTien.value = 0
  daGiamGiaLien.value = 0
  
  // Reset form tạo khách hàng nhanh (nếu đang mở)
  showCreateKhachHangForm.value = false
  createKhachHangForm.value.tenKhachHang = ''
  createKhachHangForm.value.soDienThoai = ''

  // Reset voucher state
  isVoucherApplied.value = false

  console.log('Form reset - all data cleared')
}

// ================================
// CUSTOMER OPERATIONS
// ================================

// Tìm kiếm khách hàng theo SĐT
async function searchKhachHang() {
  if (!searchSdt.value?.trim()) {
    alert('Vui lòng nhập số điện thoại!')
    return
  }

  try {
    console.log('Searching customer with phone:', searchSdt.value)
    const response = await searchKhachHangByPhone(searchSdt.value.trim())
    console.log('Full API response:', response)
    
    const data = response.data
    console.log('Extracted data:', data)
    
    if (data && data.id) {
      // Tìm thấy khách hàng
      foundKhachHang.value = data
      hoaDon.value.khachHangId = data.id
      hoaDon.value.tenKhachHang = data.tenKhachHang
      console.log('Customer found:', data)
      console.log('Data set to form:', {
        foundKhachHang: foundKhachHang.value,
        khachHangId: hoaDon.value.khachHangId,
        tenKhachHang: hoaDon.value.tenKhachHang
      })
    } else {
      // Không tìm thấy khách hàng
      foundKhachHang.value = null
      hoaDon.value.khachHangId = null
      hoaDon.value.tenKhachHang = 'Khách hàng không tồn tại'
      console.log('Customer not found')
    }
  } catch (error) {
    console.error('Error searching customer:', error)
    foundKhachHang.value = null
    hoaDon.value.khachHangId = null
    hoaDon.value.tenKhachHang = 'Khách hàng không tồn tại'
    
    // Chỉ hiển thị alert nếu không phải lỗi 404 (không tìm thấy)
    if (error.response?.status !== 404) {
      alert('Có lỗi khi tìm kiếm khách hàng: ' + (error.response?.data || error.message))
    }
  }
}

// Tạo khách hàng nhanh
async function createKhachHangNhanh() {
  if (!createKhachHangForm.value.tenKhachHang?.trim() || !createKhachHangForm.value.soDienThoai?.trim()) {
    alert('Vui lòng nhập đầy đủ tên và số điện thoại!')
    return
  }

  try {
    const customerData = {
      tenKhachHang: createKhachHangForm.value.tenKhachHang.trim(),
      soDienThoai: createKhachHangForm.value.soDienThoai.trim(),
      email: `${createKhachHangForm.value.soDienThoai}@temp.com`, // Email tạm
      diaChi: 'Chưa cập nhật', // Địa chỉ tạm
      matKhau: '123456' // Mật khẩu mặc định
    }

    console.log('Creating customer:', customerData)
    const { data } = await createKhachHang(customerData)
    
    // Cập nhật thông tin vào form
    foundKhachHang.value = data
    hoaDon.value.khachHangId = data.id
    hoaDon.value.tenKhachHang = data.tenKhachHang
    searchSdt.value = data.soDienThoai

    // Đóng form và reset
    showCreateKhachHangForm.value = false
    createKhachHangForm.value.tenKhachHang = ''
    createKhachHangForm.value.soDienThoai = ''

    alert('Tạo khách hàng thành công!')
    console.log('Customer created:', data)

  } catch (error) {
    console.error('Error creating customer:', error)
    alert('Tạo khách hàng thất bại: ' + (error.response?.data || error.message))
  }
}

// ================================
// INITIALIZATION
// ================================

onMounted(async () => {
  try {
    // Load danh sách hóa đơn chờ
    await loadHoaDonCho()

    // Set nhân viên mặc định
    hoaDon.value.nhanVienBanId = currentUser.value.id

    // Load danh sách sản phẩm chi tiết
    const { data } = await getAllSanPhamChiTiet()
    console.log('Response getAllSanPhamChiTiet:', data)

    const list = Array.isArray(data) ? data : (data?.content || [])
    products.value = list.map((spct) => ({
      id: spct?.idSpct ?? spct?.id ?? null,
      maSpct: spct?.maSpct ?? '',
      idSanPham: spct?.sanPhamRespone?.idSanPham ?? null,
      maSanPham: spct?.sanPhamRespone?.maSanPham ?? spct?.maSpct ?? '',
      tenSanPham: spct?.sanPhamRespone?.tenSanPham ?? spct?.sanPhamRespone?.ten ?? '',
      giaSanPham: spct?.gia ?? spct?.sanPhamRespone?.gia ?? 0,
      soLuong: spct?.soLuong ?? spct?.sanPhamRespone?.soLuong ?? undefined,
      kichThuoc: spct?.kichThuocRespone?.tenKichThuoc ?? spct?.kichThuocRespone?.ten ?? '',
      mauSac: spct?.mauSacRespone?.tenMauSac ?? spct?.mauSacRespone?.ten ?? '',
      thuongHieu: spct?.sanPhamRespone?.thuongHieuRespone?.tenThuongHieu ?? '',
      chatLieu: spct?.sanPhamRespone?.chatLieuRespone?.tenChatLieu ?? '',
      xuatXu: spct?.sanPhamRespone?.xuatXuRespone?.tenXuatXu ?? '',
      trangThai: ((spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === true ||
        (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === 1 ||
        (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === '1' ||
        (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === 'Còn hàng') ? '1'
        : ((spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === false ||
          (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === 0 ||
          (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === '0' ||
          (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === 'Hết hàng') ? '0' : '',
      trangThaiText: ((spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === true ||
        (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === 1 ||
        (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === '1' ||
        (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === 'Còn hàng') ? 'Còn hàng'
        : ((spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === false ||
          (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === 0 ||
          (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === '0' ||
          (spct?.trangThai ?? spct?.sanPhamRespone?.trangThai) === 'Hết hàng') ? 'Hết hàng' : '',
      hinhAnh: spct?.hinhAnh ?? spct?.sanPhamRespone?.hinhAnh ?? ''
    }))

    console.log('Final products list:', products.value)

    // Load master data
    try {
      const nhanVienResponse = await getAllNhanVien()
      nhanVienList.value = nhanVienResponse?.data || []
    } catch (e) {
      console.warn('Could not load nhanVienList:', e)
      nhanVienList.value = []
    }

    try {
      const khachHangResponse = await getAllKhachHang()
      khachHangList.value = khachHangResponse?.data || []
    } catch (e) {
      console.warn('Could not load khachHangList:', e)
      khachHangList.value = []
    }

    // Mock ca làm việc - thay bằng API thực tế
    caLamViecList.value = [
      { id: 1, trangThai: 'Ca sáng' },
      { id: 2, trangThai: 'Ca chiều' },
      { id: 3, trangThai: 'Ca tối' }
    ]

  } catch (err) {
    console.error('Lỗi khởi tạo AdminDashboard:', err)
  }
})

</script>

<style scoped>
.sale-container {
  padding: 12px;
  background: #f6faff;
  min-height: 100vh;
}

.sale-main {
  display: flex;
  flex-direction: row;
  gap: 12px;
}

.panel {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px #0001;
  padding: 12px 16px 16px 16px;
  margin-bottom: 12px;
}

.panel-left {
  flex: 2;
  margin-right: 8px;
  min-width: 600px;
}

.panel-right {
  flex: 1;
  min-width: 320px;
  max-width: 350px;
  margin-left: 8px;
}

.panel-bottom {
  margin-top: 12px;
}

.panel-title {
  font-weight: bold;
  color: #2563eb;
  font-size: 1.1em;
  margin-bottom: 8px;
  margin-top: 8px;
}

.mt {
  margin-top: 18px;
}

.table-wrap {
  overflow-x: auto;
  margin-bottom: 8px;
}

.custom-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 6px #2563eb11;
  overflow: hidden;
  font-size: 0.98em;
}

.custom-table th,
.custom-table td {
  padding: 8px 10px;
  text-align: center;
  border-bottom: 1px solid #e5e7eb;
}

.custom-table th {
  background: #f1f5f9;
  color: #2563eb;
  font-weight: 600;
}

.custom-table tr:last-child td {
  border-bottom: none;
}

.row-selected {
  background: #f0f9ff;
}

.cart-actions {
  display: flex;
  gap: 8px;
  margin: 8px 0 0 0;
}

.btn {
  background: #f1f5f9;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 6px 14px;
  font-size: 1em;
  cursor: pointer;
  transition: background 0.18s, border 0.18s;
}

.btn:hover {
  background: #dbeafe;
  border: 1px solid #2563eb;
}

.btn-blue {
  background: #2563eb;
  color: #fff;
  border: none;
}

.btn-blue:hover {
  background: #1d4ed8;
}

.btn-green {
  background: #16a34a;
  color: #fff;
  border: none;
}

.btn-green:hover {
  background: #15803d;
}

.btn-red {
  background: #dc2626;
  color: #fff;
  border: none;
}

.btn-red:hover {
  background: #b91c1c;
}

.btn-add {
  margin-left: 6px;
  background: #facc15;
  color: #222;
  border: none;
  padding: 6px 10px;
}

.btn-add:hover {
  background: #fde047;
}

.form-group {
  width: 100%;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-group label {
  min-width: 90px;
  font-weight: 500;
}

.input {
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 1em;
  background: #f9fafb;
  transition: border 0.2s;
}

.input:focus {
  border: 1.5px solid #2563eb;
}

.group-search-khach-hang {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.search-khach-hang {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.btn-khach-hang {
  width: 100%;
}

.voucher-group {
  flex-direction: column;
  align-items: stretch;
}

.voucher-input-wrapper {
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 12px;
}

.btn-apply {
  width: 100%;
  background: #2563eb;
  color: #fff;
  border: none;
  white-space: nowrap;
  padding: 6px 12px;
  font-size: 0.9em;
  min-width: 60px;
}

.btn-cancel {
  width: 100%;
  background: #dc2626;
  color: #fff;
  border: none;
  white-space: nowrap;
  padding: 6px 12px;
  font-size: 0.9em;
  min-width: 60px;
}

.money {
  color: #16a34a;
  font-weight: bold;
}

.form-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.product-filter {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

/* Modal styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h3 {
  margin: 0;
  color: #2563eb;
  font-size: 1.2em;
}

.btn-close {
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.btn-close:hover {
  background: #f3f4f6;
  color: #374151;
}

.modal-body {
  padding: 20px;
}

.modal-footer {
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}
</style>
