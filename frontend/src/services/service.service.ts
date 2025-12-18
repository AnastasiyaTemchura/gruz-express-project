import api from './api';

export const serviceService = {
  getAll: () => {
    return api.get('/services');
  },
  create: (data: any) => {
    return api.post('/services', data);
  },
  update: (id: number, data: any) => {
    return api.put(`/services/${id}`, data);
  },
  delete: (id: number) => {
    return api.delete(`/services/${id}`);
  },
};