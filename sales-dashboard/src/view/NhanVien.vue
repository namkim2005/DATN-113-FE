<template>
  <div class="container-fluid">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Quản lý nhân viên</h5>
        <button class="btn btn-primary" @click="showAddModal">
          <i class="fas fa-plus"></i> Thêm nhân viên
        </button>
      </div>

      <div class="card-body">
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
                  <th>Tên đăng nhập</th>
                  <th>Họ tên</th>
                  <th>Email</th>
                  <th>Chức vụ</th>
                  <th>Số điện thoại</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in nhanVienList" :key="item.id">
                  <td>{{ page * size + index + 1 }}</td>
                  <td>{{ item.tenDangNhap }}</td>
                  <td>{{ item.hoTen }}</td>
                  <td>{{ item.email }}</td>
                  <td>{{ item.chucVu }}</td>
                  <td>{{ item.soDienThoai }}</td>
                  <td>
                    <span :class="getStatusBadgeClass(item.trangThai)">
                      {{ item.trangThai ? 'Hoạt động' : 'Khóa' }}
                    </span>
                  </td>
                  <td>
                    <button class="btn btn-sm btn-info me-2" @click="viewDetail(item)">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-warning me-2" @click="showEditModal(item)">
                      <i class="fas fa-edit"></i>
                    </button>
                    <button 
                      class="btn btn-sm"
                      :class="item.trangThai ? 'btn-danger' : 'btn-success'"
                      @click="toggleStatus(item)"
                    >
                      <i :class="item.trangThai ? 'fas fa-lock' : 'fas fa-unlock'"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Phân trang -->
          <nav class="mt-3" v-if="totalPages > 1">
            <ul class="pagination justify-content-center">
              <li class="page-item" :class="{ disabled: page === 0 }">
                <a class="page-link" href="#" @click.prevent="changePage(page - 1)">
                  <i class="fas fa-chevron-left"></i>
                </a>
              </li>
              <li 
                v-for="p in totalPages" 
                :key="p" 
                class="page-item"
                :class="{ active: page === p - 1 }"
              >
                <a class="page-link" href="#" @click.prevent="changePage(p - 1)">{{ p }}</a>
              </li>
              <li class="page-item" :class="{ disabled: page === totalPages - 1 }">
                <a class="page-link" href="#" @click.prevent="changePage(page + 1)">
                  <i class="fas fa-chevron-right"></i>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>

    <!-- Modal thêm/sửa nhân viên -->
    <div class="modal fade" id="nhanVienModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditing ? 'Cập nhật nhân viên' : 'Thêm nhân viên' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm" class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Tên đăng nhập</label>
                <input 
                  type="text" 
                  class="form-control" 
                  v-model="formData.tenDangNhap"
                  :disabled="isEditing"
                  required
                >
              </div>
              <div class="col-md-6">
                <label class="form-label">Mật khẩu</label>
                <input 
                  type="password" 
                  class="form-control" 
                  v-model="formData.matKhau"
                  :required="!isEditing"
                >
              </div>
              <div class="col-md-6">
                <label class="form-label">Họ tên</label>
                <input type="text" class="form-control" v-model="formData.hoTen" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" v-model="formData.email" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Chức vụ</label>
                <input type="text" class="form-control" v-model="formData.chucVu" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Giới tính</label>
                <select class="form-select" v-model="formData.gioiTinh" required>
                  <option :value="true">Nam</option>
                  <option :value="false">Nữ</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">Số điện thoại</label>
                <input type="tel" class="form-control" v-model="formData.soDienThoai" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">CCCD</label>
                <input type="text" class="form-control" v-model="formData.canCuocCongDan" required>
              </div>
              <div class="col-md-12">
                <label class="form-label">Địa chỉ</label>
                <input type="text" class="form-control" v-model="formData.diaChi" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Ngày sinh</label>
                <input type="date" class="form-control" v-model="formData.ngaySinh" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Ngày vào làm</label>
                <input type="date" class="form-control" v-model="formData.ngayVaoLam" required>
              </div>
              <div class="col-12 text-end">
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
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Chi tiết nhân viên</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedItem">
            <div class="row">
              <div class="col-md-6">
                <p><strong>Tên đăng nhập:</strong> {{ selectedItem.tenDangNhap }}</p>
                <p><strong>Họ tên:</strong> {{ selectedItem.hoTen }}</p>
                <p><strong>Email:</strong> {{ selectedItem.email }}</p>
                <p><strong>Chức vụ:</strong> {{ selectedItem.chucVu }}</p>
                <p><strong>Giới tính:</strong> {{ selectedItem.gioiTinh ? 'Nam' : 'Nữ' }}</p>
                <p><strong>Số điện thoại:</strong> {{ selectedItem.soDienThoai }}</p>
              </div>
              <div class="col-md-6">
                <p><strong>CCCD:</strong> {{ selectedItem.canCuocCongDan }}</p>
                <p><strong>Địa chỉ:</strong> {{ selectedItem.diaChi }}</p>
                <p><strong>Ngày sinh:</strong> {{ formatDate(selectedItem.ngaySinh) }}</p>
                <p><strong>Ngày vào làm:</strong> {{ formatDate(selectedItem.ngayVaoLam) }}</p>
                <p><strong>Trạng thái:</strong>
                  <span :class="getStatusBadgeClass(selectedItem.trangThai)">
                    {{ selectedItem.trangThai ? 'Hoạt động' : 'Khóa' }}
                  </span>
                </p>
              </div>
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
  getAllNhanVien,
  getNhanVienPagination,
  createNhanVien,
  updateNhanVien,
  changeStatusNhanVien
} from '../service/nhanVienService'
import Swal from 'sweetalert2'

