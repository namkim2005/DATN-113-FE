import axios from 'axios';

const API_URL = 'http://localhost:8080/api/thuonghieu';

export const getAllThuongHieu = () => axios.get(API_URL);
export const getThuongHieuById = (id) => axios.get(`${API_URL}/${id}`);
export const createThuongHieu = (data) => axios.post(`${API_URL}/create`, data);
export const updateThuongHieu = (id, data) => axios.put(`${API_URL}/update/${id}`, data);
export const deleteThuongHieu = (id) => axios.delete(`${API_URL}/delete/${id}`);
