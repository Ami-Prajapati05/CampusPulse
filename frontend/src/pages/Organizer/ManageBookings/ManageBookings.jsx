import React, { useState, useEffect } from 'react'
import { eventService } from '../../../services/eventService'
import { bookingService } from '../../../services/bookingService'
import { formatDate, formatDateTime } from '../../../utils/dateUtils'
import { formatCurrency, getStatusColor } from '../../../utils/helpers'
import Badge from '../../../components/common/Badge/Badge'
import SearchBar from '../../../components/common/SearchBar/SearchBar'
import { toast } from 'react-toastify'
import './ManageBookings.css'

export default function ManageBookings() {
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState('')
  const [bookings, setBookings] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    eventService.getOrganizerEvents()
      .then(r => setEvents(r.events || []))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!selectedEvent) return
    setLoading(true)
    bookingService.getEventBookings(selectedEvent)
      .then(r => { setBookings(r.bookings || []); setFiltered(r.bookings || []) })
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false))
  }, [selectedEvent])

  useEffect(() => {
    if (!search) { setFiltered(bookings); return }
    const q = search.toLowerCase()
    setFiltered(bookings.filter(b => b.user?.name?.toLowerCase().includes(q) || b.user?.email?.toLowerCase().includes(q) || b.bookingId?.toLowerCase().includes(q)))
  }, [search, bookings])

  const totalRevenue = bookings.filter(b => b.paymentStatus === 'paid').reduce((s, b) => s + b.totalAmount, 0)

  return (
    <div className="manage-bookings">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manage Bookings</h1>
          <p className="page-subtitle">View and manage ticket bookings for your events</p>
        </div>
      </div>

      <div className="bookings-controls card">
        <div className="form-group" style={{flex:1}}>
          <label className="form-label">Select Event</label>
          <select className="form-input" value={selectedEvent} onChange={e => setSelectedEvent(e.target.value)}>
            <option value="">-- Choose an event --</option>
            {events.map(ev => <option key={ev._id} value={ev._id}>{ev.title}</option>)}
          </select>
        </div>
        <SearchBar value={search} onChange={setSearch} onClear={() => setSearch('')} placeholder="Search by name or booking ID..." />
      </div>

      {selectedEvent && (
        <div className="bookings-stats">
          <div className="b-stat">
            <span className="b-stat-num">{bookings.length}</span>
            <span className="b-stat-label">Total Bookings</span>
          </div>
          <div className="b-stat">
            <span className="b-stat-num">{bookings.filter(b=>b.status==='attended').length}</span>
            <span className="b-stat-label">Attended</span>
          </div>
          <div className="b-stat">
            <span className="b-stat-num">{bookings.filter(b=>b.status==='confirmed').length}</span>
            <span className="b-stat-label">Confirmed</span>
          </div>
          <div className="b-stat">
            <span className="b-stat-num">{formatCurrency(totalRevenue)}</span>
            <span className="b-stat-label">Revenue</span>
          </div>
        </div>
      )}

      {selectedEvent && (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Attendee</th><th>Booking ID</th><th>Ticket</th><th>Amount</th><th>Payment</th><th>Status</th><th>Check-in</th></tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{textAlign:'center',padding:40}}>Loading...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} style={{textAlign:'center',padding:40,color:'var(--text-secondary)'}}>No bookings found</td></tr>
              ) : filtered.map(b => (
                <tr key={b._id}>
                  <td>
                    <div className="attendee-cell">
                      <div className="attendee-name">{b.user?.name || '—'}</div>
                      <div className="attendee-email">{b.user?.email}</div>
                    </div>
                  </td>
                  <td><code className="booking-id-code">{b.bookingId}</code></td>
                  <td>{b.ticketTier}</td>
                  <td>{formatCurrency(b.totalAmount)}</td>
                  <td><Badge variant={getStatusColor(b.paymentStatus)}>{b.paymentStatus}</Badge></td>
                  <td><Badge variant={getStatusColor(b.status)}>{b.status}</Badge></td>
                  <td>
                    {b.checkedIn ? (
                      <span className="checkin-done">✅ {b.checkedInAt ? formatDateTime(b.checkedInAt).split('•')[1]?.trim() : 'Done'}</span>
                    ) : (
                      <span className="checkin-pending">⏳ Pending</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!selectedEvent && (
        <div className="empty-state" style={{minHeight:300}}>
          <div className="empty-state-icon">🎯</div>
          <h3 className="empty-state-title">Select an Event</h3>
          <p className="empty-state-text">Choose one of your events from the dropdown above to view its bookings</p>
        </div>
      )}
    </div>
  )
}