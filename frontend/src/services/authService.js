import api from './api'

export const authService = {
  login: (data) => api.post('/auth/login', data).then(r => r.data.data),
  register: (data) => api.post('/auth/register', data).then(r => r.data.data),
  getMe: () => api.get('/auth/me').then(r => r.data.data),
  updateProfile: (data) => api.put('/auth/profile', data).then(r => r.data.data),
  changePassword: (data) => api.put('/auth/change-password', data).then(r => r.data),
}