import axios from '../plugins/axios'

const BASE_URL = '/ma-giam-gia'

export const getAllMaGiamGia = () => {
  return axios.get(BASE_URL)
}

export const getMaGiamGiaById = (id) => {
  return axios.get(`${BASE_URL}/detail/${id}`)
}

export const createMaGiamGia = (maGiamGia) => {
  return axios.post(`${BASE_URL}/create`, maGiamGia)
}

export const updateMaGiamGia = (id, maGiamGia) => {
  return axios.post(`${BASE_URL}/update/${id}`, maGiamGia)
}

export const deleteMaGiamGia = (id) => {
  return axios.post(`${BASE_URL}/delete/${id}`)
}

export const kiemTraMaGiamGia = (request) => {
  return axios.post(`${BASE_URL}/kiem-tra`, request)
}

export const searchMaGiamGia = (params) => {
  return axios.get(`${BASE_URL}/search`, { params })
}
