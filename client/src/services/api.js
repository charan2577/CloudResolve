import axios from 'axios';

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    'http://localhost:3001/api',

  timeout: 15000,

  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to outgoing requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cloudresolve_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle expired or invalid authentication
api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (
      error.response?.status === 401 &&
      !error.config?.url?.startsWith('/auth/')
    ) {
      localStorage.removeItem('cloudresolve_token');
      localStorage.removeItem('cloudresolve_user');

      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

// Authentication services
export const authService = {
  register: (data) => api.post('/auth/register', data),

  login: (data) => api.post('/auth/login', data),
};

// Incident management services
export const incidentService = {
  getAll: (params = {}) =>
    api.get('/incidents', { params }),

  getById: (id) =>
    api.get(`/incidents/${id}`),

  create: (data) =>
    api.post('/incidents', data),

  update: (id, data) =>
    api.put(`/incidents/${id}`, data),

  delete: (id) =>
    api.delete(`/incidents/${id}`),

  getStats: () =>
    api.get('/incidents/stats'),
};

// Health check service
export const healthService = {
  check: () => api.get('/health'),
};

// Extract readable API error messages
export const getErrorMessage = (error) => {
  return (
    error.response?.data?.error ||
    error.response?.data?.message ||
    error.message ||
    'Something went wrong. Please try again.'
  );
};

export default api;