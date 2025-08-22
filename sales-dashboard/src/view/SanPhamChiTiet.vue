<script setup>
import { ref, onMounted } from 'vue'
import { getAllSanPhamChiTiet } from '../service/SanPhamChiTietService'

const sanPhamChiTietList = ref([])
const isLoading = ref(false)
const errorMsg = ref('')

const fetchSanPhamChiTiet = async () => {
  isLoading.value = true
  errorMsg.value = ''
  try {
    const response = await getAllSanPhamChiTiet()
   
    console.log('SanPhamChiTietList:', response.data)
    sanPhamChiTietList.value = response.data
  } catch (e) {
    errorMsg.value = (e.response && e.response.status === 404)
      ? 'Không tìm thấy API hoặc API chưa chạy!'
      : (e.message || 'Lỗi khi tải dữ liệu sản phẩm chi tiết')
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchSanPhamChiTiet()
})
</script>
<template>
  <div class="sanphamct-container">
    <h2>Danh sách Sản phẩm chi tiết</h2>
    <div v-if="isLoading">Đang tải...</div>
    <div v-else-if="errorMsg" style="color: red;">{{ errorMsg }}</div>
    <table v-else class="styled-table">
      <thead>
        <tr>
          <th>STT</th>
          <th>Mã SPCT</th>
          <th>Tên sản phẩm</th>
          <th>Mã sản phẩm</th>
          <th>Mô tả SP</th>
          <th>Số lượng SP</th>
          <th>Kiểu dáng</th>
          <th>Danh mục</th>
          <th>Thương hiệu</th>
          <th>Chất liệu</th>
          <th>Xuất xứ</th>
          <th>Màu sắc</th>
          <th>Kích thước</th>
          <th>Giá</th>
          <!-- <th>Hình ảnh</th> -->
          <th>Trạng thái SPCT</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="spct, index in sanPhamChiTietList" :key="spct.idSpct">
          <td>{{ index + 1 }}</td>
          <td>{{ spct.maSpct }}</td>
          <td>{{ spct.sanPhamRespone?.tenSanPham }}</td>
          <td>{{ spct.sanPhamRespone?.maSanPham }}</td>
          <td>{{ spct.sanPhamRespone?.moTa }}</td>
          <td>{{ spct.sanPhamRespone?.soLuong }}</td>
          <td>{{ spct.sanPhamRespone?.kieuDangRespone?.tenKieuDang }}</td>
          <td>{{ spct.sanPhamRespone?.danhMucRespone?.tenDanhMuc }}</td>
          <td>{{ spct.sanPhamRespone?.thuongHieuRespone?.tenThuongHieu }}</td>
          <td>{{ spct.sanPhamRespone?.chatLieuRespone?.tenChatLieu }}</td>
          <td>{{ spct.sanPhamRespone?.xuatXuRespone?.tenXuatXu }}</td>
          <td>{{ spct.mauSacRespone?.tenMauSac }}</td>
          <td>{{ spct.kichThuocRespone?.tenKichThuoc }}</td>
          <td>{{ spct.gia }}</td>
          <!-- <td>{{ spct.hinhAnh }}</td> -->
          <!-- Chỉ lấy trạng thái từ sản phẩm cha -->
          <td>
            {{
              spct.sanPhamRespone?.trangThai === true ||
              spct.sanPhamRespone?.trangThai === 'Còn hàng'
                ? 'Còn hàng'
                : 'Hết hàng'
            }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>



<style scoped>
.sanphamct-container {
  max-width: 1200px;
  margin: auto;
  padding: 32px 24px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}
.styled-table {
  width: 100%;
  min-width: 950px;
  border-collapse: collapse;
  background: #fff;
}
.styled-table th, .styled-table td {
  border: 1px solid #e2e8f0;
  padding: 12px;
  font-size: 14px;
  text-align: left;
}
.styled-table th {
  background-color: #f1f5f9;
  color: #1e3a8a;
  font-weight: 600;
}
.styled-table tr:hover {
  background-color: #f0f9ff;
}
</style>




