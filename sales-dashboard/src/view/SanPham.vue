<script setup>
import { ref, onMounted } from 'vue';
import { getAllSanPham, getSanPhamById, createSanPham, updateSanPham, deleteSanPham, filterSanPham, searchSanPham, getSanPhamPage } from '../service/sanPhamService';
import { getAllKieuDang } from '../service/kieuDangService';
import { getAllDanhMuc } from '../service/danhMucService';
import { getAllThuongHieu } from '../service/thuongHieuService';
import { getAllChatLieu } from '../service/chatLieuService';
import { getAllXuatXu } from '../service/xuatXuService';
import { getAllMauSac } from '../service/mauSacService';
import { getAllKichThuoc } from '../service/kichThuocService';
import { useRouter } from 'vue-router';

const currentPage = ref(0);
const sanPham = ref([]);
const showModal = ref(false);
const form = ref({
  maSanPham: '',
  tenSanPham: '',
  moTa: '',
  soLuong: 0,
  trangThai: 'Còn hàng',
  idKieuDang: '',
  iddanhMuc: '',
  idThuongHieu: '',
  idChatLieu: '',
  idXuatXu: '',
  idMauSacList: [],
  idKichThuocList: [],
  imagePreviews: [],
  images: []
});
const isSaving = ref(false);
const errorMsg = ref('');
const isEditing = ref(false);
const editingId = ref(null);

const showDetailModal = ref(false);
const detailData = ref(null);
const isDetailLoading = ref(false);
const detailError = ref('');

const isDeleting = ref(null);

const kieuDangList = ref([]);
const danhMucList = ref([]);
const thuongHieuList = ref([]);
const chatLieuList = ref([]);
const xuatXuList = ref([]);
const mauSacList = ref([]);
const kichThuocList = ref([]);

const filter = ref({
  kieuDang: '',
  danhMuc: '',
  thuongHieu: '',
  chatLieu: '',
  xuatXu: ''
});
const searchKeyword = ref('');
const isLoadingPage = ref(false);
const router = useRouter();
const imageError = ref('');

const fetchSanPham = async () => {
  try {
    const response = await getAllSanPham();
    sanPham.value = response.data;
  } catch (error) {
    console.error('Error fetching sản phẩm:', error);
  }
};

const fetchSanPhamPage = async (page = 0) => {
  isLoadingPage.value = true;
  try {
    const response = await getSanPhamPage(page);
    sanPham.value = response.data;
    currentPage.value = page;
  } catch (error) {
    console.error('Error fetching sản phẩm page:', error);
  } finally {
    isLoadingPage.value = false;
  }
};

const openModal = (sp = null) => {
  if (sp) {
    form.value = {
      // Đảm bảo luôn có maSanPham khi sửa
      maSanPham: sp.maSanPham || '', // <-- thêm dòng này để không bị null khi update
      tenSanPham: sp.tenSanPham,
      moTa: sp.moTa,
      soLuong: sp.soLuong,
      idKieuDang: sp.kieuDangRespone?.idKieuDang || '',
      iddanhMuc: sp.danhMucRespone?.idDanhMuc || '',
      idThuongHieu: sp.thuongHieuRespone?.idThuongHieu || '',
      idChatLieu: sp.chatLieuRespone?.idChatLieu || '',
      idXuatXu: sp.xuatXuRespone?.idXuatXu || '',
      trangThai: sp.trangThai || 'Còn hàng'
    };
    isEditing.value = true;
    editingId.value = sp.idSanPham;
  } else {
    form.value = {
      maSanPham: '', // <-- giữ nguyên cho tạo mới
      tenSanPham: '',
      moTa: '',
      soLuong: 0,
      idKieuDang: '',
      iddanhMuc: '',
      idThuongHieu: '',
      idChatLieu: '',
      idXuatXu: '',
      trangThai: 'Còn hàng'
    };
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
    // Không kiểm tra form.value.maSanPham nữa
    if (!form.value.tenSanPham || !form.value.soLuong || !form.value.trangThai
      || !form.value.idKieuDang || !form.value.iddanhMuc || !form.value.idThuongHieu || !form.value.idChatLieu || !form.value.idXuatXu) {
      errorMsg.value = 'Vui lòng nhập đầy đủ thông tin!';
      isSaving.value = false;
      return;
    }
    // Đảm bảo maSanPham luôn có giá trị khi update
    if (isEditing.value && !form.value.maSanPham) {
      errorMsg.value = 'Mã sản phẩm không được để trống!';
      isSaving.value = false;
      return;
    }
    const payload = {
      ...form.value,
      trangThai: form.value.trangThai === 'Còn hàng' ? 1 : 0
    };
    if (isEditing.value && editingId.value) {
      response = await updateSanPham(editingId.value, payload);
      if (response.status !== 200) throw new Error('Cập nhật sản phẩm thất bại');
    } else {
      response = await createSanPham(payload);
      if (response.status !== 200 && response.status !== 201) throw new Error('Tạo sản phẩm thất bại');
    }
    await fetchSanPham();
    showModal.value = false;
  } catch (e) {
    errorMsg.value = e.response?.data?.message || e.message || 'Có lỗi xảy ra';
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
    const response = await getSanPhamById(id);
    detailData.value = response.data;
  } catch (e) {
    detailError.value = e.message || 'Có lỗi xảy ra';
  } finally {
    isDetailLoading.value = false;
  }
};
const closeDetailModal = () => showDetailModal.value = false;

