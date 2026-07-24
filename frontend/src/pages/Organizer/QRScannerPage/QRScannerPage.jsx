import React, { useState, useEffect } from 'react'
import { eventService } from '../../../services/eventService'
import QRScanner from '../../../components/qr/QRScanner/QRScanner'
import { attendanceService } from '../../../services/attendanceService'
import { formatDateTime } from '../../../utils/dateUtils'
import './QRScannerPage.css'

export default function QRScannerPage() {
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState('')
  const [attendance, setAttendance] = useState([])
  const [loadingAtt, setLoadingAtt] = useState(false)

  useEffect(() => {
    eventService.getOrganizerEvents().then(r => setEvents(r.events || [])).catch(() => {})
  }, [])

  useEffect(() => {
    if (!selectedEvent) return
    setLoadingAtt(true)
    attendanceService.getEventAttendance(selectedEvent)
      .then(r => setAttendance(r.attendance || []))
      .catch(() => {})
      .finally(() => setLoadingAtt(false))
  }, [selectedEvent])

  const handleCheckedIn = () => {
    if (selectedEvent) {
      attendanceService.getEventAttendance(selectedEvent)
        .then(r => setAttendance(r.attendance || []))
        .catch(() => {})
    }
  }

  return (
    <div className="qr-scanner-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">QR Scanner 📷</h1>
          <p className="page-subtitle">Scan attendee QR codes to mark attendance</p>
        </div>
      </div>

      <div className="scanner-page-grid">
        <div className="scanner-section">
          <div className="card scanner-card">
            <div className="scanner-card-header">
              <h3>Scan Ticket</h3>
              <div className="form-group">
                <select className="form-input" value={selectedEvent} onChange={e => setSelectedEvent(e.target.value)}>
                  <option value="">Select Event (optional)</option>
                  {events.map(ev => <option key={ev._id} value={ev._id}>{ev.title}</option>)}
                </select>
              </div>
            </div>
            <QRScanner onCheckedIn={handleCheckedIn} />
          </div>
        </div>

        <div className="attendance-section">
          <div className="card">
            <div className="section-header-row" style={{padding:'16px 20px', borderBottom:'1px solid var(--border)'}}>
              <h3 className="section-heading">Live Attendance</h3>
              <span className="attendance-live-count">{attendance.length} checked in</span>
            </div>
            <div className="live-attendance-list">
              {!selectedEvent ? (
                <div className="att-placeholder">
                  <span>📷</span>
                  <p>Select an event to see live attendance</p>
                </div>
              ) : loadingAtt ? (
                <div className="att-placeholder"><p>Loading...</p></div>
              ) : attendance.length === 0 ? (
                <div className="att-placeholder">
                  <span>⏳</span>
                  <p>No check-ins yet. Start scanning!</p>
                </div>
              ) : attendance.map((a, i) => (
                <div key={a._id} className={`live-att-item ${i===0?'live-att-new':''}`}>
                  <div className="live-att-check">✅</div>
                  <div className="live-att-info">
                    <div className="live-att-name">{a.user?.name || 'Attendee'}</div>
                    <div className="live-att-email">{a.user?.email}</div>
                    <div className="live-att-time">{formatDateTime(a.checkedInAt)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}