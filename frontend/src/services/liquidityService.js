import api from './api';

export const getSummary = async () => {
  const response = await api.get('/summary');
  return response.data;
};

export const getBranches = async () => {
  const response = await api.get('/branches');
  return response.data;
};
