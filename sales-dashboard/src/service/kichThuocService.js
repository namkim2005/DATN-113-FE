import axios from 'axios';

const API_URL = 'http://localhost:8080/api/kichthuoc';

export const getAllKichThuoc = () => axios.get(API_URL);
export const getKichThuocById = (id) => axios.get(`${API_URL}/${id}`);
export const createKichThuoc = (data) => axios.post(`${API_URL}/create`, data);
export const updateKichThuoc = (id, data) => axios.put(`${API_URL}/update/${id}`, data);
export const deleteKichThuoc = (id) => axios.delete(`${API_URL}/delete/${id}`);
