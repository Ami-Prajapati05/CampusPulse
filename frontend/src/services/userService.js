import api from './api'

export const userService = {
  getAllUsers: (params) => api.get('/users', { params }).then(r => r.data.data),
  getUserById: (id) => api.get(`/users/${id}`).then(r => r.data.data),
  updateUserStatus: (id, isActive) => api.put(`/users/${id}/status`, { isActive }).then(r => r.data),
  deleteUser: (id) => api.delete(`/users/${id}`).then(r => r.data),
}