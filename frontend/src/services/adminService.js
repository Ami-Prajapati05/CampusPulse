import api from './api'

export const adminService = {
  getDashboard: () => api.get('/admin/dashboard').then(r => r.data.data),
  getRevenue: () => api.get('/admin/revenue').then(r => r.data.data),
  sendNotification: (data) => api.post('/admin/notify', data).then(r => r.data),
  getAllUsers: (params) => api.get('/users', { params }).then(r => r.data.data),
  updateUserStatus: (id, isActive) => api.put(`/users/${id}/status`, { isActive }).then(r => r.data),
  deleteUser: (id) => api.delete(`/users/${id}`).then(r => r.data),
  getAllEvents: (params) => api.get('/events', { params }).then(r => r.data.data),
  deleteEvent: (id) => api.delete(`/events/${id}`).then(r => r.data),
  getAllPayments: () => api.get('/payments/my').then(r => r.data.data),
}