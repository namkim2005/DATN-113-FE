<script setup>
import { ref, onMounted } from 'vue';

const xuatXu = ref([]);
const showModal = ref(false);
const form = ref({ maXuatXu: '', tenXuatXu: '' });
const isSaving = ref(false);
const errorMsg = ref('');
const isEditing = ref(false);
const editingId = ref(null);

const showDetailModal = ref(false);
const detailData = ref(null);
const isDetailLoading = ref(false);
const detailError = ref('');

const isDeleting = ref(null);

const fetchXuatXu = async () => {
  try {
    const response = await fetch('http://localhost:8080/api/xuatxu');
    if (!response.ok) throw new Error('Network response was not ok');
    xuatXu.value = await response.json();
  } catch (error) {
    console.error('Error fetching xuat xu:', error);
  }
};

const openModal = (xx = null) => {
  if (xx) {
    form.value = { maXuatXu: xx.maXuatXu, tenXuatXu: xx.tenXuatXu };
    isEditing.value = true;
    editingId.value = xx.idXuatXu;
  } else {
    form.value = { maXuatXu: '', tenXuatXu: '' };
    isEditing.value = false;
    editingId.value = null;
  }
  errorMsg.value = '';
  showModal.value = true;
};
const closeModal = () => showModal.value = false;

const submitForm = async () => {
  isSaving.value = true;
  errorMsg.value = '';
  try {
    let response;
    // Đảm bảo truyền đúng định dạng cho backend (có thể cần cả trường moTa và trường trangThai nếu backend yêu cầu)
    const body = {
      maXuatXu: form.value.maXuatXu?.trim() || '',
      tenXuatXu: form.value.tenXuatXu?.trim() || '',
      moTa: '' // hoặc lấy từ form nếu có, nếu không thì truyền rỗng
    };
    if (isEditing.value && editingId.value) {
      response = await fetch(`http://localhost:8080/api/xuatxu/update/${editingId.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!response.ok) throw new Error('Cập nhật xuất xứ thất bại');
    } else {
      response = await fetch('http://localhost:8080/api/xuatxu/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!response.ok) throw new Error('Tạo xuất xứ thất bại');
    }
    await fetchXuatXu();
    showModal.value = false;
  } catch (e) {
    errorMsg.value = e.message || 'Có lỗi xảy ra';
  } finally {
    isSaving.value = false;
  }
};

const openDetailModal = async (id) => {
  showDetailModal.value = true;
  detailData.value = null;
  detailError.value = '';
  isDetailLoading.value = true;
  try {
    const response = await fetch(`http://localhost:8080/api/xuatxu/${id}`);
    if (!response.ok) throw new Error('Không tìm thấy xuất xứ');
    detailData.value = await response.json();
  } catch (e) {
    detailError.value = e.message || 'Có lỗi xảy ra';
  } finally {
    isDetailLoading.value = false;
  }
};
const closeDetailModal = () => showDetailModal.value = false;

const deleteXuatXu = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa xuất xứ này?')) return;
  isDeleting.value = id;
  try {
    const response = await fetch(`http://localhost:8080/api/xuatxu/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Xóa thất bại');
    await fetchXuatXu();
  } catch (e) {
    alert(e.message || 'Có lỗi khi xóa');
  } finally {
    isDeleting.value = null;
  }
};

onMounted(() => {
  fetchXuatXu();
});
</script>

<template>
  <div class="xuatxu-container">
    <div class="header">
      <h2>Danh sách Xuất Xứ</h2>
      <button class="btn btn-add" @click="openModal">+ Thêm mới</button>
    </div>
    <table class="styled-table">
      <thead>
        <tr>
          <th>STT</th>
          <th>Mã xuất xứ</th>
          <th>Tên xuất xứ</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="xx, index in xuatXu" :key="xx.idXuatXu">
          <td>{{ index + 1 }}</td>
          <td>{{ xx.maXuatXu }}</td>
          <td>{{ xx.tenXuatXu }}</td>
          <td>
            <button class="btn btn-detail" @click="openDetailModal(xx.idXuatXu)">Chi tiết</button>
            <button class="btn btn-edit" @click="openModal(xx)">✎</button>
            <button class="btn btn-delete" :disabled="isDeleting===xx.idXuatXu" @click="deleteXuatXu(xx.idXuatXu)">
              🗑
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal Thêm/Sửa -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal-content">
        <h3>{{ isEditing ? 'Cập nhật xuất xứ' : 'Thêm xuất xứ mới' }}</h3>
        <form @submit.prevent="submitForm">
          <!-- <label>Mã xuất xứ</label>
          <input v-model="form.maXuatXu" required /> -->
          <label>Tên xuất xứ</label>
          <input v-model="form.tenXuatXu" required />
          <div class="modal-actions">
            <button type="button" @click="closeModal" class="btn cancel-btn">Hủy</button>
            <button type="submit" class="btn btn-add" :disabled="isSaving">{{ isSaving ? 'Đang lưu...' : (isEditing ? 'Cập nhật' : 'Lưu') }}</button>
          </div>
          <div v-if="errorMsg" class="error-msg">{{ errorMsg }}</div>
        </form>
      </div>
    </div>

    <!-- Modal Chi tiết -->
    <div v-if="showDetailModal" class="modal-overlay">
      <div class="modal-content">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <h3 style="margin: 0;">Chi tiết xuất xứ</h3>
          <button @click="closeDetailModal" class="btn close-btn" style="background: none; color: #888; font-size: 22px; padding: 0 8px; border: none;">×</button>
        </div>
        <div v-if="isDetailLoading">Đang tải...</div>
        <div v-else-if="detailError" class="error-msg">{{ detailError }}</div>
        <div v-else-if="detailData">
          <p><b>ID:</b> {{ detailData.idXuatXu }}</p>
          <p><b>Mã:</b> {{ detailData.maXuatXu }}</p>
          <p><b>Tên:</b> {{ detailData.tenXuatXu }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.xuatxu-container {
  max-width: 1200px;
  margin: auto;
  padding: 32px 24px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}

h2 {
  color: #1e3a8a;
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

.btn {
  border: none;
  border-radius: 6px;
  padding: 8px 12px;
  cursor: pointer;
  font-size: 13px;
}

.btn-add {
  background-color: #2563eb;
  color: white;
}

.btn-detail {
  background-color: #0ea5e9;
  color: white;
  margin-right: 4px;
}

.btn-edit {
  background-color: #fde047;
  margin-right: 4px;
}

.btn-delete {
  background-color: #ef4444;
  color: white;
}

.cancel-btn {
  background-color: #cbd5e1;
  color: #111;
  margin-right: 8px;
}

.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.2);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.modal-content {
  background: white;
  padding: 24px;
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
}

.modal-content form input {
  width: 100%;
  margin-bottom: 12px;
  padding: 8px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.error-msg {
  color: red;
  margin-top: 8px;
}

.close-btn {
  background: none;
  border: none;
  color: #888;
  font-size: 22px;
  cursor: pointer;
  margin-left: 8px;
  margin-top: -4px;
  transition: color 0.2s;
}
.close-btn:hover {
  color: #ef4444;
}
</style>
