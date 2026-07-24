import React from 'react'
import './StatCard.css'

export default function StatCard({ title, value, icon, change, changeType = 'up', color = 'primary', prefix = '', suffix = '' }) {
  return (
    <div className="stat-card card">
      <div className="stat-card-top">
        <div className={`stat-card-icon stat-icon-${color}`}>
          <span>{icon}</span>
        </div>
        {change !== undefined && (
          <div className={`stat-change stat-change-${changeType}`}>
            {changeType === 'up' ? '↑' : '↓'} {change}%
          </div>
        )}
      </div>
      <div className="stat-card-body">
        <div className="stat-value">
          {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
        </div>
        <div className="stat-title">{title}</div>
      </div>
    </div>
  )
}