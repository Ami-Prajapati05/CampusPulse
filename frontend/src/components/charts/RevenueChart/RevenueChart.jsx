import React from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { MONTHS } from '../../../utils/constants'
import './RevenueChart.css'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        <p className="chart-tooltip-value">₹{payload[0]?.value?.toLocaleString()}</p>
      </div>
    )
  }
  return null
}

export default function RevenueChart({ data = [], title = 'Revenue Overview' }) {
  const chartData = data.map(d => ({
    month: MONTHS[(d.month || d._id?.month || 1) - 1],
    revenue: d.revenue || 0,
    count: d.count || 0,
  }))

  console.log("Chart Data processed:", chartData); 
  console.log("Original Data received:", data);

  return (
    <div className="chart-card card">
      <div className="chart-header">
        <h3 className="chart-title">{title}</h3>
        <div className="chart-legend">
          <span className="legend-dot" style={{ background: '#2563EB' }}></span>
          <span className="legend-label">Revenue</span>
        </div>
      </div>
      <div className="chart-body">
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false}
              tickFormatter={v => `₹${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5}
              fill="url(#revenueGrad)" dot={{ fill: '#2563EB', r: 4 }} activeDot={{ r: 6 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}