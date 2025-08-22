import axios from 'axios';

const API_URL = 'http://localhost:8080/api/danh-muc';
export const getAllDanhMuc = () => axios.get(API_URL);
export const getDanhMucById = (id) => axios.get(`${API_URL}/${id}`);
export const createDanhMuc = (data) => axios.post(`${API_URL}/create`, data);
export const updateDanhMuc = (id, data) => axios.put(`${API_URL}/update/${id}`, data);
export const deleteDanhMuc = (id) => axios.delete(`${API_URL}/delete/${id}`);