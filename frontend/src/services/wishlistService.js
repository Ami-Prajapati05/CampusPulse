import api from './api'

export const wishlistService = {
  getWishlist: () => api.get('/wishlist').then(r => r.data.data),
  toggleWishlist: (eventId) => api.post('/wishlist/toggle', { eventId }).then(r => r.data),
}