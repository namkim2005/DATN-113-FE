<template>
  <div class="container-fluid">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Quản lý mã giảm giá</h5>
        <button class="btn btn-primary" @click="showAddModal">
          <i class="fas fa-plus"></i> Thêm mã giảm giá
        </button>
      </div>

      <div class="card-body">
        <!-- Bộ lọc -->
        <div class="row mb-3">
          <div class="col-md-2">
            <label class="form-label">Mã giảm giá</label>
            <input type="text" class="form-control" v-model="filter.maGiamGia">
          </div>
          <div class="col-md-2">
            <label class="form-label">Giá trị giảm</label>
            <input type="number" class="form-control" v-model="filter.giaTriGiam">
          </div>
          <div class="col-md-2">
            <label class="form-label">Giá trị tối thiểu</label>
            <input type="number" class="form-control" v-model="filter.giaTriToiThieu">
          </div>
          <div class="col-md-2">
            <label class="form-label">Từ ngày</label>
            <input type="date" class="form-control" v-model="filter.ngayBatDau">
          </div>
          <div class="col-md-2">
            <label class="form-label">Đến ngày</label>
            <input type="date" class="form-control" v-model="filter.ngayHetHan">
          </div>
          <div class="col-md-2 d-flex align-items-end">
            <button class="btn btn-primary me-2" @click="search">
              <i class="fas fa-search"></i> Tìm kiếm
            </button>
            <button class="btn btn-secondary" @click="resetFilter">
              <i class="fas fa-sync"></i> Đặt lại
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
                  <th>Mã giảm giá</th>
                  <th>Giá trị giảm</th>
                  <th>Giá trị tối thiểu</th>
                  <th>Ngày bắt đầu</th>
                  <th>Ngày hết hạn</th>
                  <th>Giới hạn sử dụng</th>
                  <th>Đã sử dụng</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in maGiamGiaList" :key="item.idMaGiamGia">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.maGiamGia }}</td>
                  <td>{{ formatCurrency(item.giaTriGiam) }}</td>
                  <td>{{ formatCurrency(item.giaTriToiThieu) }}</td>
                  <td>{{ formatDate(item.ngayBatDau) }}</td>
                  <td>{{ formatDate(item.ngayHetHan) }}</td>
                  <td>{{ item.gioiHanSuDung }}</td>
                  <td>{{ item.soLanDaDung }}</td>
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

    <!-- Modal thêm/sửa mã giảm giá -->
    <div class="modal fade" id="maGiamGiaModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditing ? 'Cập nhật mã giảm giá' : 'Thêm mã giảm giá' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm">
              <div class="mb-3">
                <label class="form-label">Mã giảm giá</label>
                <input type="text" class="form-control" v-model="formData.maGiamGia" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Giá trị giảm</label>
                <input type="number" class="form-control" v-model="formData.giaTriGiam" min="0" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Giá trị tối thiểu</label>
                <input type="number" class="form-control" v-model="formData.giaTriToiThieu" min="0" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Ngày bắt đầu</label>
                <input type="date" class="form-control" v-model="formData.ngayBatDau" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Ngày hết hạn</label>
                <input type="date" class="form-control" v-model="formData.ngayHetHan" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Giới hạn sử dụng</label>
                <input type="number" class="form-control" v-model="formData.gioiHanSuDung" min="1" required>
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
            <h5 class="modal-title">Chi tiết mã giảm giá</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedItem">
            <div class="mb-2">
              <strong>Mã giảm giá:</strong> {{ selectedItem.maGiamGia }}
            </div>
            <div class="mb-2">
              <strong>Giá trị giảm:</strong> {{ formatCurrency(selectedItem.giaTriGiam) }}
            </div>
            <div class="mb-2">
              <strong>Giá trị tối thiểu:</strong> {{ formatCurrency(selectedItem.giaTriToiThieu) }}
            </div>
            <div class="mb-2">
              <strong>Ngày bắt đầu:</strong> {{ formatDate(selectedItem.ngayBatDau) }}
            </div>
            <div class="mb-2">
              <strong>Ngày hết hạn:</strong> {{ formatDate(selectedItem.ngayHetHan) }}
            </div>
            <div class="mb-2">
              <strong>Giới hạn sử dụng:</strong> {{ selectedItem.gioiHanSuDung }}
            </div>
            <div class="mb-2">
              <strong>Số lần đã dùng:</strong> {{ selectedItem.soLanDaDung }}
            </div>
            <div class="mb-2">
              <strong>Lịch sử sử dụng:</strong>
              <p class="mt-1">{{ selectedItem.lichSu || 'Chưa có lịch sử sử dụng' }}</p>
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
  getAllMaGiamGia,
  createMaGiamGia,
  updateMaGiamGia,
  deleteMaGiamGia,
  searchMaGiamGia
} from '../service/maGiamGiaService'
import Swal from 'sweetalert2'

