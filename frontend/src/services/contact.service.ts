import api from './api';

export const contactService = {
  get: () => {
    return api.get('/contacts');
  },
  update: (data: any) => {
    return api.put('/contacts', data);
  },
};