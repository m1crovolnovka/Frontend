import apiClient from './apiClient';

export const userService = {
  getProfile: (id: string) => apiClient.get(`/users/${id}`).then(res => res.data),
  updateProfile: (id: string, data: any) => apiClient.put(`/users/${id}`, data).then(res => res.data),
  
  getUserCards: (userId: string) => apiClient.get(`/cards/user-cards/${userId}`).then(res => res.data),
  createCard: (data: any) => apiClient.post('/cards', data).then(res => res.data),
  updateCard: (id: string, data: any) => apiClient.put(`/cards/${id}`, data).then(res => res.data),
  deleteCard: (id: string) => apiClient.delete(`/cards/${id}`)
  
};
export const adminUserService = {
  getAll: (page: number, size: number) => 
    apiClient.get(`/users?page=${page}&size=${size}`),
  activate: (id: string) => apiClient.patch(`/users/${id}/activate`),
  deactivate: (id: string) => apiClient.patch(`/users/${id}/deactivate`),
  delete: (id: string) => apiClient.delete(`/users/${id}`)
};

export const adminCardService = {
  getUserCards: (userId: string) => apiClient.get(`/cards/user-cards/${userId}`),
  activate: (id: string) => apiClient.patch(`/cards/${id}/activate`),
  deactivate: (id: string) => apiClient.patch(`/cards/${id}/deactivate`),
  delete: (id: string) => apiClient.delete(`/cards/${id}`),
  update: (id: string, data: any) => apiClient.put(`/cards/${id}`, data)
};