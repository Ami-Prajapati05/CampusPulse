import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { bookingService } from '../../../services/bookingService'
import { formatDate, formatTime } from '../../../utils/dateUtils'
import { formatCurrency, getStatusColor } from '../../../utils/helpers'
import { toast } from 'react-toastify'
import Badge from '../../../components/common/Badge/Badge'
import Modal from '../../../components/common/Modal/Modal'
import QRTicket from '../../../components/qr/QRTicket/QRTicket'
import { useAuth } from '../../../hooks/useAuth'
import './MyBookings.css'

export default function MyBookings() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [showTicket, setShowTicket] = useState(false)

  useEffect(() => {
    bookingService.getMyBookings()
      .then(r => setBookings(r.bookings || []))
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false))
  }, [])

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return
    try {
      await bookingService.cancelBooking(id)
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status: 'cancelled' } : b))
      toast.success('Booking cancelled')
    } catch (err) {
      toast.error(err.message || 'Failed to cancel')
    }
  }

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter)

  return (
    <div className="my-bookings">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Bookings</h1>
          <p className="page-subtitle">All your event ticket bookings in one place</p>
        </div>
      </div>

      <div className="bookings-filter-tabs">
        {['all','confirmed','attended','cancelled'].map(f => (
          <button key={f} className={`filter-tab-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
            <span className="filter-tab-count">
              {f === 'all' ? bookings.length : bookings.filter(b => b.status === f).length}
            </span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="bookings-loading">
          {Array.from({length:4}).map((_,i) => (
            <div key={i} className="skeleton" style={{height:80, borderRadius:12}}/>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎫</div>
          <h3 className="empty-state-title">No {filter !== 'all' ? filter : ''} bookings</h3>
          <p className="empty-state-text">
            {filter === 'all' ? "You haven't booked any events yet. Start exploring!" : `No ${filter} bookings found.`}
          </p>
          <Link to="/events" className="btn btn-primary">Browse Events</Link>
        </div>
      ) : (
        <div className="bookings-list">
          {filtered.map(booking => (
            <div key={booking._id} className="booking-card card">
              <div className="booking-card-img">
                <img src={booking.event?.image || `https://picsum.photos/seed/${booking.event?._id}/120/80`} alt={booking.event?.title} />
              </div>
              <div className="booking-card-info">
                <div className="booking-card-top">
                  <div>
                    <h3 className="booking-event-title">{booking.event?.title || 'Event'}</h3>
                    <div className="booking-event-meta">
                      {booking.event?.date && <span>📅 {formatDate(booking.event.date)}</span>}
                      {booking.event?.time && <span>🕐 {formatTime(booking.event.time)}</span>}
                      {booking.event?.venue && <span>📍 {booking.event.venue}</span>}
                    </div>
                  </div>
                  <Badge variant={getStatusColor(booking.status)}>{booking.status}</Badge>
                </div>
                <div className="booking-card-bottom">
                  <div className="booking-details">
                    <span className="booking-detail-item">
                      <span className="booking-detail-label">Booking ID</span>
                      <span className="booking-detail-val">{booking.bookingId}</span>
                    </span>
                    <span className="booking-detail-item">
                      <span className="booking-detail-label">Ticket</span>
                      <span className="booking-detail-val">{booking.ticketTier}</span>
                    </span>
                    <span className="booking-detail-item">
                      <span className="booking-detail-label">Amount</span>
                      <span className="booking-detail-val booking-amount">{formatCurrency(booking.totalAmount)}</span>
                    </span>
                    <span className="booking-detail-item">
                      <span className="booking-detail-label">Check-in</span>
                      <span className="booking-detail-val">{booking.checkedIn ? '✅ Done' : '⏳ Pending'}</span>
                    </span>
                  </div>
                  <div className="booking-actions">
                    {booking.status === 'confirmed' && (
                      <>
                        <button className="btn btn-outline btn-sm" onClick={() => { setSelectedBooking(booking); setShowTicket(true) }}>
                          🎫 View Ticket
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleCancel(booking._id)}>
                          Cancel
                        </button>
                      </>
                    )}
                    {booking.status === 'attended' && (
                      <button className="btn btn-outline btn-sm" onClick={() => { setSelectedBooking(booking); setShowTicket(true) }}>
                        🎫 View Ticket
                      </button>
                    )}
                    <Link to={`/events/${booking.event?._id}`} className="btn btn-ghost btn-sm">
                      View Event
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showTicket} onClose={() => setShowTicket(false)} title="Your E-Ticket" size="md">
        {selectedBooking && (
          <QRTicket booking={selectedBooking} event={selectedBooking.event} user={user} />
        )}
      </Modal>
    </div>
  )
}