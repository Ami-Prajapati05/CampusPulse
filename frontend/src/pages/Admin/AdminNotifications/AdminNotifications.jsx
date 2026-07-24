import React, { useState } from 'react'
import { adminService } from '../../../services/adminService'
import { toast } from 'react-toastify'
import './AdminNotifications.css'

export default function AdminNotifications() {
  const [form, setForm] = useState({ title: '', message: '', targetRole: 'all' })
  const [loading, setLoading] = useState(false)

  const handleSend = async (e) => {
    e.preventDefault()
    if (!form.title || !form.message) { toast.warn('Please fill in all fields'); return }
    setLoading(true)
    try {
      await adminService.sendNotification(form)
      toast.success('Notification sent successfully!')
      setForm({ title: '', message: '', targetRole: 'all' })
    } catch (err) {
      toast.error(err.message || 'Failed to send notification')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-notifications">
      <div className="page-header">
        <div>
          <h1 className="page-title">Send Notifications 🔔</h1>
          <p className="page-subtitle">Broadcast messages to users on the platform</p>
        </div>
      </div>

      <div className="notifications-layout">
        <div className="card notification-form-card">
          <h3 className="notification-form-title">Compose Notification</h3>
          <form onSubmit={handleSend} className="notification-form">
            <div className="form-group">
              <label className="form-label">Target Audience</label>
              <select className="form-input" value={form.targetRole} onChange={e => setForm({...form, targetRole: e.target.value})}>
                <option value="all">All Users</option>
                <option value="student">Students Only</option>
                <option value="organizer">Organizers Only</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Notification Title *</label>
              <input className="form-input" placeholder="e.g. System Maintenance Notice" value={form.title}
                onChange={e => setForm({...form, title: e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea className="form-input" rows="5" placeholder="Write your notification message here..."
                value={form.message} onChange={e => setForm({...form, message: e.target.value})} required />
            </div>
            <div className="notification-preview">
              <h4>Preview</h4>
              <div className="notification-preview-card">
                <div className="preview-icon">🔔</div>
                <div className="preview-content">
                  <div className="preview-title">{form.title || 'Notification Title'}</div>
                  <div className="preview-msg">{form.message || 'Your notification message will appear here...'}</div>
                </div>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{width:'100%'}}>
              {loading ? 'Sending...' : '🚀 Send Notification'}
            </button>
          </form>
        </div>

        <div className="notification-tips card">
          <h3 className="notification-tips-title">💡 Tips</h3>
          <ul className="tips-list">
            <li>Keep titles short and clear (under 60 characters)</li>
            <li>Messages should be concise and actionable</li>
            <li>Target specific roles when the message is role-specific</li>
            <li>Avoid sending too many notifications to prevent fatigue</li>
            <li>Include a call-to-action when appropriate</li>
          </ul>

          <div className="notif-types">
            <h4>Notification Types</h4>
            {[
              { icon: '📢', name: 'Announcement', desc: 'Platform-wide news' },
              { icon: '⚠️', name: 'Alert', desc: 'Urgent system alerts' },
              { icon: '🎉', name: 'Promotion', desc: 'Event promotions' },
              { icon: '🔧', name: 'Maintenance', desc: 'Scheduled downtime' },
            ].map((t, i) => (
              <div key={i} className="notif-type-item">
                <span className="notif-type-icon">{t.icon}</span>
                <div>
                  <div className="notif-type-name">{t.name}</div>
                  <div className="notif-type-desc">{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}