const deleteSanPhamHandler = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return;
  isDeleting.value = id;
  try {
    const response = await deleteSanPham(id);
    if (response.status !== 200 && response.status !== 204) throw new Error('Xóa thất bại');
    await fetchSanPham();
  } catch (e) {
    alert(e.message || 'Có lỗi khi xóa');
  } finally {
    isDeleting.value = null;
  }
};

const fetchAllOptions = async () => {
  try {
    kieuDangList.value = (await getAllKieuDang()).data;
    danhMucList.value = (await getAllDanhMuc()).data;
    thuongHieuList.value = (await getAllThuongHieu()).data;
    chatLieuList.value = (await getAllChatLieu()).data;
    xuatXuList.value = (await getAllXuatXu()).data;
    // Lấy dữ liệu màu sắc và kích thước
    mauSacList.value = (await getAllMauSac()).data || [];
    kichThuocList.value = (await getAllKichThuoc()).data || [];
  } catch (e) {
    mauSacList.value = [];
    kichThuocList.value = [];
  }
};

const onFilter = async () => {
  try {
    const params = { ...filter.value };
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null) delete params[key];
    });
    const response = await filterSanPham(params);
    sanPham.value = response.data;
  } catch (e) {
    alert('Lọc thất bại');
  }
};

const onClearFilter = async () => {
  filter.value = {
    kieuDang: '',
    danhMuc: '',
    thuongHieu: '',
    chatLieu: '',
    xuatXu: ''
  };
  await fetchSanPham();
};

const onSearch = async () => {
  if (!searchKeyword.value) return;
  try {
    const response = await searchSanPham(searchKeyword.value);
    sanPham.value = response.data;
  } catch (e) {
    alert('Tìm kiếm thất bại');
  }
};

const onClearSearch = async () => {
  searchKeyword.value = '';
  await fetchSanPham();
};

const goToSanPhamChiTiet = (idSanPham) => {
  router.push({ name: 'SanPhamChiTiet', params: { id: idSanPham } });
};

const onImageChange = (e) => {
  imageError.value = '';
  const files = Array.from(e.target.files);
  if (files.length + form.value.images.length > 4) {
    imageError.value = 'Chỉ được chọn tối đa 4 ảnh!';
    return;
  }
  // Thêm các ảnh mới vào cuối mảng
  const newImages = form.value.images.concat(files).slice(0, 4);
  form.value.images = newImages;
  form.value.imagePreviews = newImages.map(file => URL.createObjectURL(file));
};

const removeImage = (index) => {
  form.value.images.splice(index, 1);
  form.value.imagePreviews.splice(index, 1);
};

