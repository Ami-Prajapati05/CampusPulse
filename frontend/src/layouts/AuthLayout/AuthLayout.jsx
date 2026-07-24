import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import './AuthLayout.css'

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-left">
        <div className="auth-left-content">
          <Link to="/" className="auth-logo">
            <div className="auth-logo-icon">⚡</div>
            <span>CampusPulse</span>
          </Link>
          <div className="auth-hero-text">
            <h1>Your Campus.<br />Your Events.<br />Your Story.</h1>
            <p>Discover hundreds of campus events, book tickets instantly, and make memories that last a lifetime.</p>
          </div>
          <div className="auth-stats">
            <div className="auth-stat">
              <span className="auth-stat-num">10K+</span>
              <span className="auth-stat-label">Students</span>
            </div>
            <div className="auth-stat">
              <span className="auth-stat-num">500+</span>
              <span className="auth-stat-label">Events</span>
            </div>
            <div className="auth-stat">
              <span className="auth-stat-num">50+</span>
              <span className="auth-stat-label">Colleges</span>
            </div>
          </div>
          <div className="auth-decorations">
            <div className="auth-deco-circle auth-deco-1"></div>
            <div className="auth-deco-circle auth-deco-2"></div>
            <div className="auth-deco-circle auth-deco-3"></div>
          </div>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-right-inner">
          <Outlet />
        </div>
      </div>
    </div>
  )
}