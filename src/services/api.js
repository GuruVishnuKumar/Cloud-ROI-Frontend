import axios from 'axios';

const API_URL = 'https://cloud-return-on-investment.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getPlans = () => api.get('/plans');
export const calculateROI = (data) => api.post('/roi/calculate', data);
export const getDashboardData = () => api.get('/dashboard');
export const createCustomer = (data) => api.post('/customers', data);

export default api;
