import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (email, password) => api.post('/login', { email, password }),
  register: (userData) => api.post('/register', userData),
};

export const contentAPI = {
  getContents: (params = {}) => api.get('/contents', { params }),
  getContent: (id) => api.get(`/contents/${id}`),
  createContent: (data) => api.post('/publisher/contents', data),
  getPublisherContents: () => api.get('/publisher/contents'),
  updateContent: (id, data) => api.put(`/publisher/contents/${id}`, data),
  publishContent: (id) => api.put(`/publisher/contents/${id}/publish`),
};

export const userAPI = {
  getProfile: () => api.get('/profile'),
};

export default api;