import axios from 'axios';

// Get base URL from env or fallback to local backend port
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to add auth token to headers dynamically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('resumeai_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor to handle global errors (e.g. unauthorized logouts)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid, purge session
      localStorage.removeItem('resumeai_token');
      localStorage.removeItem('resumeai_user');
      // In a real environment, we would redirect here, or the AuthContext will notice the state change.
    }
    return Promise.reject(error);
  }
);

export default api;
