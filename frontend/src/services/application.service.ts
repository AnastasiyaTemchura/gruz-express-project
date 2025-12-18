import api from './api';

export const applicationService = {
  create: (data: any) => {
    return api.post('/applications', data);
  },
  getAll: () => {
    return api.get('/applications');
  },
  getMy: () => {
    return api.get('/applications/my');
  },
  getById: (id: number) => {
    return api.get(`/applications/${id}`);
  },
  updateStatus: (id: number, status: string) => {
    return api.put(`/applications/${id}/status`, { status });
  },
};