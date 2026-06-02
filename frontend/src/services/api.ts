import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productApi = {
  getAll: () => api.get('/products/'),
  getById: (id: string) => api.get(`/products/${id}`),
  create: (data: any) => api.post('/products/', data),
  update: (id: string, data: any) => api.put(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
};

export const customerApi = {
  getAll: () => api.get('/customers/'),
  getById: (id: string) => api.get(`/customers/${id}`),
  create: (data: any) => api.post('/customers/', data),
  update: (id: string, data: any) => api.put(`/customers/${id}`, data),
  delete: (id: string) => api.delete(`/customers/${id}`),
};

export const orderApi = {
  getAll: () => api.get('/orders/'),
  getById: (id: string) => api.get(`/orders/${id}`),
  create: (data: any) => api.post('/orders/', data),
};

export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
  getLowStock: () => api.get('/dashboard/products/low-stock'),
};

export default api;
