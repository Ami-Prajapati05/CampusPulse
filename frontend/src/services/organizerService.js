import api from './api'

export const organizerService = {
  getDashboard: () => api.get('/organizer/dashboard').then(r => r.data.data),
  getRevenue: () => api.get('/organizer/revenue').then(r => r.data.data),
  getEventBookings: (eventId) => api.get(`/bookings/event/${eventId}`).then(r => r.data.data),
  getEventAttendance: (eventId) => api.get(`/attendance/event/${eventId}`).then(r => r.data.data),
  checkIn: (bookingId) => api.post('/attendance/checkin', { bookingId }).then(r => r.data.data),
}