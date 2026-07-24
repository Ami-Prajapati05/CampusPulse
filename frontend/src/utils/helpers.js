// 🟢 Added formatDate safely at the top for AdminDashboard
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-IN', options);
};

export const formatCurrency = (amount) => {
  if (amount === 0) return 'Free'
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(amount)
}

export const truncate = (str, n = 100) => str?.length > n ? str.substring(0, n) + '...' : str

export const getInitials = (name = '') => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

export const getStatusColor = (status) => {
  const map = { confirmed: 'success', cancelled: 'danger', attended: 'primary', paid: 'success', pending: 'warning', failed: 'danger', upcoming: 'primary', ongoing: 'success', completed: 'secondary', refunded: 'secondary' }
  return map[status] || 'secondary'
}

export const generateAvatarColor = (name = '') => {
  const colors = ['#2563EB','#4F46E5','#06B6D4','#22C55E','#F59E0B','#EF4444','#8B5CF6','#EC4899']
  const idx = name.charCodeAt(0) % colors.length
  return colors[idx]
}

export const pluralize = (count, word) => count === 1 ? `${count} ${word}` : `${count} ${word}s`