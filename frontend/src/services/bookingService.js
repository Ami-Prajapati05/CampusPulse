import api from './api'

export const bookingService = {
  createBooking: (data) => api.post('/bookings', data).then(r => r.data.data),
  getMyBookings: () => api.get('/bookings/my').then(r => r.data.data),
  getBookingById: (id) => api.get(`/bookings/${id}`).then(r => r.data.data),
  cancelBooking: (id) => api.put(`/bookings/${id}/cancel`).then(r => r.data),
  getEventBookings: (eventId) => api.get(`/bookings/event/${eventId}`).then(r => r.data.data),
}