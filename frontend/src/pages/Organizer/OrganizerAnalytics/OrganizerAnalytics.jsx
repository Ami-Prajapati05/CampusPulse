import React, { useState, useEffect } from 'react'
import { analyticsService } from '../../../services/analyticsService'
import RevenueChart from '../../../components/charts/RevenueChart/RevenueChart'
import BookingChart from '../../../components/charts/BookingChart/BookingChart'
import StatCard from '../../../components/common/StatCard/StatCard'
import { toast } from 'react-toastify'
import './OrganizerAnalytics.css'

export default function OrganizerAnalytics() {
  const [data, setData] = useState(null)
  const [revenue, setRevenue] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      analyticsService.getOrganizerDashboard(),
      analyticsService.getOrganizerRevenue(),
    ]).then(([dash, rev]) => {
      setData(dash)
      setRevenue(rev.monthlyRevenue || [])
    }).catch(() => toast.error('Failed to load analytics'))
    .finally(() => setLoading(false))
  }, [])

  return (
    <div className="organizer-analytics">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics 📊</h1>
          <p className="page-subtitle">Insights into your events and performance</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Events" value={data?.stats?.totalEvents||0} icon="🎯" color="primary" />
        <StatCard title="Total Bookings" value={data?.stats?.totalBookings||0} icon="🎫" color="success" />
        <StatCard title="Total Revenue" value={data?.stats?.totalRevenue||0} icon="💰" color="warning" prefix="₹" />
        <StatCard title="Avg per Booking" value={data?.stats?.totalBookings ? Math.round((data?.stats?.totalRevenue||0)/data.stats.totalBookings) : 0} icon="📈" color="accent" prefix="₹" />
      </div>

      <div className="analytics-charts">
        <RevenueChart data={revenue} title="Monthly Revenue" />
        <BookingChart data={revenue.map(r=>({...r, count: r.count||0}))} title="Monthly Bookings" />
      </div>

      <div className="analytics-events-table dashboard-section card">
        <h3 className="section-heading">Event Performance</h3>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Event</th><th>Date</th><th>Bookings</th><th>Capacity</th><th>Fill Rate</th><th>Status</th></tr>
            </thead>
            <tbody>
              {(data?.events||[]).map(ev => {
                const fillRate = Math.round(((ev.registeredCount||0)/ev.totalCapacity)*100)
                return (
                  <tr key={ev._id}>
                    <td><span style={{fontWeight:600}}>{ev.title}</span></td>
                    <td>{new Date(ev.date).toLocaleDateString()}</td>
                    <td>{ev.registeredCount||0}</td>
                    <td>{ev.totalCapacity}</td>
                    <td>
                      <div className="fill-rate-cell">
                        <div className="fill-rate-bar">
                          <div className="fill-rate-fill" style={{width:`${fillRate}%`, background: fillRate>80?'var(--danger)':fillRate>50?'var(--warning)':'var(--success)'}}/>
                        </div>
                        <span>{fillRate}%</span>
                      </div>
                    </td>
                    <td><span className={`badge badge-${ev.status==='upcoming'?'primary':ev.status==='completed'?'secondary':'success'}`}>{ev.status}</span></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}