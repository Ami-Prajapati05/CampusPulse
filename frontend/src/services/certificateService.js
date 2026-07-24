import api from './api'

export const certificateService = {
  getMyCertificates: () => api.get('/certificates/my').then(r => r.data.data),
  getCertificateById: (certId) => api.get(`/certificates/${certId}`).then(r => r.data.data),
}