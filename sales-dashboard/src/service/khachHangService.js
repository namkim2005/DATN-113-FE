import axios from 'axios';

const API_URL = 'http://localhost:8080/api/khach-hang';

export const getAllKhachHang = () => axios.get(API_URL);
export const getKhachHangById = (id) => axios.get(`${API_URL}/${id}`);
export const createKhachHang = (data) => axios.post(`${API_URL}`, data);
export const updateKhachHang = (id, data) => axios.put(`${API_URL}/update/${id}`, data);
export const deleteKhachHang = (id) => axios.delete(`${API_URL}/delete/${id}`);
export const getKhachHangPagination = (page, size) => axios.get(`${API_URL}/page?page=${page}&size=${size}`);
export const searchKhachHangByPhone = (soDienThoai) => axios.get(`${API_URL}/tim-kiem?soDienThoai=${soDienThoai}`);
