// Service gọi API sản phẩm chi tiết giống như service sản phẩm

import axios from 'axios'

const API_URL = 'http://localhost:8080/api/san-pham-chi-tiet'

// Lấy tất cả sản phẩm chi tiết
export const getAllSanPhamChiTiet = () => axios.get(API_URL)

// Lấy chi tiết theo id sản phẩm chi tiết (trả về 1 đối tượng)
export const getSanPhamChiTietById = (id) => axios.get(`${API_URL}/${id}`)

// Nếu cần lấy theo id sản phẩm cha (nếu backend có mapping này)
// export const getSanPhamChiTietBySanPhamId = (idSanPham) => axios.get(`${API_URL}/san-pham/${idSanPham}`)
// }
