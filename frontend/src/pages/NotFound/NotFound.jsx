import React from 'react'
import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-container animate-fadeIn">
        <div className="notfound-visual">
          <div className="notfound-number">
            <span>4</span>
            <div className="notfound-zero">
              <span>⚡</span>
            </div>
            <span>4</span>
          </div>
        </div>
        <h1 className="notfound-title">Page Not Found</h1>
        <p className="notfound-subtitle">
          Oops! The page you're looking for seems to have skipped the event.
          Let's get you back on track.
        </p>
        <div className="notfound-actions">
          <Link to="/" className="btn btn-primary btn-lg">🏠 Go Home</Link>
          <Link to="/events" className="btn btn-ghost btn-lg">🎯 Browse Events</Link>
        </div>
        <div className="notfound-links">
          <p>Quick links:</p>
          <div className="notfound-quicklinks">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <a href="#contact">Contact Support</a>
          </div>
        </div>
      </div>
    </div>
  )
}