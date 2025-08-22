<template>
  <div class="container-fluid">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Quản lý khách hàng</h5>
        <button class="btn btn-primary" @click="showAddModal">
          <i class="fas fa-plus"></i> Thêm khách hàng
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
                  <th>Tên khách hàng</th>
                  <th>Số điện thoại</th>
                  <th>Email</th>
                  <th>Địa chỉ</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in khachHangList" :key="item.id">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.tenKhachHang }}</td>
                  <td>{{ item.soDienThoai }}</td>
                  <td>{{ item.email }}</td>
                  <td>{{ item.diaChi }}</td>
                  <td>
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

    <!-- Modal thêm/sửa khách hàng -->
    <div class="modal fade" id="khachHangModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditing ? 'Cập nhật khách hàng' : 'Thêm khách hàng' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm">
              <div class="mb-3">
                <label class="form-label">Tên khách hàng</label>
                <input type="text" class="form-control" v-model="formData.tenKhachHang" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Số điện thoại</label>
                <input type="tel" class="form-control" v-model="formData.soDienThoai" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" v-model="formData.email" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Địa chỉ</label>
                <input type="text" class="form-control" v-model="formData.diaChi" required>
              </div>
              <div class="mb-3" v-if="!isEditing">
                <label class="form-label">Mật khẩu</label>
                <input type="password" class="form-control" v-model="formData.matKhau" required>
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
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Modal } from 'bootstrap'
import {
  getAllKhachHang,
  createKhachHang,
  updateKhachHang,
  deleteKhachHang
} from '../service/khachHangService'
import Swal from 'sweetalert2'

export default {
  name: 'KhachHang',
  setup() {
    const khachHangList = ref([])
    const loading = ref(false)
    const formModal = ref(null)
    const isEditing = ref(false)
    const formData = ref({
      tenKhachHang: '',
      soDienThoai: '',
      email: '',
      diaChi: '',
      matKhau: ''
    })

    const loadData = async () => {
      try {
        loading.value = true
        const response = await getAllKhachHang()
        khachHangList.value = response.data
      } catch (error) {
        console.error('Error loading khach hang:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể tải danh sách khách hàng'
        })
      } finally {
        loading.value = false
      }
    }

    const resetForm = () => {
      formData.value = {
        tenKhachHang: '',
        soDienThoai: '',
        email: '',
        diaChi: '',
        matKhau: ''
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
      formData.value.matKhau = '' // Không hiển thị mật khẩu
      formModal.value.show()
    }

    const submitForm = async () => {
      try {
        if (isEditing.value) {
          await updateKhachHang(formData.value.id, formData.value)
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Cập nhật khách hàng thành công',
            timer: 1500,
            showConfirmButton: false
          })
        } else {
          await createKhachHang(formData.value)
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Thêm khách hàng thành công',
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
        text: `Bạn có chắc chắn muốn xóa khách hàng "${item.tenKhachHang}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Xóa',
        cancelButtonText: 'Hủy'
      })

      if (result.isConfirmed) {
        try {
          await deleteKhachHang(item.id)
          await loadData()
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Xóa khách hàng thành công',
            timer: 1500,
            showConfirmButton: false
          })
        } catch (error) {
          console.error('Error deleting khach hang:', error)
          Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không thể xóa khách hàng'
          })
        }
      }
    }

    onMounted(() => {
      formModal.value = new Modal(document.getElementById('khachHangModal'))
      loadData()
    })

    return {
      khachHangList,
      loading,
      isEditing,
      formData,
      showAddModal,
      showEditModal,
      submitForm,
      confirmDelete
    }
  }
}
</script>

<style scoped>
.card {
  box-shadow: 0 0.15rem 1.75rem 0 rgba(33, 40, 50, 0.15);
}
.table th {
  white-space: nowrap;
}
</style>
