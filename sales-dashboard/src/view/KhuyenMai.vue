<template>
  <div class="container-fluid">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Quản lý khuyến mãi</h5>
        <button class="btn btn-primary" @click="showAddModal">
          <i class="fas fa-plus"></i> Thêm khuyến mãi
        </button>
      </div>

      <div class="card-body">
        <div class="mb-3">
          <div class="btn-group">
            <button 
              v-for="status in trangThaiOptions" 
              :key="status.value"
              class="btn"
              :class="selectedTrangThai === status.value ? 'btn-primary' : 'btn-outline-primary'"
              @click="filterByTrangThai(status.value)"
            >
              {{ status.label }}
            </button>
          </div>
        </div>

        <div v-if="loading" class="text-center">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <div v-else>
          <div class="table-responsive">
            <table class="table table-striped table-hover">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Mã KM</th>
                  <th>Tên khuyến mãi</th>
                  <th>Ngày bắt đầu</th>
                  <th>Ngày kết thúc</th>
                  <th>Số tiền giảm</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in khuyenMaiList" :key="item.id">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.maKhuyenMai }}</td>
                  <td>{{ item.tenKhuyenMai }}</td>
                  <td>{{ formatDateTime(item.ngayBatDau) }}</td>
                  <td>{{ formatDateTime(item.ngayKetThuc) }}</td>
                  <td>{{ formatCurrency(item.soTienGiam) }}</td>
                  <td>
                    <span :class="getTrangThaiBadgeClass(item)">
                      {{ getTrangThaiLabel(item) }}
                    </span>
                  </td>
                  <td>
                    <button class="btn btn-sm btn-info me-2" @click="viewDetail(item)">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-warning me-2" @click="showEditModal(item)">
                      <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" @click="confirmDelete(item)">
                      <i class="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal thêm/sửa khuyến mãi -->
    <div class="modal fade" id="khuyenMaiModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditing ? 'Cập nhật khuyến mãi' : 'Thêm khuyến mãi' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm">
              <div class="mb-3">
                <label class="form-label">Mã khuyến mãi</label>
                <input type="text" class="form-control" v-model="formData.maKhuyenMai" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Tên khuyến mãi</label>
                <input type="text" class="form-control" v-model="formData.tenKhuyenMai" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Ngày bắt đầu</label>
                <input type="datetime-local" class="form-control" v-model="formData.ngayBatDau" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Ngày kết thúc</label>
                <input type="datetime-local" class="form-control" v-model="formData.ngayKetThuc" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Số tiền giảm</label>
                <input type="number" class="form-control" v-model="formData.soTienGiam" min="0" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Mô tả</label>
                <textarea class="form-control" v-model="formData.moTa" rows="3" required></textarea>
              </div>
              <div class="text-end">
                <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">Hủy</button>
                <button type="submit" class="btn btn-primary">{{ isEditing ? 'Cập nhật' : 'Thêm' }}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal xem chi tiết -->
    <div class="modal fade" id="detailModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Chi tiết khuyến mãi</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedItem">
            <div class="mb-2">
              <strong>Mã khuyến mãi:</strong> {{ selectedItem.maKhuyenMai }}
            </div>
            <div class="mb-2">
              <strong>Tên khuyến mãi:</strong> {{ selectedItem.tenKhuyenMai }}
            </div>
            <div class="mb-2">
              <strong>Ngày bắt đầu:</strong> {{ formatDateTime(selectedItem.ngayBatDau) }}
            </div>
            <div class="mb-2">
              <strong>Ngày kết thúc:</strong> {{ formatDateTime(selectedItem.ngayKetThuc) }}
            </div>
            <div class="mb-2">
              <strong>Số tiền giảm:</strong> {{ formatCurrency(selectedItem.soTienGiam) }}
            </div>
            <div class="mb-2">
              <strong>Người tạo:</strong> {{ selectedItem.nguoiTao }}
            </div>
            <div class="mb-2">
              <strong>Mô tả:</strong>
              <p class="mt-1">{{ selectedItem.moTa }}</p>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Modal } from 'bootstrap'
import {
  getAllKhuyenMai,
  getKhuyenMaiByTrangThai,
  createKhuyenMai,
  updateKhuyenMai,
  deleteKhuyenMai
} from '../service/khuyenMaiService'
import Swal from 'sweetalert2'