export default {
  name: 'MaGiamGia',
  setup() {
    const maGiamGiaList = ref([])
    const loading = ref(false)
    const formModal = ref(null)
    const detailModal = ref(null)
    const isEditing = ref(false)
    const selectedItem = ref(null)

    const filter = ref({
      maGiamGia: '',
      giaTriGiam: null,
      giaTriToiThieu: null,
      ngayBatDau: '',
      ngayHetHan: ''
    })

    const formData = ref({
      maGiamGia: '',
      giaTriGiam: 0,
      giaTriToiThieu: 0,
      ngayBatDau: '',
      ngayHetHan: '',
      gioiHanSuDung: 1
    })

    const loadData = async () => {
      try {
        loading.value = true
        const response = await getAllMaGiamGia()
        maGiamGiaList.value = response.data
      } catch (error) {
        console.error('Error loading ma giam gia:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể tải danh sách mã giảm giá'
        })
      } finally {
        loading.value = false
      }
    }

    const search = async () => {
      try {
        loading.value = true
        // Chỉ gửi các giá trị filter có dữ liệu
        const params = Object.fromEntries(
          Object.entries(filter.value).filter(([_, value]) => value !== '' && value != null)
        )
        const response = await searchMaGiamGia(params)
        maGiamGiaList.value = response.data
      } catch (error) {
        console.error('Error searching ma giam gia:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể tìm kiếm mã giảm giá'
        })
      } finally {
        loading.value = false
      }
    }

    const resetFilter = () => {
      filter.value = {
        maGiamGia: '',
        giaTriGiam: null,
        giaTriToiThieu: null,
        ngayBatDau: '',
        ngayHetHan: ''
      }
      loadData()
    }

    const resetForm = () => {
      formData.value = {
        maGiamGia: '',
        giaTriGiam: 0,
        giaTriToiThieu: 0,
        ngayBatDau: '',
        ngayHetHan: '',
        gioiHanSuDung: 1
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
        ngayBatDau: item.ngayBatDau.slice(0, 10),
        ngayHetHan: item.ngayHetHan.slice(0, 10)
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
          await updateMaGiamGia(formData.value.idMaGiamGia, formData.value)
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Cập nhật mã giảm giá thành công',
            timer: 1500,
            showConfirmButton: false
          })
        } else {
          await createMaGiamGia(formData.value)
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Thêm mã giảm giá thành công',
            timer: 1500,
            showConfirmButton: false
          })
        }
        formModal.value.hide()
        await loadData()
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
        text: `Bạn có chắc chắn muốn xóa mã giảm giá "${item.maGiamGia}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Xóa',
        cancelButtonText: 'Hủy'
      })

      if (result.isConfirmed) {
        try {
          await deleteMaGiamGia(item.idMaGiamGia)
          await loadData()
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Xóa mã giảm giá thành công',
            timer: 1500,
            showConfirmButton: false
          })
        } catch (error) {
          console.error('Error deleting ma giam gia:', error)
          Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không thể xóa mã giảm giá'
          })
        }
      }
    }

    const formatDate = (date) => {
      if (!date) return ''
      return new Date(date).toLocaleDateString('vi-VN')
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
      const endDate = new Date(item.ngayHetHan)

      if (item.soLanDaDung >= item.gioiHanSuDung) return 'Hết lượt dùng'
      if (now < startDate) return 'Chưa bắt đầu'
      if (now > endDate) return 'Hết hạn'
      return 'Đang hoạt động'
    }

    const getTrangThaiBadgeClass = (item) => {
      const status = getTrangThaiLabel(item)
      const classes = {
        'Hết lượt dùng': 'bg-secondary',
        'Chưa bắt đầu': 'bg-warning',
        'Hết hạn': 'bg-danger',
        'Đang hoạt động': 'bg-success'
      }
      return `badge ${classes[status]}`
    }

    onMounted(() => {
      formModal.value = new Modal(document.getElementById('maGiamGiaModal'))
      detailModal.value = new Modal(document.getElementById('detailModal'))
      loadData()
    })

    return {
      maGiamGiaList,
      loading,
      isEditing,
      formData,
      selectedItem,
      filter,
      showAddModal,
      showEditModal,
      viewDetail,
      submitForm,
      confirmDelete,
      search,
      resetFilter,
      formatDate,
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
.table th {
  white-space: nowrap;
}
</style>
