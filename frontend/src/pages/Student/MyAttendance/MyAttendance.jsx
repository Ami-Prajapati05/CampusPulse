import React, { useState, useEffect } from 'react'
import { attendanceService } from '../../../services/attendanceService'
import { formatDate, formatDateTime } from '../../../utils/dateUtils'
import { toast } from 'react-toastify'
import './MyAttendance.css'

export default function MyAttendance() {
  const [attendance, setAttendance] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    attendanceService.getMyAttendance()
      .then(r => setAttendance(r.attendance || []))
      .catch(() => toast.error('Failed to load attendance'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="my-attendance">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Attendance ✅</h1>
          <p className="page-subtitle">Events you have attended in person</p>
        </div>
        <div className="attendance-count-badge">
          {attendance.length} event{attendance.length !== 1 ? 's' : ''} attended
        </div>
      </div>

      {loading ? (
        <div className="attendance-loading">
          {Array.from({length:4}).map((_,i) => (
            <div key={i} className="skeleton" style={{height:90, borderRadius:12}}/>
          ))}
        </div>
      ) : attendance.length === 0 ? (
        <div className="empty-state" style={{minHeight:400}}>
          <div className="empty-state-icon">✅</div>
          <h3 className="empty-state-title">No attendance records yet</h3>
          <p className="empty-state-text">Attend events by getting your QR code scanned at the entrance</p>
          <a href="/events" className="btn btn-primary">Browse Events</a>
        </div>
      ) : (
        <div className="attendance-list">
          {attendance.map((record, i) => (
            <div key={record._id} className="attendance-card card animate-fadeInUp" style={{animationDelay:`${i*0.06}s`}}>
              <div className="attendance-check-icon">✅</div>
              <div className="attendance-event-img">
                <img src={record.event?.image || `https://picsum.photos/seed/${record.event?._id}/80/80`} alt={record.event?.title} />
              </div>
              <div className="attendance-info">
                <h3 className="attendance-event-title">{record.event?.title || 'Event'}</h3>
                <div className="attendance-meta">
                  {record.event?.date && <span>📅 {formatDate(record.event.date)}</span>}
                  {record.event?.venue && <span>📍 {record.event.venue}</span>}
                  <span>🕐 Checked in: {formatDateTime(record.checkedInAt)}</span>
                </div>
              </div>
              <div className="attendance-badge">
                <span className="att-badge-icon">✓</span>
                <span className="att-badge-text">Attended</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}