export default {
  name: 'NhanVien',
  setup() {
    const nhanVienList = ref([])
    const loading = ref(false)
    const page = ref(0)
    const size = ref(5)
    const totalPages = ref(0)
    const formModal = ref(null)
    const detailModal = ref(null)
    const isEditing = ref(false)
    const selectedItem = ref(null)
    const formData = ref({
      tenDangNhap: '',
      matKhau: '',
      hoTen: '',
      email: '',
      chucVu: '',
      gioiTinh: true,
      soDienThoai: '',
      canCuocCongDan: '',
      diaChi: '',
      ngaySinh: '',
      ngayVaoLam: '',
      trangThai: true
    })

    const loadData = async () => {
      try {
        loading.value = true
        const response = await getNhanVienPagination(page.value, size.value)
        nhanVienList.value = response.content
        totalPages.value = response.totalPages
      } catch (error) {
        console.error('Error loading nhan vien:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể tải danh sách nhân viên'
        })
      } finally {
        loading.value = false
      }
    }

    const resetForm = () => {
      formData.value = {
        tenDangNhap: '',
        matKhau: '',
        hoTen: '',
        email: '',
        chucVu: '',
        gioiTinh: true,
        soDienThoai: '',
        canCuocCongDan: '',
        diaChi: '',
        ngaySinh: '',
        ngayVaoLam: '',
        trangThai: true
      }
    }

    const showAddModal = () => {
      isEditing.value = false
      resetForm()
      formModal.value.show()
    }

    const showEditModal = (item) => {
      isEditing.value = true
      formData.value = { ...item }
      formData.value.matKhau = '' // Không hiển thị mật khẩu cũ
      formModal.value.show()
    }

    const viewDetail = (item) => {
      selectedItem.value = item
      detailModal.value.show()
    }

    const submitForm = async () => {
      try {
        if (isEditing.value) {
          await updateNhanVien(formData.value.id, formData.value)
        } else {
          await createNhanVien(formData.value)
        }
        
        await loadData()
        formModal.value.hide()
        Swal.fire({
          icon: 'success',
          title: 'Thành công!',
          text: isEditing.value ? 'Cập nhật thành công!' : 'Thêm mới thành công!',
          showConfirmButton: false,
          timer: 1500
        })
      } catch (error) {
        console.error('Error submitting form:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Có lỗi xảy ra khi xử lý yêu cầu'
        })
      }
    }

    const toggleStatus = async (item) => {
      try {
        const result = await Swal.fire({
          title: 'Xác nhận',
          text: `Bạn có chắc muốn ${item.trangThai ? 'khóa' : 'mở khóa'} tài khoản này?`,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Đồng ý',
          cancelButtonText: 'Hủy'
        })

        if (result.isConfirmed) {
          await changeStatusNhanVien(item.id)
          await loadData()
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Thay đổi trạng thái thành công',
            showConfirmButton: false,
            timer: 1500
          })
        }
      } catch (error) {
        console.error('Error toggling status:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể thay đổi trạng thái'
        })
      }
    }

    const changePage = (newPage) => {
      if (newPage >= 0 && newPage < totalPages.value) {
        page.value = newPage
        loadData()
      }
    }

    const formatDate = (date) => {
      if (!date) return ''
      return new Date(date).toLocaleDateString('vi-VN')
    }

    const getStatusBadgeClass = (status) => {
      return `badge ${status ? 'bg-success' : 'bg-danger'}`
    }

    onMounted(() => {
      formModal.value = new Modal(document.getElementById('nhanVienModal'))
      detailModal.value = new Modal(document.getElementById('detailModal'))
      loadData()
    })

    return {
      nhanVienList,
      loading,
      page,
      size,
      totalPages,
      isEditing,
      formData,
      selectedItem,
      showAddModal,
      showEditModal,
      viewDetail,
      submitForm,
      toggleStatus,
      changePage,
      formatDate,
      getStatusBadgeClass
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
