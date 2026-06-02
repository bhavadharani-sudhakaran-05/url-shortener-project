import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle responses
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    throw error;
  }
);

export const authAPI = {
  signup: (username, email, password) => api.post('/auth/signup', { username, email, password }),
  login: (email, password) => api.post('/auth/login', { email, password }),
  getCurrentUser: () => api.get('/auth/me')
};

export const urlAPI = {
  shortenURL: (originalUrl, customAlias, expiryDate) => 
    api.post('/urls/shorten', { originalUrl, customAlias, expiryDate }),
  getMyURLs: () => api.get('/urls/my-urls'),
  getURLDetails: (id) => api.get(`/urls/${id}`),
  deleteURL: (id) => api.delete(`/urls/${id}`),
  updateURL: (id, originalUrl) => api.patch(`/urls/${id}`, { originalUrl })
};

export const analyticsAPI = {
  getURLAnalytics: (urlId) => api.get(`/analytics/${urlId}`),
  getOverallAnalytics: () => api.get('/analytics')
};

export default api;
