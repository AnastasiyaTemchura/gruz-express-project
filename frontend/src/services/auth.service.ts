import api from './api';

export const authService = {
  login: (email: string, password: string) => {
    return api.post('/auth/login', { email, password });
  },
  register: (email: string, password: string, name: string, phone?: string) => {
    return api.post('/auth/register', { email, password, name, phone });
  },
  getMe: () => {
    return api.get('/auth/me');
  },
};