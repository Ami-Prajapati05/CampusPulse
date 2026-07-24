import api from './api'

export const attendanceService = {
  getMyAttendance: () => api.get('/attendance/my').then(r => r.data.data),
  getEventAttendance: (eventId) => api.get(`/attendance/event/${eventId}`).then(r => r.data.data),
  checkIn: (bookingId) => api.post('/attendance/checkin', { bookingId }).then(r => r.data.data),
}