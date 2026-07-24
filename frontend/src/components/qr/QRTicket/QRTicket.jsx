import React, { useEffect, useRef } from 'react'
import QRCode from 'qrcode'
import { formatDate, formatTime } from '../../../utils/dateUtils'
import './QRTicket.css'

export default function QRTicket({ booking, event, user }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!booking || !canvasRef.current) return
    QRCode.toCanvas(canvasRef.current, JSON.stringify({
      bookingId: booking.bookingId,
      userId: booking.user,
      eventId: booking.event,
    }), {
      width: 180,
      margin: 2,
      color: { dark: '#1E293B', light: '#FFFFFF' }
    }).catch(console.error)
  }, [booking])

  const handlePrint = () => window.print()

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.download = `ticket-${booking.bookingId}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  return (
    <div className="qr-ticket">
      <div className="qr-ticket-card" id="qr-ticket-print">
        <div className="qr-ticket-header">
          <div className="qr-ticket-logo">
            <span className="qr-logo-icon">⚡</span>
            <span className="qr-logo-text">CampusPulse</span>
          </div>
          <div className="qr-ticket-badge">E-TICKET</div>
        </div>

        <div className="qr-ticket-body">
          <div className="qr-ticket-info">
            <h2 className="qr-event-title">{event?.title}</h2>
            <div className="qr-ticket-details">
              <div className="qr-detail">
                <span className="qr-detail-icon">📅</span>
                <div>
                  <span className="qr-detail-label">Date</span>
                  <span className="qr-detail-val">{formatDate(event?.date)}</span>
                </div>
              </div>
              <div className="qr-detail">
                <span className="qr-detail-icon">🕐</span>
                <div>
                  <span className="qr-detail-label">Time</span>
                  <span className="qr-detail-val">{formatTime(event?.time)}</span>
                </div>
              </div>
              <div className="qr-detail">
                <span className="qr-detail-icon">📍</span>
                <div>
                  <span className="qr-detail-label">Venue</span>
                  <span className="qr-detail-val">{event?.venue}</span>
                </div>
              </div>
              <div className="qr-detail">
                <span className="qr-detail-icon">🎫</span>
                <div>
                  <span className="qr-detail-label">Ticket Type</span>
                  <span className="qr-detail-val">{booking?.ticketTier}</span>
                </div>
              </div>
              <div className="qr-detail">
                <span className="qr-detail-icon">👤</span>
                <div>
                  <span className="qr-detail-label">Attendee</span>
                  <span className="qr-detail-val">{user?.name}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="qr-ticket-qr-section">
            <canvas ref={canvasRef} className="qr-canvas" />
            <p className="qr-scan-hint">Scan at entry</p>
          </div>
        </div>

        <div className="qr-ticket-footer">
          <div className="qr-footer-dashes"></div>
          <div className="qr-footer-info">
            <span className="qr-booking-id">#{booking?.bookingId}</span>
            <span className={`qr-status qr-status-${booking?.status}`}>{booking?.status}</span>
          </div>
        </div>
      </div>

      <div className="qr-ticket-actions">
        <button className="btn btn-outline" onClick={handlePrint}>🖨️ Print Ticket</button>
        <button className="btn btn-primary" onClick={handleDownload}>⬇️ Download QR</button>
      </div>
    </div>
  )
}