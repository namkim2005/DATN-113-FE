<template>
  <div class="container-fluid">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Quản lý hóa đơn</h5>
        <div>
          <div class="btn-group me-2">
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
                  <th>Mã HĐ</th>
                  <th>Ngày đặt</th>
                  <th>Khách hàng</th>
                  <th>Tổng tiền</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in hoaDonList" :key="item.idHoaDon">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.maHoaDon }}</td>
                  <td>{{ formatDateTime(item.ngayDat) }}</td>
                  <td>{{ item.khachHang?.tenKhachHang || 'N/A' }}</td>
                  <td>{{ formatCurrency(item.tongTien) }}</td>
                  <td>
                    <span :class="getTrangThaiBadgeClass(item.trangThai)">
                      {{ getTrangThaiLabel(item.trangThai) }}
                    </span>
                  </td>
                  <td>
                    <button class="btn btn-sm btn-info me-2" @click="viewDetail(item)">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-primary me-2" @click="navigateToDetail(item)">
                      <i class="fas fa-edit"></i> Quản lý
                    </button>
                    <button 
                      v-if="item.trangThai === 0" 
                      class="btn btn-sm btn-success me-2"
                      @click="updateTrangThai(item.idHoaDon, 1)"
                    >
                      <i class="fas fa-check"></i>
                    </button>
                    <button 
                      v-if="item.trangThai === 0" 
                      class="btn btn-sm btn-danger"
                      @click="updateTrangThai(item.idHoaDon, 2)"
                    >
                      <i class="fas fa-times"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal chi tiết hóa đơn -->
    <div class="modal fade" id="hoaDonDetailModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Chi tiết hóa đơn</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedHoaDon">
            <div class="row mb-3">
              <div class="col-md-6">
                <p><strong>Mã hóa đơn:</strong> {{ selectedHoaDon.maHoaDon }}</p>
                <p><strong>Ngày đặt:</strong> {{ formatDateTime(selectedHoaDon.ngayDat) }}</p>
                <p><strong>Khách hàng:</strong> {{ selectedHoaDon.khachHang?.tenKhachHang || 'N/A' }}</p>
              </div>
              <div class="col-md-6">
                <p><strong>Tổng tiền:</strong> {{ formatCurrency(selectedHoaDon.tongTien) }}</p>
                <p><strong>Giảm giá KM:</strong> {{ formatCurrency(selectedHoaDon.daGiamGiaKhuyenMai) }}</p>
                <p><strong>Giảm giá liền:</strong> {{ formatCurrency(selectedHoaDon.daGiamGiaLien) }}</p>
              </div>
            </div>

            <h6 class="mb-3">Chi tiết sản phẩm</h6>
            <div class="table-responsive">
              <table class="table table-striped">
                <thead>
                  <tr>
                    <th>STT</th>
                    <th>Sản phẩm</th>
                    <th>Số lượng</th>
                    <th>Đơn giá</th>
                    <th>Thành tiền</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(detail, index) in selectedHoaDon.hoaDonChiTiets" :key="detail.idHoaDonChiTiet">
                    <td>{{ index + 1 }}</td>
                    <td>{{ detail.sanPhamChiTietId }}</td>
                    <td>{{ detail.soLuong }}</td>
                    <td>{{ formatCurrency(detail.donGia) }}</td>
                    <td>{{ formatCurrency(detail.tongTien) }}</td>
                  </tr>
                </tbody>
              </table>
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
import { useRouter } from 'vue-router'
import { Modal } from 'bootstrap'
import { getAllHoaDon, getHoaDonById, getHoaDonByTrangThai, updateTrangThaiHoaDon } from '../service/hoaDonService'
import Swal from 'sweetalert2'

export default {
  name: 'HoaDon',
  setup() {
    const router = useRouter()
    const hoaDonList = ref([])
    const loading = ref(false)
    const selectedHoaDon = ref(null)
    const selectedTrangThai = ref(null)
    const detailModal = ref(null)

    const trangThaiOptions = [
      { value: null, label: 'Tất cả' },
      { value: 0, label: 'Chờ xác nhận' },
      { value: 1, label: 'Đã xác nhận' },
      { value: 2, label: 'Đã hủy' }
    ]

    const loadHoaDon = async (trangThai = null) => {
      try {
        loading.value = true
        const response = trangThai !== null 
          ? await getHoaDonByTrangThai(trangThai)
          : await getAllHoaDon()
        hoaDonList.value = response.data
      } catch (error) {
        console.error('Error loading hoa don:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể tải danh sách hóa đơn'
        })
      } finally {
        loading.value = false
      }
    }

    const filterByTrangThai = async (trangThai) => {
      selectedTrangThai.value = trangThai
      await loadHoaDon(trangThai)
    }

    const viewDetail = async (hoaDon) => {
      try {
        const response = await getHoaDonById(hoaDon.idHoaDon)
        selectedHoaDon.value = response.data
        detailModal.value.show()
      } catch (error) {
        console.error('Error loading hoa don detail:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể tải chi tiết hóa đơn'
        })
      }
    }

    const navigateToDetail = (hoaDon) => {
      router.push(`/admin/hoa-don/${hoaDon.idHoaDon}`)
    }

    const updateTrangThai = async (id, trangThai) => {
      try {
        await updateTrangThaiHoaDon(id, trangThai)
        await loadHoaDon(selectedTrangThai.value)
        Swal.fire({
          icon: 'success',
          title: 'Thành công!',
          text: 'Cập nhật trạng thái thành công',
          timer: 1500,
          showConfirmButton: false
        })
      } catch (error) {
        console.error('Error updating trang thai:', error)
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Không thể cập nhật trạng thái'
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
      detailModal.value = new Modal(document.getElementById('hoaDonDetailModal'))
      loadHoaDon()
    })

    return {
      hoaDonList,
      loading,
      selectedHoaDon,
      selectedTrangThai,
      trangThaiOptions,
      filterByTrangThai,
      viewDetail,
      navigateToDetail,
      updateTrangThai,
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
.btn-group .btn {
  font-size: 0.875rem;
}
.table th {
  white-space: nowrap;
}
</style>
