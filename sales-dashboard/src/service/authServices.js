// authServices.js (FE)
import api from '../plugins/axios';

export const login = async (username, password) => {
    try {
        const response = await api.post('/login', { username, password });
        return response.data;
    } catch (error) {
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    throw new Error('Tài khoản hoặc mật khẩu không chính xác');
                case 403:
                    throw new Error('Tài khoản đã bị khóa');
                case 404:
                    throw new Error('Tài khoản không tồn tại');
                default:
                    throw new Error('Đã có lỗi xảy ra, vui lòng thử lại sau');
            }
        }
        throw error;
    }
};

export const register = async (data) => {
    try {
        const response = await api.post('/auth/register', data);
        return response.data;
    } catch (error) {
        if (error.response) {
            switch (error.response.status) {
                case 400:
                    throw new Error('Dữ liệu không hợp lệ');
                case 409:
                    throw new Error('Tài khoản đã tồn tại');
                default:
                    throw new Error('Đã có lỗi xảy ra, vui lòng thử lại sau');
            }
        }
        throw error;
    }
};

export const forgotPassword = async (email) => {
    try {
        const response = await api.post('/auth/forgot-password', { email });
        return response.data;
    } catch (error) {
        if (error.response) {
            switch (error.response.status) {
                case 404:
                    throw new Error('Email không tồn tại trong hệ thống');
                case 400:
                    throw new Error('Email không hợp lệ');
                default:
                    throw new Error('Đã có lỗi xảy ra, vui lòng thử lại sau');
            }
        }
        throw error;
    }
};

export const resetPassword = async (token, newPassword) => {
    try {
        const response = await api.post('/auth/reset-password', { token, newPassword });
        return response.data;
    } catch (error) {
        if (error.response) {
            switch (error.response.status) {
                case 400:
                    throw new Error('Mật khẩu mới không hợp lệ');
                case 401:
                    throw new Error('Token đã hết hạn hoặc không hợp lệ');
                default:
                    throw new Error('Đã có lỗi xảy ra, vui lòng thử lại sau');
            }
        }
        throw error;
    }
};

export const refreshToken = async () => {
    try {
        const response = await api.post('/auth/refresh-token');
        return response.data;
    } catch (error) {
        if (error.response?.status === 401) {
            throw new Error('Phiên đăng nhập đã hết hạn');
        }
        throw error;
    }
};

export const validateToken = async (token) => {
    try {
        const response = await api.post('/auth/validate-token', { token });
        return response.data;
    } catch (error) {
        if (error.response?.status === 401) {
            throw new Error('Token không hợp lệ hoặc đã hết hạn');
        }
        throw error;
    }
};

export const changePassword = async (oldPassword, newPassword) => {
    try {
        const response = await api.post('/auth/change-password', { oldPassword, newPassword });
        return response.data;
    } catch (error) {
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    throw new Error('Mật khẩu cũ không chính xác');
                case 400:
                    throw new Error('Mật khẩu mới không hợp lệ');
                default:
                    throw new Error('Đã có lỗi xảy ra, vui lòng thử lại sau');
            }
        }
        throw error;
    }
};

export const logout = async () => {
    try {
        const response = await api.post('/auth/logout');
        return response.data;
    } catch (error) {
        // Even if there's an error, we consider the logout successful client-side
        console.error('Logout error:', error);
        return { success: true };
    }
};


