import api from './api'

export const notificationService = {
  getNotifications: () => api.get('/notifications').then(r => r.data.data),
  markAsRead: (id) => api.put(`/notifications/${id}/read`).then(r => r.data),
  markAllAsRead: () => api.put('/notifications/read-all').then(r => r.data),
  deleteNotification: (id) => api.delete(`/notifications/${id}`).then(r => r.data),
}