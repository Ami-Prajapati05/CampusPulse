import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { adminService } from '../../../services/adminService'
import StatCard from '../../../components/common/StatCard/StatCard'
import RevenueChart from '../../../components/charts/RevenueChart/RevenueChart'
import BookingChart from '../../../components/charts/BookingChart/BookingChart'
import SkeletonCard from '../../../components/common/SkeletonCard/SkeletonCard'
import { formatDate, formatCurrency, getStatusColor } from '../../../utils/helpers'
import Badge from '../../../components/common/Badge/Badge'
import { toast } from 'react-toastify'
import './AdminDashboard.css'

export default function AdminDashboard() {
  const [data, setData] = useState(null)
  const [revenueData, setRevenueData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([adminService.getDashboard(), adminService.getRevenue()])
      .then(([dash, rev]) => { setData(dash); setRevenueData(rev.monthlyRevenue || []) })
      .catch(() => toast.error('Failed to load dashboard'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="admin-dashboard">
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">Platform overview and management</p>
        </div>
        <div className="admin-header-actions">
          <Link to="/admin/events" className="btn btn-outline btn-sm">Manage Events</Link>
          <Link to="/admin/notifications" className="btn btn-primary btn-sm">Send Notification</Link>
        </div>
      </div>

      <div className="stats-grid">
        {loading ? Array.from({length:4}).map((_,i)=><SkeletonCard key={i} type="stat"/>) : (
          <>
            <StatCard title="Total Students" value={data?.stats?.totalUsers||0} icon="👥" color="primary" change={18} changeType="up" />
            <StatCard title="Total Events" value={data?.stats?.totalEvents||0} icon="🎯" color="success" change={12} changeType="up" />
            <StatCard title="Total Bookings" value={data?.stats?.totalBookings||0} icon="🎫" color="warning" change={24} changeType="up" />
            <StatCard title="Total Revenue" value={data?.stats?.totalRevenue||0} icon="💰" color="danger" prefix="₹" change={31} changeType="up" />
          </>
        )}
      </div>

      <div className="admin-charts">
        <RevenueChart data={revenueData} title="Platform Revenue" />
        <BookingChart data={revenueData.map(r=>({...r}))} title="Booking Trends" />
      </div>

      <div className="admin-tables-grid">
        <div className="dashboard-section card">
          <div className="section-header-row">
            <h3 className="section-heading">Recent Bookings</h3>
            <Link to="/admin/users" className="view-all-link">View All →</Link>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr><th>User</th><th>Event</th><th>Amount</th><th>Status</th></tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={4} style={{textAlign:'center',padding:32}}>Loading...</td></tr>
                ) : (data?.recentBookings||[]).map(b => (
                  <tr key={b._id}>
                    <td>
                      <div className="attendee-cell">
                        <div className="attendee-name">{b.user?.name||'—'}</div>
                        <div className="attendee-email">{b.user?.email}</div>
                      </div>
                    </td>
                    <td style={{fontWeight:500}}>{b.event?.title||'—'}</td>
                    <td>{formatCurrency(b.totalAmount)}</td>
                    <td><Badge variant={getStatusColor(b.status)}>{b.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-section card">
          <div className="section-header-row">
            <h3 className="section-heading">Recent Events</h3>
            <Link to="/admin/events" className="view-all-link">Manage →</Link>
          </div>
          <div className="admin-recent-events">
            {loading ? (
              Array.from({length:4}).map((_,i)=><div key={i} className="skeleton" style={{height:60,borderRadius:8}}/>)
            ) : (data?.recentEvents||[]).map(ev => (
              <div key={ev._id} className="admin-event-item">
                <img src={ev.image||`https://picsum.photos/seed/${ev._id}/48/48`} alt={ev.title} className="admin-event-thumb"/>
                <div className="admin-event-info">
                  <div className="admin-event-title">{ev.title}</div>
                  <div className="admin-event-meta">by {ev.organizer?.name} · {new Date(ev.date).toLocaleDateString()}</div>
                </div>
                <Badge variant={getStatusColor(ev.status)}>{ev.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-quick-nav">
        {[
          {to:'/admin/users',icon:'👥',label:'Students',desc:'Manage student accounts'},
          {to:'/admin/organizers',icon:'🎪',label:'Organizers',desc:'Manage organizer accounts'},
          {to:'/admin/events',icon:'🎯',label:'Events',desc:'Review & manage events'},
          {to:'/admin/categories',icon:'🗂️',label:'Categories',desc:'Event categories'},
          {to:'/admin/payments',icon:'💳',label:'Payments',desc:'View all transactions'},
          {to:'/admin/analytics',icon:'📊',label:'Analytics',desc:'Platform analytics'},
        ].map(item => (
          <Link key={item.to} to={item.to} className="admin-nav-card card">
            <span className="admin-nav-icon">{item.icon}</span>
            <div className="admin-nav-label">{item.label}</div>
            <div className="admin-nav-desc">{item.desc}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}