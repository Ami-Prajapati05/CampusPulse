import api from './api'

export const eventService = {
  getEvents: (params) => api.get('/events', { params }).then(r => r.data.data),
  getEventById: (id) => api.get(`/events/${id}`).then(r => r.data.data),
  getFeaturedEvents: () => api.get('/events/featured').then(r => r.data.data),
  getOrganizerEvents: () => api.get('/events/my-events').then(r => r.data.data),
  createEvent: (data) => api.post('/events', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data.data),
  updateEvent: (id, data) => api.put(`/events/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data.data),
  deleteEvent: (id) => api.delete(`/events/${id}`).then(r => r.data),
}