onMounted(() => {
  fetchSanPhamPage(0);
  fetchAllOptions();
});
</script>
<template>
  <div class="sanpham-container">
    <div class="header">
      <h2>Danh sách Sản Phẩm</h2>
      <button class="btn btn-add add-product-btn" @click="openModal">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" style="vertical-align: middle; margin-right: 8px;"><rect x="9" y="4" width="2" height="12" rx="1" fill="#fff"/><rect x="4" y="9" width="12" height="2" rx="1" fill="#fff"/></svg>
        Thêm sản phẩm
      </button>
    </div>
    <div class="search-bar" style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center;">
      <input v-model="searchKeyword" @keyup.enter="onSearch" placeholder="Tìm kiếm mã, tên, mô tả..." style="width: 260px;" />
      <button class="btn btn-add" @click="onSearch" type="button">Tìm kiếm</button>
      <button class="btn btn-detail" @click="onClearSearch" type="button" v-if="searchKeyword">Xóa</button>
    </div>
    <div class="filter-bar" style="display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; align-items: center;">
      <select v-model="filter.kieuDang" style="width: 120px;">
        <option value="">Kiểu dáng</option>
        <option v-for="item in kieuDangList" :key="item.idKieuDang" :value="item.tenKieuDang">{{ item.tenKieuDang }}</option>
      </select>
      <select v-model="filter.danhMuc" style="width: 120px;">
        <option value="">Danh mục</option>
        <option v-for="item in danhMucList" :key="item.idDanhMuc" :value="item.tenDanhMuc">{{ item.tenDanhMuc }}</option>
      </select>
      <select v-model="filter.thuongHieu" style="width: 120px;">
        <option value="">Thương hiệu</option>
        <option v-for="item in thuongHieuList" :key="item.idThuongHieu" :value="item.tenThuongHieu">{{ item.tenThuongHieu }}</option>
      </select>
      <select v-model="filter.chatLieu" style="width: 120px;">
        <option value="">Chất liệu</option>
        <option v-for="item in chatLieuList" :key="item.idChatLieu" :value="item.tenChatLieu">{{ item.tenChatLieu }}</option>
      </select>
      <select v-model="filter.xuatXu" style="width: 120px;">
        <option value="">Xuất xứ</option>
        <option v-for="item in xuatXuList" :key="item.idXuatXu" :value="item.tenXuatXu">{{ item.tenXuatXu }}</option>
      </select>
      <button class="btn btn-add" @click="onFilter" type="button">Lọc</button>
      <button class="btn btn-detail" @click="onClearFilter" type="button">Làm mới</button>
    </div>
    <table class="styled-table">
      <thead>
        <tr>
          <th>STT</th>
          <th>Mã SP</th>
          <th>Tên SP</th>
          <th>Số lượng</th>
          <!-- <th>Mô tả</th> -->
          <th>Ngày tạo</th>
          <!-- <th>Ngày sửa</th> -->
          <!-- <th>Danh mục</th>
          <th>Thương hiệu</th>
          <th>Chất liệu</th>
          <th>Kiểu dáng</th>
          <th>Xuất xứ</th> -->
          <th>Trạng thái</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="sp, index in sanPham" :key="sp.idSanPham">
          <td>{{ index + 1}}</td>
          <td>{{ sp.maSanPham }}</td>
          <td>{{ sp.tenSanPham }}</td>
          <td>{{ sp.soLuong }}</td>
          <!-- <td>{{ sp.moTa }}</td> -->
          <td>{{ sp.ngayTao ? new Date(sp.ngayTao).toLocaleString() : '' }}</td>
          <!-- <td>{{ sp.ngaySua ? new Date(sp.ngaySua).toLocaleString() : '' }}</td> -->
          <!-- <td>{{ sp.danhMucRespone?.tenDanhMuc }}</td>
          <td>{{ sp.thuongHieuRespone?.tenThuongHieu }}</td>
          <td>{{ sp.chatLieuRespone?.tenChatLieu }}</td>
          <td>{{ sp.kieuDangRespone?.tenKieuDang }}</td>
          <td>{{ sp.xuatXuRespone?.tenXuatXu }}</td> -->
          <td>
            {{ sp.trangThai === 'Còn hàng' ? 'Còn hàng' : 'Hết hàng' }}
          </td>
          <td class="action-cell">
            <div class="action-btns">
              <button class="btn btn-detail" @click="openDetailModal(sp.idSanPham)" title="Xem chi tiết" style="background: #fde047; color: #bfa100; border: 1.5px solid #fde047;">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#bfa100" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5"/><path d="M2 12C3.6 7.2 7.8 4 12 4s8.4 3.2 10 8c-1.6 4.8-5.8 8-10 8s-8.4-3.2-10-8z"/></svg>
              </button>
              <button class="btn btn-edit" @click="openModal(sp)" title="Sửa">
                <span style="font-size: 17px;">✎</span>
              </button>
              <button class="btn btn-delete" :disabled="isDeleting===sp.idSanPham" @click="deleteSanPhamHandler(sp.idSanPham)" title="Xóa">
                <span style="font-size: 17px;">🗑</span>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal Thêm/Sửa Sản Phẩm -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal-content">
        <h3>{{ isEditing ? 'Update sản phẩm' : 'Thêm sản phẩm' }}</h3>
        <form @submit.prevent="submitForm">
          <!-- Bỏ trường nhập mã sản phẩm -->
          <label>Tên sản phẩm</label>
          <input v-model="form.tenSanPham" required />
          <label>Mô tả</label>
          <textarea v-model="form.moTa"></textarea>
          <label>Số lượng</label>
          <input type="number" v-model.number="form.soLuong" min="1" required />
          <label>Trạng thái</label>
          <select v-model="form.trangThai" required>
            <option value="Còn hàng">Còn hàng</option>
            <option value="Hết hàng">Hết hàng</option>
          </select>
          <label>Kiểu dáng</label>
          <select v-model="form.idKieuDang" required>
            <option disabled value="">Chọn kiểu dáng</option>
            <option v-for="item in kieuDangList" :key="item.idKieuDang" :value="item.idKieuDang">
              {{ item.tenKieuDang }}
            </option>
          </select>
          <label>Danh mục</label>
          <select v-model="form.iddanhMuc" required>
            <option disabled value="">Chọn danh mục</option>
            <option v-for="item in danhMucList" :key="item.idDanhMuc" :value="item.idDanhMuc">
              {{ item.tenDanhMuc }}
            </option>
          </select>
          <label>Thương hiệu</label>
          <select v-model="form.idThuongHieu" required>
            <option disabled value="">Chọn thương hiệu</option>
            <option v-for="item in thuongHieuList" :key="item.idThuongHieu" :value="item.idThuongHieu">
              {{ item.tenThuongHieu }}
            </option>
          </select>
          <label>Chất liệu</label>
          <select v-model="form.idChatLieu" required>
            <option disabled value="">Chọn chất liệu</option>
            <option v-for="item in chatLieuList" :key="item.idChatLieu" :value="item.idChatLieu">
              {{ item.tenChatLieu }}
            </option>
          </select>
          <label>Xuất xứ</label>
          <select v-model="form.idXuatXu" required>
            <option disabled value="">Chọn xuất xứ</option>
            <option v-for="item in xuatXuList" :key="item.idXuatXu" :value="item.idXuatXu">
              {{ item.tenXuatXu }}
            </option>
          </select>
          <!-- Thêm màu sắc -->
          <label>Màu sắc</label>
          <select v-model="form.idMauSacList" multiple required style="height: 90px;">
            <option v-if="!mauSacList?.length" disabled>Không có dữ liệu màu sắc</option>
            <option v-for="item in mauSacList" :key="item.idMauSac" :value="item.idMauSac">
              {{ item.tenMauSac }}
            </option>
          </select>
          <!-- Thêm kích thước -->
          <label>Kích thước</label>
          <select v-model="form.idKichThuocList" multiple required style="height: 90px;">
            <option v-if="!kichThuocList?.length" disabled>Không có dữ liệu kích thước</option>
            <option v-for="item in kichThuocList" :key="item.idKichThuoc" :value="item.idKichThuoc">
              {{ item.tenKichThuoc }}
            </option>
          </select>
          <!-- Thêm hình ảnh sản phẩm -->
          <label>Hình ảnh sản phẩm</label>
          <input type="file" multiple @change="onImageChange" accept="image/*" />
          <div v-if="form.imagePreviews && form.imagePreviews.length" style="display: flex; gap: 32px; flex-wrap: wrap; margin-bottom: 12px;">
            <div v-for="(img, idx) in form.imagePreviews.slice(0, 4)" :key="idx" style="position: relative;">
              <img
                :src="img"
                style="width: 260px; height: 260px; object-fit: cover; border-radius: 16px; border: 2.5px solid #2563eb; box-shadow: 0 6px 24px rgba(37,99,235,0.15); background: #fff;"
                alt="preview"
              />
              <span style="position: absolute; top: 10px; right: 18px; background: #fff; color: #ef4444; border-radius: 50%; font-size: 32px; font-weight: bold; padding: 0 14px; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.13);"
                @click="removeImage(idx)">×</span>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" @click="closeModal" class="btn cancel-btn">Hủy</button>
            <button type="submit" class="btn btn-add" :disabled="isSaving">
              {{ isSaving ? (isEditing ? 'Đang lưu...' : 'Đang thêm...') : (isEditing ? 'Cập nhật' : 'Thêm sản phẩm') }}
            </button>
          </div>
          <div v-if="errorMsg" class="error-msg">{{ errorMsg }}</div>
        </form>
      </div>
    </div>

    <!-- Modal Chi tiết Sản Phẩm -->
    <div v-if="showDetailModal" class="modal-overlay">
      <div class="modal-content">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <h3>Chi tiết sản phẩm</h3>
          <button @click="closeDetailModal" class="close-x-btn" aria-label="Đóng">×</button>
        </div>
        <div v-if="isDetailLoading">Đang tải...</div>
        <div v-else-if="detailError" class="error-msg">{{ detailError }}</div>
        <div v-else-if="detailData">
          <p><b>ID:</b> {{ detailData.idSanPham }}</p>
          <p><b>Mã sản phẩm:</b> {{ detailData.maSanPham }}</p>
          <p><b>Tên sản phẩm:</b> {{ detailData.tenSanPham }}</p>
          <p><b>Mô tả:</b> {{ detailData.moTa }}</p>
          <p><b>Số lượng:</b> {{ detailData.soLuong }}</p>
          <p><b>Ngày tạo:</b> {{ detailData.ngayTao ? new Date(detailData.ngayTao).toLocaleString() : '' }}</p>
          <p><b>Ngày sửa:</b> {{ detailData.ngaySua ? new Date(detailData.ngaySua).toLocaleString() : '' }}</p>
          <p><b>Kiểu dáng:</b> {{ detailData.kieuDangRespone ? detailData.kieuDangRespone.tenKieuDang : 'Không có dữ liệu' }}</p>
          <p><b>Danh mục:</b> {{ detailData.danhMucRespone ? detailData.danhMucRespone.tenDanhMuc : 'Không có dữ liệu' }}</p>
          <p><b>Thương hiệu:</b> {{ detailData.thuongHieuRespone ? detailData.thuongHieuRespone.tenThuongHieu : 'Không có dữ liệu' }}</p>
          <p><b>Chất liệu:</b> {{ detailData.chatLieuRespone ? detailData.chatLieuRespone.tenChatLieu : 'Không có dữ liệu' }}</p>
          <p><b>Xuất xứ:</b> {{ detailData.xuatXuRespone ? detailData.xuatXuRespone.tenXuatXu : 'Không có dữ liệu' }}</p>
          <p><b>Trạng thái:</b> {{ detailData.trangThai === 'Còn hàng' ? 'Còn hàng' : 'Hết hàng' }}</p>
        </div>
      </div>
    </div>

    <!-- Thanh phân trang -->
    <div class="pagination-bar" style="display: flex; gap: 8px; align-items: center; justify-content: flex-end; margin: 18px 0 8px 0;">
      <button class="btn btn-detail" :disabled="currentPage === 0 || isLoadingPage" @click="fetchSanPhamPage(currentPage - 1)">&lt; Trước</button>
      <span>Trang {{ currentPage + 1 }}</span>
      <button class="btn btn-detail" :disabled="isLoadingPage" @click="fetchSanPhamPage(currentPage + 1)">Sau &gt;</button>
    </div>
    <!-- Modal, Detail, ... có thể bổ sung sau -->
  </div>
