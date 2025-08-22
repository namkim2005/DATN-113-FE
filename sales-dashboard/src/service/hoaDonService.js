import api from '../plugins/axios'

const baseUrl = '/hoa-don'

// ================================
// BUSINESS OPERATIONS API
// ================================

// 1. Tạo hóa đơn mới
export const createHoaDon = (data) => {
  return api.post(`${baseUrl}`, data)
}

// 2. Lấy hóa đơn theo ID  
export const getHoaDonById = (id) => {
  return api.get(`${baseUrl}/${id}`)
}

// 3. Lấy danh sách hóa đơn (có filter)
export const getAllHoaDon = (params = {}) => {
  return api.get(`${baseUrl}`, { params })
}

// Lấy hóa đơn theo trạng thái (wrapper cho tương thích)
export const getHoaDonByTrangThai = (status) => {
  return getAllHoaDon({ status })
}

// 4. Cập nhật metadata hóa đơn
export const updateHoaDon = (id, data) => {
  return api.put(`${baseUrl}/${id}`, data)
}

// ================================
// CHI TIẾT HÓA ĐƠN OPERATIONS
// ================================

// 5. Thêm sản phẩm vào hóa đơn
export const addSanPhamToHoaDon = (hoaDonId, data) => {
  return api.post(`${baseUrl}/${hoaDonId}/chi-tiet`, data)
}

// 6. Cập nhật sản phẩm trong hóa đơn  
export const updateSanPhamInHoaDon = (hoaDonId, chiTietId, data) => {
  return api.put(`${baseUrl}/${hoaDonId}/chi-tiet/${chiTietId}`, data)
}

// 7. Xóa sản phẩm khỏi hóa đơn
export const removeSanPhamFromHoaDon = (hoaDonId, chiTietId) => {
  return api.delete(`${baseUrl}/${hoaDonId}/chi-tiet/${chiTietId}`)
}

// ================================
// VOUCHER OPERATIONS  
// ================================

// 8. Áp dụng voucher
export const applyVoucher = (hoaDonId, code) => {
  return api.post(`${baseUrl}/${hoaDonId}/apply-voucher`, { code })
}

// 9. Hủy voucher
export const removeVoucher = (hoaDonId) => {
  return api.delete(`${baseUrl}/${hoaDonId}/voucher`)
}

// ================================
// THANH TOÁN & HỦY
// ================================

// 10. Thanh toán hóa đơn
export const thanhToanHoaDon = (hoaDonId, paymentData) => {
  return api.post(`${baseUrl}/${hoaDonId}/thanh-toan`, paymentData)
}

// 11. Hủy hóa đơn
export const cancelHoaDon = (hoaDonId, reason = null) => {
  const data = reason ? { reason } : {}
  return api.post(`${baseUrl}/${hoaDonId}/cancel`, data)
}

// 12. Tính toán lại hóa đơn (debug/manual)
export const recalculateHoaDon = (id) => {
  return api.post(`${baseUrl}/${id}/recalculate`)
}

// ================================
// DEPRECATED - Giữ để tương thích
// ================================

export const deleteHoaDon = (id) => {
  console.warn('deleteHoaDon is deprecated, use cancelHoaDon instead')
  return cancelHoaDon(id, 'Hủy hóa đơn')
}

export const updateTrangThaiHoaDon = (id, trangThai) => {
  console.warn('updateTrangThaiHoaDon is deprecated, use specific operations instead')
  return api.put(`${baseUrl}/${id}`, { trangThai })
}
