import api from './api'

export const analyticsService = {
  getPlatformAnalytics: () => api.get('/analytics/platform').then(r => r.data.data),
  getAdminDashboard: () => api.get('/admin/dashboard').then(r => r.data.data),
  getAdminRevenue: () => api.get('/admin/revenue').then(r => r.data.data),
  getOrganizerDashboard: () => api.get('/organizer/dashboard').then(r => r.data.data),
  getOrganizerRevenue: () => api.get('/organizer/revenue').then(r => r.data.data),
}