import axios from '../plugins/axios'

const BASE_URL = '/khuyenmai'

export const getAllKhuyenMai = () => {
  return axios.get(BASE_URL)
}

export const getKhuyenMaiById = (id) => {
  return axios.get(`${BASE_URL}/${id}`)
}

export const getKhuyenMaiByTrangThai = (trangThai) => {
  return axios.get(`${BASE_URL}/trang-thai/${trangThai}`)
}

export const createKhuyenMai = (khuyenMai) => {
  return axios.post(BASE_URL, khuyenMai)
}

export const updateKhuyenMai = (id, khuyenMai) => {
  return axios.put(`${BASE_URL}/${id}`, khuyenMai)
}

export const deleteKhuyenMai = (id) => {
  return axios.delete(`${BASE_URL}/${id}`)
}
