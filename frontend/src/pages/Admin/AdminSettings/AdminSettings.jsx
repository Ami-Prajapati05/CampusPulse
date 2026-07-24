import React, { useState } from 'react'
import { toast } from 'react-toastify'
import { useAuth } from '../../../hooks/useAuth'
import './AdminSettings.css'

export default function AdminSettings() {
  const { user } = useAuth()
  const [settings, setSettings] = useState({
    platformName: 'CampusPulse',
    supportEmail: 'support@campuspulse.in',
    maxEventsPerOrganizer: 20,
    allowNewRegistrations: true,
    requireEmailVerification: false,
    maintenanceMode: false,
    autoIssueCertificates: true,
    maxTicketsPerBooking: 5,
  })

  const handleSave = () => {
    toast.success('Settings saved successfully!')
  }

  const toggle = (key) => setSettings(prev => ({ ...prev, [key]: !prev[key] }))

  return (
    <div className="admin-settings">
      <div className="page-header">
        <div>
          <h1 className="page-title">Platform Settings ⚙️</h1>
          <p className="page-subtitle">Configure global platform settings</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave}>💾 Save Settings</button>
      </div>

      <div className="settings-grid">
        <div className="card settings-card">
          <h3 className="settings-card-title">General Settings</h3>
          <div className="settings-fields">
            <div className="form-group">
              <label className="form-label">Platform Name</label>
              <input className="form-input" value={settings.platformName}
                onChange={e => setSettings({...settings, platformName: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Support Email</label>
              <input type="email" className="form-input" value={settings.supportEmail}
                onChange={e => setSettings({...settings, supportEmail: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Max Events per Organizer</label>
              <input type="number" className="form-input" value={settings.maxEventsPerOrganizer}
                onChange={e => setSettings({...settings, maxEventsPerOrganizer: parseInt(e.target.value)})} />
            </div>
            <div className="form-group">
              <label className="form-label">Max Tickets per Booking</label>
              <input type="number" className="form-input" value={settings.maxTicketsPerBooking}
                onChange={e => setSettings({...settings, maxTicketsPerBooking: parseInt(e.target.value)})} />
            </div>
          </div>
        </div>

        <div className="card settings-card">
          <h3 className="settings-card-title">Feature Toggles</h3>
          <div className="settings-toggles">
            {[
              { key: 'allowNewRegistrations', label: 'Allow New Registrations', desc: 'Let new users sign up on the platform' },
              { key: 'requireEmailVerification', label: 'Require Email Verification', desc: 'Users must verify email before access' },
              { key: 'maintenanceMode', label: 'Maintenance Mode', desc: 'Show maintenance page to all users' },
              { key: 'autoIssueCertificates', label: 'Auto-Issue Certificates', desc: 'Automatically issue certificates on check-in' },
            ].map(item => (
              <div key={item.key} className={`settings-toggle-item ${item.key === 'maintenanceMode' && settings.maintenanceMode ? 'toggle-danger' : ''}`}>
                <div className="settings-toggle-info">
                  <div className="settings-toggle-label">{item.label}</div>
                  <div className="settings-toggle-desc">{item.desc}</div>
                </div>
                <button
                  className={`toggle-switch ${settings[item.key] ? 'toggle-on' : ''}`}
                  onClick={() => toggle(item.key)}
                  aria-label={item.label}
                >
                  <div className="toggle-thumb"></div>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="card settings-card">
          <h3 className="settings-card-title">Admin Account</h3>
          <div className="admin-account-info">
            <div className="settings-info-row">
              <span className="settings-info-label">Name</span>
              <span className="settings-info-val">{user?.name}</span>
            </div>
            <div className="settings-info-row">
              <span className="settings-info-label">Email</span>
              <span className="settings-info-val">{user?.email}</span>
            </div>
            <div className="settings-info-row">
              <span className="settings-info-label">Role</span>
              <span className="settings-info-val" style={{textTransform:'capitalize'}}>{user?.role}</span>
            </div>
          </div>
        </div>

        <div className="card settings-card danger-zone-card">
          <h3 className="settings-card-title danger-title">⚠️ Danger Zone</h3>
          <div className="danger-actions">
            <div className="danger-action">
              <div>
                <div className="danger-action-label">Clear All Notifications</div>
                <div className="danger-action-desc">Remove all platform-wide notifications</div>
              </div>
              <button className="btn btn-danger btn-sm" onClick={() => toast.info('Feature coming soon')}>Clear</button>
            </div>
            <div className="danger-action">
              <div>
                <div className="danger-action-label">Export Platform Data</div>
                <div className="danger-action-desc">Download all platform data as CSV</div>
              </div>
              <button className="btn btn-outline btn-sm" onClick={() => toast.info('Feature coming soon')}>Export</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}