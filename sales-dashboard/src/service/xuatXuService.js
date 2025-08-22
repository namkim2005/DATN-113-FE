import axios from 'axios';

const API_URL = 'http://localhost:8080/api/xuatxu';

export const getAllXuatXu = () => axios.get(API_URL);
export const getXuatXuById = (id) => axios.get(`${API_URL}/${id}`);
export const createXuatXu = (data) => axios.post(`${API_URL}/create`, data);
export const updateXuatXu = (id, data) => axios.put(`${API_URL}/update/${id}`, data);
export const deleteXuatXu = (id) => axios.delete(`${API_URL}/delete/${id}`);