export default {
  name: 'KhuyenMai',
  setup() {
    const khuyenMaiList = ref([])
    const loading = ref(false)
    const formModal = ref(null)
    const detailModal = ref(null)
    const isEditing = ref(false)
    const selectedItem = ref(null)
    const selectedTrangThai = ref(null)

    const trangThaiOptions = [
      { value: null, label: 'Tất cả' },
      { value: 'CHUA_DIEN_RA', label: 'Chưa diễn ra' },
      { value: 'DANG_DIEN_RA', label: 'Đang diễn ra' },
      { value: 'DA_KET_THUC', label: 'Đã kết thúc' }
    ]

    const formData = ref({
      maKhuyenMai: '',
      tenKhuyenMai: '',
      ngayBatDau: '',
      ngayKetThuc: '',
      soTienGiam: 0,
      nguoiTao: '', // Có thể lấy từ context người dùng
      moTa: ''
    })

    const loadData = async (trangThai = null) => {
      try {
        loading.value = true
        const response = trangThai 
          ? await getKhuyenMaiByTrangThai(trangThai)
          : await getAllKhuyenMai()
        khuyenMaiList.value = response.data
      } catch (error) {
        console.error('Error loading khuyen mai:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể tải danh sách khuyến mãi'
        })
      } finally {
        loading.value = false
      }
    }

    const resetForm = () => {
      formData.value = {
        maKhuyenMai: '',
        tenKhuyenMai: '',
        ngayBatDau: '',
        ngayKetThuc: '',
        soTienGiam: 0,
        nguoiTao: '',
        moTa: ''
      }
    }

    const showAddModal = () => {
      isEditing.value = false
      resetForm()
      formModal.value.show()
    }

    const showEditModal = (item) => {
      isEditing.value = true
      formData.value = {
        ...item,
        ngayBatDau: item.ngayBatDau.slice(0, 16),
        ngayKetThuc: item.ngayKetThuc.slice(0, 16)
      }
      formModal.value.show()
    }

    const viewDetail = (item) => {
      selectedItem.value = item
      detailModal.value.show()
    }

    const submitForm = async () => {
      try {
        if (isEditing.value) {
          await updateKhuyenMai(formData.value.id, formData.value)
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Cập nhật khuyến mãi thành công',
            timer: 1500,
            showConfirmButton: false
          })
        } else {
          await createKhuyenMai(formData.value)
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Thêm khuyến mãi thành công',
            timer: 1500,
            showConfirmButton: false
          })
        }
        formModal.value.hide()
        await loadData(selectedTrangThai.value)
      } catch (error) {
        console.error('Error submitting form:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: error.response?.data?.message || 'Có lỗi xảy ra'
        })
      }
    }

    const confirmDelete = async (item) => {
      const result = await Swal.fire({
        title: 'Xác nhận xóa?',
        text: `Bạn có chắc chắn muốn xóa khuyến mãi "${item.tenKhuyenMai}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Xóa',
        cancelButtonText: 'Hủy'
      })

      if (result.isConfirmed) {
        try {
          await deleteKhuyenMai(item.id)
          await loadData(selectedTrangThai.value)
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Xóa khuyến mãi thành công',
            timer: 1500,
            showConfirmButton: false
          })
        } catch (error) {
          console.error('Error deleting khuyen mai:', error)
          Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không thể xóa khuyến mãi'
          })
        }
      }
    }

    const filterByTrangThai = (trangThai) => {
      selectedTrangThai.value = trangThai
      loadData(trangThai)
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

    const getTrangThaiLabel = (item) => {
      const now = new Date()
      const startDate = new Date(item.ngayBatDau)
      const endDate = new Date(item.ngayKetThuc)

      if (now < startDate) return 'Chưa diễn ra'
      if (now > endDate) return 'Đã kết thúc'
      return 'Đang diễn ra'
    }

    const getTrangThaiBadgeClass = (item) => {
      const status = getTrangThaiLabel(item)
      const classes = {
        'Chưa diễn ra': 'bg-warning',
        'Đang diễn ra': 'bg-success',
        'Đã kết thúc': 'bg-danger'
      }
      return `badge ${classes[status]}`
    }

    onMounted(() => {
      formModal.value = new Modal(document.getElementById('khuyenMaiModal'))
      detailModal.value = new Modal(document.getElementById('detailModal'))
      loadData()
    })

    return {
      khuyenMaiList,
      loading,
      isEditing,
      formData,
      selectedItem,
      selectedTrangThai,
      trangThaiOptions,
      showAddModal,
      showEditModal,
      viewDetail,
      submitForm,
      confirmDelete,
      filterByTrangThai,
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
}
.badge {
  font-size: 0.8rem;
  padding: 0.35em 0.65em;
}
.btn-group {
  margin-bottom: 1rem;
}
.table th {
  white-space: nowrap;
}
</style>
