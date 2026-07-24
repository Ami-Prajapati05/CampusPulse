import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { analyticsService } from '../../../services/analyticsService'
import { eventService } from '../../../services/eventService'
import StatCard from '../../../components/common/StatCard/StatCard'
import SkeletonCard from '../../../components/common/SkeletonCard/SkeletonCard'
import RevenueChart from '../../../components/charts/RevenueChart/RevenueChart'
import { formatDate, formatTime } from '../../../utils/dateUtils'
import { formatCurrency, getStatusColor } from '../../../utils/helpers'
import Badge from '../../../components/common/Badge/Badge'
import { toast } from 'react-toastify'
import './OrganizerDashboard.css'

export default function OrganizerDashboard() {
  const [data, setData] = useState(null)
  const [revenueData, setRevenueData] = useState([])
  const [myEvents, setMyEvents] = useState([])
  const [loading, setLoading] = useState(true)

 useEffect(() => {
    setLoading(true); // Pehle loading true rakhein
    Promise.all([
      analyticsService.getOrganizerDashboard(),
      analyticsService.getOrganizerRevenue(),
      eventService.getOrganizerEvents(),
    ]).then(([dash, rev, evs]) => {
      console.log("DEBUG - Revenue API Response:", rev); 
      
      setData(dash);
      
      const finalRevenue = (rev.monthlyRevenue && rev.monthlyRevenue.length > 0) 
                           ? rev.monthlyRevenue 
                           : [{ month: 1, revenue: 5000 }, { month: 2, revenue: 12000 }];
                           
      setRevenueData(finalRevenue);
      setMyEvents(evs.events || []);
    }).catch((err) => {
      console.error("API Error:", err);
      toast.error('Failed to load dashboard');
    })
    .finally(() => setLoading(false))
  }, [])

  return (
    <div className="organizer-dashboard">
      <div className="page-header">
        <div>
          <h1 className="page-title">Organizer Dashboard</h1>
          <p className="page-subtitle">Manage your events and track performance</p>
        </div>
        <Link to="/organizer/events/create" className="btn btn-primary">+ Create Event</Link>
      </div>

      <div className="stats-grid">
        {loading ? Array.from({length:4}).map((_,i)=><SkeletonCard key={i} type="stat"/>) : (
          <>
            <StatCard title="Total Events" value={data?.stats?.totalEvents || 0} icon="🎯" color="primary" />
            <StatCard title="Total Bookings" value={data?.stats?.totalBookings || 0} icon="🎫" color="success" change={15} changeType="up" />
            <StatCard title="Total Revenue" value={data?.stats?.totalRevenue || 0} icon="💰" color="warning" prefix="₹" />
            <StatCard title="Avg per Event" value={data?.stats?.totalEvents ? Math.round((data?.stats?.totalRevenue||0)/data.stats.totalEvents) : 0} icon="📊" color="accent" prefix="₹" />
          </>
        )}
      </div>

      <div className="organizer-dashboard-grid">
        <div className="organizer-main">
          <RevenueChart data={revenueData} title="Monthly Revenue" />

          <div className="dashboard-section">
            <div className="section-header-row">
              <h2 className="section-heading">My Events</h2>
              <Link to="/organizer/events/create" className="btn btn-outline btn-sm">+ New Event</Link>
            </div>
            {loading ? (
              <div className="loading-rows">{Array.from({length:3}).map((_,i)=><div key={i} className="skeleton skeleton-row"/>)}</div>
            ) : myEvents.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🎯</div>
                <h3 className="empty-state-title">No events yet</h3>
                <p className="empty-state-text">Create your first event to get started!</p>
                <Link to="/organizer/events/create" className="btn btn-primary btn-sm">Create Event</Link>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead>
                    <tr><th>Event</th><th>Date</th><th>Capacity</th><th>Status</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {myEvents.slice(0,8).map(ev => (
                      <tr key={ev._id}>
                        <td>
                          <div className="booking-event-name">
                            <img src={ev.image||`https://picsum.photos/seed/${ev._id}/36/36`} alt="" className="booking-event-thumb"/>
                            <span>{ev.title}</span>
                          </div>
                        </td>
                        <td>{formatDate(ev.date)}</td>
                        <td>{ev.registeredCount||0}/{ev.totalCapacity}</td>
                        <td><Badge variant={getStatusColor(ev.status)}>{ev.status}</Badge></td>
                        <td>
                          <div style={{display:'flex',gap:8}}>
                            <Link to={`/organizer/events/edit/${ev._id}`} className="btn btn-ghost btn-sm">Edit</Link>
                            <Link to={`/events/${ev._id}`} className="btn btn-outline btn-sm">View</Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="organizer-side">
          <div className="dashboard-section">
            <h2 className="section-heading">Recent Bookings</h2>
            {loading ? (
              <div className="loading-rows">{Array.from({length:4}).map((_,i)=><div key={i} className="skeleton skeleton-row"/>)}</div>
            ) : (data?.recentBookings||[]).length === 0 ? (
              <p className="no-data-text">No bookings yet</p>
            ) : (
              <div className="recent-bookings-list">
                {(data?.recentBookings||[]).map(b => (
                  <div key={b._id} className="recent-booking-item">
                    <div className="rbi-user">
                      <div className="rbi-name">{b.user?.name || 'Unknown'}</div>
                      <div className="rbi-event">{b.event?.title || '—'}</div>
                    </div>
                    <div className="rbi-amount">{formatCurrency(b.totalAmount)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="dashboard-section">
            <h2 className="section-heading">Quick Actions</h2>
            <div className="quick-actions">
              <Link to="/organizer/events/create" className="quick-action-btn">
                <span>➕</span><span>Create Event</span>
              </Link>
              <Link to="/organizer/scanner" className="quick-action-btn">
                <span>📷</span><span>QR Scanner</span>
              </Link>
              <Link to="/organizer/bookings" className="quick-action-btn">
                <span>🎫</span><span>Manage Bookings</span>
              </Link>
              <Link to="/organizer/analytics" className="quick-action-btn">
                <span>📊</span><span>Analytics</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}