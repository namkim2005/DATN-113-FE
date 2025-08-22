<template>
  <div class="container-fluid">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Chi tiết hóa đơn #{{hoaDon?.maHoaDon}}</h5>
      </div>

      <div class="card-body">
        <div v-if="loading" class="text-center">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <div v-else>
          <div class="row mb-4">
            <div class="col-md-6">
              <div class="card">
                <div class="card-body">
                  <h6 class="card-title">Thông tin hóa đơn</h6>
                  <p><strong>Mã hóa đơn:</strong> {{ hoaDon?.maHoaDon }}</p>
                  <p><strong>Ngày đặt:</strong> {{ formatDateTime(hoaDon?.ngayDat) }}</p>
                  <p><strong>Khách hàng:</strong> {{ hoaDon?.khachHang?.tenKhachHang || 'N/A' }}</p>
                  <p><strong>Trạng thái:</strong> 
                    <span :class="getTrangThaiBadgeClass(hoaDon?.trangThai)">
                      {{ getTrangThaiLabel(hoaDon?.trangThai) }}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="card">
                <div class="card-body">
                  <h6 class="card-title">Thông tin thanh toán</h6>
                  <p><strong>Tổng tiền hàng:</strong> {{ formatCurrency(hoaDon?.tongTien) }}</p>
                  <p><strong>Giảm giá khuyến mãi:</strong> {{ formatCurrency(hoaDon?.daGiamGiaKhuyenMai) }}</p>
                  <p><strong>Giảm giá trực tiếp:</strong> {{ formatCurrency(hoaDon?.daGiamGiaLien) }}</p>
                  <p><strong>Thành tiền:</strong> 
                    <span class="text-primary fw-bold">
                      {{ formatCurrency(hoaDon?.tongTien - hoaDon?.daGiamGiaKhuyenMai - hoaDon?.daGiamGiaLien) }}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
              <h6 class="mb-0">Danh sách sản phẩm</h6>
              <button 
                v-if="hoaDon?.trangThai === 0"
                class="btn btn-primary btn-sm"
                @click="showAddProductModal"
              >
                <i class="fas fa-plus"></i> Thêm sản phẩm
              </button>
            </div>
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-striped table-hover">
                  <thead>
                    <tr>
                      <th>STT</th>
                      <th>Sản phẩm</th>
                      <th>Số lượng</th>
                      <th>Đơn giá</th>
                      <th>Thành tiền</th>
                      <th v-if="hoaDon?.trangThai === 0">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(detail, index) in hoaDon?.hoaDonChiTiets" :key="detail.idHoaDonChiTiet">
                      <td>{{ index + 1 }}</td>
                      <td>{{ detail.sanPhamChiTietId }}</td>
                      <td>
                        <div v-if="editingItem?.idHoaDonChiTiet === detail.idHoaDonChiTiet">
                          <input 
                            type="number" 
                            class="form-control form-control-sm" 
                            v-model="editingItem.soLuong"
                            min="1"
                          >
                        </div>
                        <span v-else>{{ detail.soLuong }}</span>
                      </td>
                      <td>{{ formatCurrency(detail.donGia) }}</td>
                      <td>{{ formatCurrency(detail.tongTien) }}</td>
                      <td v-if="hoaDon?.trangThai === 0">
                        <div v-if="editingItem?.idHoaDonChiTiet === detail.idHoaDonChiTiet">
                          <button class="btn btn-sm btn-success me-2" @click="saveEdit(detail)">
                            <i class="fas fa-save"></i>
                          </button>
                          <button class="btn btn-sm btn-secondary" @click="cancelEdit">
                            <i class="fas fa-times"></i>
                          </button>
                        </div>
                        <div v-else>
                          <button class="btn btn-sm btn-warning me-2" @click="startEdit(detail)">
                            <i class="fas fa-edit"></i>
                          </button>
                          <button class="btn btn-sm btn-danger" @click="deleteDetail(detail)">
                            <i class="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal thêm sản phẩm -->
    <div class="modal fade" id="addProductModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Thêm sản phẩm</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="addProduct">
              <div class="mb-3">
                <label class="form-label">Sản phẩm</label>
                <select class="form-select" v-model="newProduct.sanPhamChiTietId" required>
                  <option value="">Chọn sản phẩm</option>
                  <!-- TODO: Add product options -->
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Số lượng</label>
                <input 
                  type="number" 
                  class="form-control" 
                  v-model="newProduct.soLuong"
                  min="1" 
                  required
                >
              </div>
              <div class="text-end">
                <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">Hủy</button>
                <button type="submit" class="btn btn-primary">Thêm</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Modal } from 'bootstrap'
