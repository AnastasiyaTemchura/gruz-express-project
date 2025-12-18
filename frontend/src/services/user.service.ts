import api from './api';

export const userService = {
  getAll: () => {
    return api.get('/users');
  },
  updateRole: (id: number, role: string) => {
    return api.put(`/users/${id}/role`, { role });
  },
};