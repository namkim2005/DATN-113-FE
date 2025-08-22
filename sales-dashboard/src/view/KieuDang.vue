<script setup>
import { ref, onMounted } from 'vue';

const kieuDang = ref([]);
const showModal = ref(false);
const form = ref({ maKieuDang: '', tenKieuDang: '', moTa: '' });
const isSaving = ref(false);
const errorMsg = ref('');
const isEditing = ref(false);
const editingId = ref(null);

const showDetailModal = ref(false);
const detailData = ref(null);
const isDetailLoading = ref(false);
const detailError = ref('');

const isDeleting = ref(null);

const fetchKieuDang = async () => {
  try {
    const response = await fetch('http://localhost:8080/api/kieudang');
    if (!response.ok) throw new Error('Network response was not ok');
    kieuDang.value = await response.json();
  } catch (error) {
    console.error('Error fetching kieu dang:', error);
  }
};

const openModal = (kd = null) => {
  if (kd) {
    form.value = { maKieuDang: kd.maKieuDang, tenKieuDang: kd.tenKieuDang, moTa: kd.moTa };
    isEditing.value = true;
    editingId.value = kd.idKieuDang;
  } else {
    form.value = { maKieuDang: '', tenKieuDang: '', moTa: '' };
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
    if (isEditing.value && editingId.value) {
      response = await fetch(`http://localhost:8080/api/kieudang/update/${editingId.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value)
      });
      if (!response.ok) throw new Error('Cập nhật kiểu dáng thất bại');
    } else {
      response = await fetch('http://localhost:8080/api/kieudang/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value)
      });
      if (!response.ok) throw new Error('Tạo kiểu dáng thất bại');
    }
    await fetchKieuDang();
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
    const response = await fetch(`http://localhost:8080/api/kieudang/${id}`);
    if (!response.ok) throw new Error('Không tìm thấy kiểu dáng');
    detailData.value = await response.json();
  } catch (e) {
    detailError.value = e.message || 'Có lỗi xảy ra';
  } finally {
    isDetailLoading.value = false;
  }
};
const closeDetailModal = () => showDetailModal.value = false;

const deleteKieuDang = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa kiểu dáng này?')) return;
  isDeleting.value = id;
  try {
    const response = await fetch(`http://localhost:8080/api/kieudang/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Xóa thất bại');
    await fetchKieuDang();
  } catch (e) {
    alert(e.message || 'Có lỗi khi xóa');
  } finally {
    isDeleting.value = null;
  }
};

onMounted(() => {
  fetchKieuDang();
});
</script>

<template>
  <div class="kieudang-container">
    <div class="header">
      <h2>Danh sách Kiểu Dáng</h2>
      <button class="btn btn-add" @click="openModal">+ Thêm mới</button>
    </div>
    <table class="styled-table">
      <thead>
        <tr>
          <th>STT</th>
          <th>Mã kiểu dáng</th>
          <th>Tên kiểu dáng</th>
          <th>Mô tả</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="kd, index in kieuDang" :key="kd.idKieuDang">
          <td>{{ index + 1 }}</td>
          <td>{{ kd.maKieuDang }}</td>
          <td>{{ kd.tenKieuDang }}</td>
          <td>{{ kd.moTa }}</td>
          <td>
            <button class="btn btn-detail" @click="openDetailModal(kd.idKieuDang)">Chi tiết</button>
            <button class="btn btn-edit" @click="openModal(kd)">✎</button>
            <button class="btn btn-delete" :disabled="isDeleting===kd.idKieuDang" @click="deleteKieuDang(kd.idKieuDang)">
              🗑
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal Thêm/Sửa -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal-content">
        <h3>{{ isEditing ? 'Cập nhật kiểu dáng' : 'Thêm kiểu dáng mới' }}</h3>
        <form @submit.prevent="submitForm">
          <!-- <label>Mã kiểu dáng</label>
          <input v-model="form.maKieuDang" required /> -->
          <label>Tên kiểu dáng</label>
          <input v-model="form.tenKieuDang" required />
          <label>Mô tả</label>
          <textarea v-model="form.moTa"></textarea>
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
          <h3 style="margin: 0;">Chi tiết kiểu dáng</h3>
          <button @click="closeDetailModal" class="btn close-btn" style="background: none; color: #888; font-size: 22px; padding: 0 8px; border: none;">×</button>
        </div>
        <div v-if="isDetailLoading">Đang tải...</div>
        <div v-else-if="detailError" class="error-msg">{{ detailError }}</div>
        <div v-else-if="detailData">
          <p><b>ID:</b> {{ detailData.idKieuDang }}</p>
          <p><b>Mã:</b> {{ detailData.maKieuDang }}</p>
          <p><b>Tên:</b> {{ detailData.tenKieuDang }}</p>
          <p><b>Mô tả:</b> {{ detailData.moTa }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kieudang-container {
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

.modal-content form input,
.modal-content form textarea {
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
