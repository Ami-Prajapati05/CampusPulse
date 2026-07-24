import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import { bookingService } from '../../../services/bookingService'
import { attendanceService } from '../../../services/attendanceService'
import { certificateService } from '../../../services/certificateService'
import { eventService } from '../../../services/eventService'
import StatCard from '../../../components/common/StatCard/StatCard'
import SkeletonCard from '../../../components/common/SkeletonCard/SkeletonCard'
import EventCard from '../../../components/events/EventCard/EventCard'
import { formatDate, formatTime } from '../../../utils/dateUtils'
import { formatCurrency, getStatusColor } from '../../../utils/helpers'
import Badge from '../../../components/common/Badge/Badge'
import './StudentDashboard.css'

export default function StudentDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ bookings: 0, attended: 0, certificates: 0, wishlist: 0 })
  const [recentBookings, setRecentBookings] = useState([])
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [bookingsRes, attendanceRes, certsRes, eventsRes] = await Promise.all([
          bookingService.getMyBookings(),
          attendanceService.getMyAttendance(),
          certificateService.getMyCertificates(),
          eventService.getEvents({ status: 'upcoming', limit: 3 }),
         
        ])
        const bookings = bookingsRes.bookings || []
        
        setStats({
          bookings: bookings.length,
          attended: attendanceRes.attendance?.length || 0,
          certificates: certsRes.certificates?.length || 0,
          
        })
        setRecentBookings(bookings.slice(0, 5))
        setUpcomingEvents(eventsRes.events || [])
      } catch {}
      finally { setLoading(false) }
    }
    fetchAll()
  }, [])

  return (
    <div className="student-dashboard">
      <div className="page-header">
        <div className="dashboard-welcome">
          <h1 className="page-title">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="page-subtitle">Here's what's happening with your campus events</p>
        </div>
        <Link to="/events" className="btn btn-primary">
          🎯 Browse Events
        </Link>
      </div>

      <div className="stats-grid">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} type="stat" />)
        ) : (
          <>
            <StatCard title="My Bookings" value={stats.bookings} icon="🎫" color="primary" change={12} changeType="up" />
            <StatCard title="Events Attended" value={stats.attended} icon="✅" color="success" change={8} changeType="up" />
            <StatCard title="Certificates" value={stats.certificates} icon="🏆" color="warning" />
            <StatCard title="Wishlist" value={stats.wishlist} icon="❤️" color="danger" />
          </>
        )}
      </div>

      <div className="student-dashboard-grid">
        <div className="dashboard-section">
          <div className="section-header-row">
            <h2 className="section-heading">Recent Bookings</h2>
            <Link to="/student/bookings" className="view-all-link">View All →</Link>
          </div>
          {loading ? (
            <div className="table-wrapper"><div className="loading-rows">{Array.from({length:3}).map((_,i)=><div key={i} className="skeleton skeleton-row"/>)}</div></div>
          ) : recentBookings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🎫</div>
              <h3 className="empty-state-title">No bookings yet</h3>
              <p className="empty-state-text">Browse events and book your first ticket!</p>
              <Link to="/events" className="btn btn-primary btn-sm">Explore Events</Link>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Date</th>
                    <th>Ticket</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map(b => (
                    <tr key={b._id}>
                      <td>
                        <div className="booking-event-name">
                          <img src={b.event?.image || `https://picsum.photos/seed/${b.event?._id}/40/40`} alt="" className="booking-event-thumb" />
                          <span>{b.event?.title || 'Unknown Event'}</span>
                        </div>
                      </td>
                      <td>{b.event?.date ? formatDate(b.event.date) : '—'}</td>
                      <td><span className="ticket-tier-label">{b.ticketTier}</span></td>
                      <td>{formatCurrency(b.totalAmount)}</td>
                      <td><Badge variant={getStatusColor(b.status)}>{b.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="dashboard-side">
          <div className="dashboard-section">
            <div className="section-header-row">
              <h2 className="section-heading">Upcoming Events</h2>
              <Link to="/events" className="view-all-link">See All →</Link>
            </div>
            {loading ? (
              <div className="upcoming-list">{Array.from({length:3}).map((_,i)=><SkeletonCard key={i}/>)}</div>
            ) : upcomingEvents.length === 0 ? (
              <div className="empty-state"><p>No upcoming events</p></div>
            ) : (
              <div className="upcoming-list">
                {upcomingEvents.map(ev => (
                  <Link key={ev._id} to={`/events/${ev._id}`} className="upcoming-event-item">
                    <img src={ev.image || `https://picsum.photos/seed/${ev._id}/60/60`} alt={ev.title} className="upcoming-event-img" />
                    <div className="upcoming-event-info">
                      <span className="upcoming-event-cat">{ev.category?.icon} {ev.category?.name}</span>
                      <span className="upcoming-event-title">{ev.title}</span>
                      <span className="upcoming-event-date">📅 {formatDate(ev.date)} · {formatTime(ev.time)}</span>
                    </div>
                    <div className="upcoming-event-price">{formatCurrency(ev.ticketTiers?.[0]?.price || 0)}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="dashboard-section profile-card-section">
            <h2 className="section-heading">My Profile</h2>
            <div className="profile-card-mini">
              <div className="profile-mini-info">
                <div className="profile-mini-name">{user?.name}</div>
                <div className="profile-mini-email">{user?.email}</div>
                {user?.college && <div className="profile-mini-college">🏫 {user.college}</div>}
                {user?.department && <div className="profile-mini-dept">📚 {user.department}</div>}
              </div>
              <Link to="/student/profile" className="btn btn-outline btn-sm">Edit Profile</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}