import React, { useState, useEffect } from 'react'
import { analyticsService } from '../../../services/analyticsService'
import RevenueChart from '../../../components/charts/RevenueChart/RevenueChart'
import BookingChart from '../../../components/charts/BookingChart/BookingChart'
import CategoryPieChart from '../../../components/charts/CategoryPieChart/CategoryPieChart'
import StatCard from '../../../components/common/StatCard/StatCard'
import { adminService } from '../../../services/adminService'
import { toast } from 'react-toastify'
import './AdminAnalytics.css'

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null)
  const [dashStats, setDashStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      analyticsService.getPlatformAnalytics(),
      adminService.getDashboard(),
    ]).then(([anal, dash]) => {
      setAnalytics(anal)
      setDashStats(dash.stats)
    }).catch(() => toast.error('Failed to load analytics'))
    .finally(() => setLoading(false))
  }, [])

  return (
    <div className="admin-analytics">
      <div className="page-header">
        <div>
          <h1 className="page-title">Platform Analytics 📊</h1>
          <p className="page-subtitle">Comprehensive view of platform performance</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Students" value={dashStats?.totalUsers||0} icon="👥" color="primary" />
        <StatCard title="Total Events" value={dashStats?.totalEvents||0} icon="🎯" color="success" />
        <StatCard title="Total Bookings" value={dashStats?.totalBookings||0} icon="🎫" color="warning" />
        <StatCard title="Total Revenue" value={dashStats?.totalRevenue||0} icon="💰" color="danger" prefix="₹" />
      </div>

      <div className="analytics-row">
        <RevenueChart data={analytics?.revenueByMonth||[]} title="Monthly Revenue" />
        <BookingChart data={analytics?.bookingsByMonth||[]} title="Monthly Bookings" />
      </div>

      <div className="analytics-row">
        <CategoryPieChart data={analytics?.eventsByCategory||[]} title="Bookings by Category" />
        <div className="card user-roles-card">
          <div className="chart-header">
            <h3 className="chart-title">Users by Role</h3>
          </div>
          <div className="user-roles-list">
            {(analytics?.usersByRole||[]).map((r, i) => (
              <div key={i} className="user-role-item">
                <div className="user-role-label">
                  <span>{r._id === 'student' ? '👨‍🎓' : r._id === 'organizer' ? '🎪' : '⚙️'}</span>
                  <span className="role-name">{r._id}</span>
                </div>
                <div className="user-role-bar-wrap">
                  <div className="user-role-bar" style={{width:`${Math.min(100,(r.count/((analytics?.usersByRole||[]).reduce((s,x)=>s+x.count,0)||1))*100)}%`}}/>
                </div>
                <span className="user-role-count">{r.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}