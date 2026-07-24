export const ROLES = { STUDENT: 'student', ORGANIZER: 'organizer', ADMIN: 'admin' }

export const EVENT_STATUSES = [
  { value: 'upcoming', label: 'Upcoming', color: '#2563EB' },
  { value: 'ongoing', label: 'Ongoing', color: '#22C55E' },
  { value: 'completed', label: 'Completed', color: '#6B7280' },
  { value: 'cancelled', label: 'Cancelled', color: '#EF4444' },
]

export const BOOKING_STATUSES = [
  { value: 'confirmed', label: 'Confirmed', color: '#22C55E' },
  { value: 'cancelled', label: 'Cancelled', color: '#EF4444' },
  { value: 'attended', label: 'Attended', color: '#2563EB' },
]

export const PAYMENT_STATUSES = [
  { value: 'paid', label: 'Paid', color: '#22C55E' },
  { value: 'pending', label: 'Pending', color: '#F59E0B' },
  { value: 'failed', label: 'Failed', color: '#EF4444' },
  { value: 'refunded', label: 'Refunded', color: '#6B7280' },
]

export const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

export const CATEGORIES_ICONS = {
  'Technical': '💻', 'Cultural': '🎭', 'Sports': '⚽', 'Workshop': '🔧',
  'Seminar': '🎤', 'Music': '🎵', 'Arts': '🎨', 'Science': '🔬',
  'Business': '💼', 'Health': '🏥', 'Gaming': '🎮', 'Other': '🎯',
}