import { getHoaDonById } from '../service/hoaDonService'
import { 
  createHoaDonChiTiet,
  updateHoaDonChiTiet,
  deleteHoaDonChiTiet
} from '../service/hoaDonChiTietService'
import Swal from 'sweetalert2'

export default {
  name: 'HoaDonChiTiet',
  setup() {
    const route = useRoute()
    const hoaDon = ref({})
    const loading = ref(false)
    const editingItem = ref(null)
    const newProduct = ref({
      sanPhamChiTietId: '',
      soLuong: 1
    })
    const addProductModal = ref(null)

    const trangThaiOptions = [
      { value: 0, label: 'Chờ xác nhận' },
      { value: 1, label: 'Đã xác nhận' },
      { value: 2, label: 'Đã hủy' }
    ]

    const loadHoaDon = async () => {
      try {
        loading.value = true
        console.log('Loading hoa don with ID:', route.params.id)
        const response = await getHoaDonById(1)
        hoaDon.value = response.data
      } catch (error) {
        console.error('Error loading hoa don:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể tải thông tin hóa đơn'
        })
      } finally {
        loading.value = false
      }
    }

    const showAddProductModal = () => {
      newProduct.value = {
        sanPhamChiTietId: '',
        soLuong: 1
      }
      addProductModal.value.show()
    }

    const addProduct = async () => {
      try {
        await createHoaDonChiTiet({
          ...newProduct.value,
          hoaDonId: route.params.id
        })
        addProductModal.value.hide()
        await loadHoaDon()
        Swal.fire({
          icon: 'success',
          title: 'Thành công!',
          text: 'Thêm sản phẩm thành công',
          timer: 1500,
          showConfirmButton: false
        })
      } catch (error) {
        console.error('Error adding product:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể thêm sản phẩm'
        })
      }
    }

    const startEdit = (detail) => {
      editingItem.value = { ...detail }
    }

    const cancelEdit = () => {
      editingItem.value = null
    }

    const saveEdit = async (detail) => {
      try {
        await updateHoaDonChiTiet(detail.idHoaDonChiTiet, {
          soLuong: editingItem.value.soLuong
        })
        editingItem.value = null
        await loadHoaDon()
        Swal.fire({
          icon: 'success',
          title: 'Thành công!',
          text: 'Cập nhật số lượng thành công',
          timer: 1500,
          showConfirmButton: false
        })
      } catch (error) {
        console.error('Error updating detail:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể cập nhật số lượng'
        })
      }
    }

    const deleteDetail = async (detail) => {
      try {
        const result = await Swal.fire({
          title: 'Xác nhận xóa?',
          text: 'Bạn có chắc chắn muốn xóa sản phẩm này?',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#d33',
          cancelButtonColor: '#3085d6',
          confirmButtonText: 'Xóa',
          cancelButtonText: 'Hủy'
        })

        if (result.isConfirmed) {
          await deleteHoaDonChiTiet(detail.idHoaDonChiTiet)
          await loadHoaDon()
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Xóa sản phẩm thành công',
            timer: 1500,
            showConfirmButton: false
          })
        }
      } catch (error) {
        console.error('Error deleting detail:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể xóa sản phẩm'
        })
      }
    }

    const formatDateTime = (date) => {
      if (!date) return ''
      return new Date(date).toLocaleString('vi-VN')
    }

    const formatCurrency = (value) => {
      if (!value) return '0 ₫'
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(value)
    }

    const getTrangThaiLabel = (trangThai) => {
      const option = trangThaiOptions.find(opt => opt.value === trangThai)
      return option ? option.label : 'Unknown'
    }

    const getTrangThaiBadgeClass = (trangThai) => {
      const classes = {
        0: 'bg-warning',
        1: 'bg-success',
        2: 'bg-danger'
      }
      return `badge ${classes[trangThai] || 'bg-secondary'}`
    }

    onMounted(() => {
      addProductModal.value = new Modal(document.getElementById('addProductModal'))
      loadHoaDon()
    })

    return {
      hoaDon,
      loading,
      editingItem,
      newProduct,
      showAddProductModal,
      addProduct,
      startEdit,
      cancelEdit,
      saveEdit,
      deleteDetail,
      formatDateTime,
      formatCurrency,
      getTrangThaiLabel,
      getTrangThaiBadgeClass
    }
  }
}
</script>

<style scoped>
.card {
  box-shadow: 0 0.15rem 1.75rem 0 rgba(33, 40, 50, 0.15);
  margin-bottom: 1rem;
}
.badge {
  font-size: 0.8rem;
  padding: 0.35em 0.65em;
}
.table th {
  white-space: nowrap;
}
</style>