</template>
<style scoped>
.sanpham-container {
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
.search-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  align-items: center;
}
.search-bar input {
  padding: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 15px;
  min-width: 240px;
  background: #f8fafc;
  transition: border 0.2s;
}
.search-bar input:focus {
  border: 1.5px solid #2563eb;
  outline: none;
  background: #fff;
}
.search-bar .btn-add {
  background: #2563eb;
  color: #fff;
  font-weight: 500;
  border-radius: 6px;
  padding: 8px 18px;
  transition: background 0.2s;
}
.search-bar .btn-add:hover {
  background: #1e40af;
}
.search-bar .btn-detail {
  background: #e0e7ef;
  color: #2563eb;
  font-weight: 500;
  border-radius: 6px;
  padding: 8px 14px;
  transition: background 0.2s;
}
.search-bar .btn-detail:hover {
  background: #c7d2fe;
}

.filter-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
  align-items: center;
}
.filter-bar select {
  padding: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 15px;
  background: #f8fafc;
  min-width: 110px;
  transition: border 0.2s;
}
.filter-bar select:focus {
  border: 1.5px solid #2563eb;
  outline: none;
  background: #fff;
}
.filter-bar .btn-add {
  background: #2563eb;
  color: #fff;
  font-weight: 500;
  border-radius: 6px;
  padding: 8px 18px;
  transition: background 0.2s;
}
.filter-bar .btn-add:hover {
  background: #1e40af;
}
.filter-bar .btn-detail {
  background: #0ea5e9;
  color: #fff;
  font-weight: 500;
  border-radius: 6px;
  padding: 8px 14px;
  transition: background 0.2s;
}
.filter-bar .btn-detail:hover {
  background: #0369a1;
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
.styled-table td.action-cell {
  background: #f8fafc;
  min-width: 110px;
  padding: 6px 6px;
}
.action-btns {
  display: flex;
  gap: 6px;
  align-items: center;
}
.btn.btn-detail {
  background: #0ea5e9;
  color: #fff;
  border-radius: 5px;
  padding: 4px 12px;
  font-size: 13px;
  font-weight: 500;
  min-width: 60px;
  height: 32px;
}
.btn.btn-detail:hover {
  background: #0369a1;
}
.btn.btn-edit {
  background: #fde047;
  color: #333;
  border-radius: 5px;
  padding: 4px 8px;
  font-size: 15px;
  min-width: 32px;
  height: 32px;
}
.btn.btn-edit:hover {
  background: #facc15;
}
.btn.btn-delete {
  background: #ef4444;
  color: #fff;
  border-radius: 5px;
  padding: 4px 8px;
  font-size: 15px;
  min-width: 32px;
  height: 32px;
}
.btn.btn-delete:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btn.btn-delete:hover:not(:disabled) {
  background: #b91c1c;
}
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-content {
  background: #fff;
  padding: 24px;
  border-radius: 8px;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  max-height: 90vh;
  overflow-y: auto;
}
.modal-content h3 {
  margin-top: 0;
  margin-bottom: 16px;
  color: #1e3a8a;
}
.modal-content label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}
.modal-content input,
.modal-content select,
.modal-content textarea {
  width: 100%;
  padding: 10px;
  margin-bottom: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-size: 14px;
}
.modal-content textarea {
  resize: vertical;
}
.modal-actions {
  display: flex;
  justify-content: flex-end;
}
.cancel-btn {
  background-color: #f1f5f9;
  color: #333;
  margin-right: 8px;
}
.error-msg {
  color: #ef4444;
  margin-top: -12px;
  margin-bottom: 16px;
}
.close-x-btn {
  background: none;
  border: none;
  font-size: 28px;
  font-weight: bold;
  color: #888;
  cursor: pointer;
  line-height: 1;
  padding: 0 8px;
  margin-left: 8px;
  transition: color 0.2s;
}
.close-x-btn:hover {
  color: #ef4444;
}
.add-product-btn {
  background: linear-gradient(90deg, #2563eb 0%, #1e40af 100%);
  color: #fff;
  font-weight: 600;
  border-radius: 8px;
  padding: 10px 22px;
  font-size: 16px;
  box-shadow: 0 2px 8px rgba(37,99,235,0.08);
  display: flex;
  align-items: center;
  border: none;
  transition: background 0.2s, box-shadow 0.2s;
}
.add-product-btn:hover {
  background: linear-gradient(90deg, #1e40af 0%, #2563eb 100%);
  box-shadow: 0 4px 16px rgba(37,99,235,0.13);
}
</style>