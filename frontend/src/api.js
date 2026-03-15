import axios from 'axios';

const api = axios.create({
  baseURL: '/',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const scanContent = async (content, type) => {
  const response = await api.post('/api/scan', { content, type });
  return response.data;
};

export const reportScam = async (data) => {
  const response = await api.post('/api/report', data);
  return response.data;
};

export const getStats = async () => {
  const response = await api.get('/api/stats');
  return response.data;
};

export const checkPhoneNumber = async (phoneNumber) => {
  const response = await api.post('/api/phone/check', { phone_number: phoneNumber });
  return response.data;
};

export const reportPhoneNumber = async (data) => {
  const response = await api.post('/api/phone/report', data);
  return response.data;
};

export default api;
