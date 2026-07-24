import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import duration from 'dayjs/plugin/duration'
dayjs.extend(relativeTime)
dayjs.extend(duration)

export const formatDate = (date) => dayjs(date).format('MMM D, YYYY')
export const formatDateTime = (date) => dayjs(date).format('MMM D, YYYY • h:mm A')
export const formatTime = (time) => {
  if (!time) return ''
  const [h, m] = time.split(':')
  const hour = parseInt(h)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  return `${hour % 12 || 12}:${m} ${ampm}`
}
export const fromNow = (date) => dayjs(date).fromNow()
export const isUpcoming = (date) => dayjs(date).isAfter(dayjs())
export const isPast = (date) => dayjs(date).isBefore(dayjs())
export const daysUntil = (date) => dayjs(date).diff(dayjs(), 'day')