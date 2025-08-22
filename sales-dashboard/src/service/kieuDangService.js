import axios from 'axios';

const API_URL = 'http://localhost:8080/api/kieudang';

export const getAllKieuDang = () => axios.get(API_URL);
export const getKieuDangById = (id) => axios.get(`${API_URL}/${id}`);
export const createKieuDang = (data) => axios.post(`${API_URL}/create`, data);
export const updateKieuDang = (id, data) => axios.put(`${API_URL}/update/${id}`, data);
export const deleteKieuDang = (id) => axios.delete(`${API_URL}/delete/${id}`);
