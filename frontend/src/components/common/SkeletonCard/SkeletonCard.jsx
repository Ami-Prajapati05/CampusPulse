import React from 'react'
import './SkeletonCard.css'

export default function SkeletonCard({ type = 'event' }) {
  if (type === 'stat') {
    return (
      <div className="skeleton-stat card">
        <div className="skeleton skeleton-stat-icon"></div>
        <div className="skeleton-stat-content">
          <div className="skeleton skeleton-line-sm"></div>
          <div className="skeleton skeleton-line-lg"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="skeleton-card card">
      <div className="skeleton skeleton-image"></div>
      <div className="skeleton-card-body">
        <div className="skeleton skeleton-badge"></div>
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text skeleton-text-short"></div>
        <div className="skeleton-card-footer">
          <div className="skeleton skeleton-avatar"></div>
          <div className="skeleton skeleton-line-md"></div>
          <div className="skeleton skeleton-btn"></div>
        </div>
      </div>
    </div>
  )
}