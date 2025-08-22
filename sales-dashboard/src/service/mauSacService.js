import axios from 'axios';

const API_URL = 'http://localhost:8080/api/mausac';

export const getAllMauSac = () => axios.get(API_URL);
export const getMauSacById = (id) => axios.get(`${API_URL}/${id}`);
export const createMauSac = (data) => axios.post(`${API_URL}/create`, data);
export const updateMauSac = (id, data) => axios.put(`${API_URL}/update/${id}`, data);
export const deleteMauSac = (id) => axios.delete(`${API_URL}/${id}`);
