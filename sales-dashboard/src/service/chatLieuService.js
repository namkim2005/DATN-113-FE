import axios from 'axios';

const API_URL = 'http://localhost:8080/api/chat-lieu';

export const getAllChatLieu = () => axios.get(API_URL);
export const getChatLieuById = (id) => axios.get(`${API_URL}/${id}`);
export const createChatLieu = (data) => axios.post(`${API_URL}/create`, data);
export const updateChatLieu = (id, data) => axios.put(`${API_URL}/update/${id}`, data);
export const deleteChatLieu = (id) => axios.delete(`${API_URL}/delete/${id}`);
