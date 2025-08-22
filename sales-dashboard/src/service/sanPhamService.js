import axios from 'axios';

const API_URL = 'http://localhost:8080/api/san-pham';

export const getAllSanPham = () => axios.get(API_URL);
export const getSanPhamById = (id) => axios.get(`${API_URL}/detail/${id}`);
export const createSanPham = (data) => axios.post(`${API_URL}/create`, data);
export const updateSanPham = (id, data) => axios.put(`${API_URL}/update/${id}`, data);
export const deleteSanPham = (id) => axios.delete(`${API_URL}/delete/${id}`);
export const filterSanPham = (params) => axios.get(`${API_URL}/filter`, { params });
export const searchSanPham = (keyword) => axios.get(`${API_URL}/search`, { params: { keyword } });
export const getSanPhamPage = (page = 0) => axios.get(`${API_URL}/page`, { params: { page } });
