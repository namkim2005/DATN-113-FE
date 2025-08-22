import api from '../plugins/axios'

const API_URL = '/nhanvien';

export const getAllNhanVien = async () => {
  try {
    const response = await api.get(API_URL)
    return response.data
  } catch (error) {
    console.error('Error fetching all nhan vien:', error)
    throw error
  }
}

export const getNhanVienById = async (id) => {
  try {
    const response = await api.get(`${API_URL}/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching nhan vien ${id}:`, error)
    throw error
  }
}

export const createNhanVien = async (data) => {
  try {
    const response = await api.post(API_URL, data)
    return response.data
  } catch (error) {
    console.error('Error creating nhan vien:', error)
    throw error
  }
}

export const updateNhanVien = async (id, data) => {
  try {
    const response = await api.put(`${API_URL}/${id}`, data)
    return response.data
  } catch (error) {
    console.error('Error updating nhan vien:', error)
    throw error
  }
}

export const deleteNhanVien = async (id) => {
  try {
    const response = await api.delete(`${API_URL}/${id}`)
    return response.data
  } catch (error) {
    console.error('Error deleting nhan vien:', error)
    throw error
  }
}

export const getNhanVienPagination = async (page = 0, size = 5) => {
  try {
    const response = await api.get(`${API_URL}/page`, {
      params: { page, size }
    })
    return response.data
  } catch (error) {
    console.error('Error fetching nhan vien pagination:', error)
    throw error
  }
}
export const changeStatusNhanVien = async (keyword) => {
  try {
    const response = await api.post(`${API_URL}/changestatus`, {
      params: { keyword }
    })
    return response.data
  } catch (error) {
    console.error('Error changestatus nhan vien:', error)
    throw error
  }
}
