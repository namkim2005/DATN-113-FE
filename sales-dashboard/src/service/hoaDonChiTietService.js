import api from '../plugins/axios'

const BASE_URL = '/hoa-don-chi-tiet'

// ================================
// QUERY OPERATIONS API ONLY
// ================================

// 13. Lấy chi tiết hóa đơn theo ID
export const getHoaDonChiTietById = (id) => {
  return api.get(`${BASE_URL}/${id}`)
}

// 14. Lấy tất cả chi tiết của một hóa đơn
export const getHoaDonChiTietByHoaDonId = (hoaDonId) => {
  return api.get(`${BASE_URL}/by-hoa-don/${hoaDonId}`)
}

// 15. Lấy tất cả chi tiết hóa đơn (Admin)
export const getAllHoaDonChiTiet = () => {
  return api.get(`${BASE_URL}/all`)
}

// ================================
// DEPRECATED - Use HoaDonService instead
// ================================

export const createHoaDonChiTiet = (hoaDonChiTiet) => {
  console.warn('createHoaDonChiTiet is deprecated. Use HoaDonService.addSanPhamToHoaDon instead')
  throw new Error('Use HoaDonService.addSanPhamToHoaDon for business operations')
}

export const updateHoaDonChiTiet = (id, hoaDonChiTiet) => {
  console.warn('updateHoaDonChiTiet is deprecated. Use HoaDonService.updateSanPhamInHoaDon instead')
  throw new Error('Use HoaDonService.updateSanPhamInHoaDon for business operations')
}

export const deleteHoaDonChiTiet = (id) => {
  console.warn('deleteHoaDonChiTiet is deprecated. Use HoaDonService.removeSanPhamFromHoaDon instead')
  throw new Error('Use HoaDonService.removeSanPhamFromHoaDon for business operations')
}
