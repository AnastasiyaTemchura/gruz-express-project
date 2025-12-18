import api from './api';

export const portfolioService = {
  getAll: () => {
    return api.get('/portfolio');
  },
  create: (data: any) => {
    return api.post('/portfolio', data);
  },
  update: (id: number, data: any) => {
    return api.put(`/portfolio/${id}`, data);
  },
  delete: (id: number) => {
    return api.delete(`/portfolio/${id}`);
  },
};