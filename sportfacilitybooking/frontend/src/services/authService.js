import apiClient from './api';

const authService = {
  // Đăng ký tài khoản
  register: (data) => {
    return apiClient.post('/api/auth/register', data);
  },

  // Đăng nhập
  login: (email, password) => {
    return apiClient.post('/api/auth/login', { email, password });
  },

  // Lấy token từ localStorage
  getToken: () => {
    return localStorage.getItem('token');
  },

  // Lấy thông tin user từ localStorage
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Đăng xuất
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Kiểm tra đã đăng nhập hay chưa
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

export default authService;
