import api from './api'

export const paymentService = {
  initiatePayment: (data) => api.post('/payments/initiate', data).then(r => r.data.data),
  verifyPayment: (data) => api.post('/payments/verify', data).then(r => r.data.data),
  getMyPayments: () => api.get('/payments/my').then(r => r.data.data),
}