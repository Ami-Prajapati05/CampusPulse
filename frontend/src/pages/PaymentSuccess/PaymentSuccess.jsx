import React, { useRef } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import QRTicket from '../../components/qr/QRTicket/QRTicket'
import './PaymentSuccess.css'

export default function PaymentSuccess() {
  const location = useLocation()
  const { user } = useAuth()
  const { booking, event } = location.state || {}

  if (!booking || !event) {
    return (
      <div className="payment-success-page">
        <div className="payment-success-container">
          <div className="success-card card">
            <div className="success-icon">❌</div>
            <h2>Invalid Page</h2>
            <Link to="/events" className="btn btn-primary">Browse Events</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="payment-success-page">
      <div className="payment-success-container">
        <div className="success-header animate-fadeInDown">
          <div className="success-icon-wrap">
            <div className="success-icon-circle">
              <span>✓</span>
            </div>
          </div>
          <h1 className="success-title">Booking Confirmed!</h1>
          <p className="success-subtitle">
            Your ticket for <strong>{event.title}</strong> is ready.
            A confirmation has been sent to <strong>{user?.email}</strong>.
          </p>
        </div>

        <div className="success-body">
          <QRTicket booking={booking} event={event} user={user} />
        </div>

        <div className="success-actions animate-fadeInUp">
          <Link to="/student/bookings" className="btn btn-outline">📋 View All Bookings</Link>
          <Link to="/events" className="btn btn-primary">🎯 Browse More Events</Link>
        </div>

        <div className="success-tips">
          <h4>What's Next?</h4>
          <div className="tips-grid">
            <div className="tip-item">
              <span className="tip-icon">📱</span>
              <div>
                <div className="tip-title">Save Your Ticket</div>
                <div className="tip-desc">Download or screenshot your QR code for entry</div>
              </div>
            </div>
            <div className="tip-item">
              <span className="tip-icon">📅</span>
              <div>
                <div className="tip-title">Mark Your Calendar</div>
                <div className="tip-desc">Add this event to your calendar so you don't forget</div>
              </div>
            </div>
            <div className="tip-item">
              <span className="tip-icon">🔔</span>
              <div>
                <div className="tip-title">Stay Updated</div>
                <div className="tip-desc">You'll receive notifications about event updates</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}