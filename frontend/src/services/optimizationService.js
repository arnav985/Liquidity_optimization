import api from './api';

export const runOptimization = async (scenario = {}) => {
  const response = await api.post('/optimize', { scenario });
  return response.data;
};
