import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import Avatar from '../Avatar/Avatar'
import './Sidebar.css'

const studentLinks = [
  { to: '/student/dashboard', icon: '⊞', label: 'Dashboard' },
  { to: '/events', icon: '🎯', label: 'Browse Events' },
  { to: '/student/bookings', icon: '🎫', label: 'My Bookings' },
  { to: '/student/wishlist', icon: '❤️', label: 'Wishlist' },
  { to: '/student/attendance', icon: '✅', label: 'Attendance' },
  { to: '/student/certificates', icon: '🏆', label: 'Certificates' },
  { to: '/student/profile', icon: '👤', label: 'Profile' },
]

const organizerLinks = [
  { to: '/organizer/dashboard', icon: '⊞', label: 'Dashboard' },
  { to: '/organizer/events/create', icon: '➕', label: 'Create Event' },
  { to: '/events', icon: '🎯', label: 'All Events' },
  { to: '/organizer/bookings', icon: '🎫', label: 'Manage Bookings' },
  { to: '/organizer/scanner', icon: '📷', label: 'QR Scanner' },
  { to: '/organizer/analytics', icon: '📊', label: 'Analytics' },
  { to: '/organizer/profile', icon: '👤', label: 'Profile' },
]

const adminLinks = [
  { to: '/admin/dashboard', icon: '⊞', label: 'Dashboard' },
  { to: '/admin/users', icon: '👥', label: 'Students' },
  { to: '/admin/organizers', icon: '🎪', label: 'Organizers' },
  { to: '/admin/events', icon: '🎯', label: 'Events' },
  { to: '/admin/categories', icon: '🗂️', label: 'Categories' },
  { to: '/admin/payments', icon: '💳', label: 'Payments' },
  { to: '/admin/analytics', icon: '📊', label: 'Analytics' },
  { to: '/admin/notifications', icon: '🔔', label: 'Notifications' },
  { to: '/admin/settings', icon: '⚙️', label: 'Settings' },
]

const linksMap = { student: studentLinks, organizer: organizerLinks, admin: adminLinks }

export default function Sidebar({ role, isOpen, onClose }) {
  const location = useLocation()
  const { user, logout } = useAuth()
  const links = linksMap[role] || studentLinks

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-header">
        <Link to="/" className="sidebar-logo" onClick={onClose}>
          <div className="sidebar-logo-icon">⚡</div>
          <span className="sidebar-logo-text">CampusPulse</span>
        </Link>
        <button className="sidebar-close" onClick={onClose} aria-label="Close sidebar">✕</button>
      </div>

      <div className="sidebar-user">
        <Avatar name={user?.name} src={user?.avatar} size={42} />
        <div className="sidebar-user-info">
          <span className="sidebar-user-name">{user?.name}</span>
          <span className="sidebar-user-role">{user?.role}</span>
        </div>
      </div>

      <div className="sidebar-divider"></div>

      <nav className="sidebar-nav">
        <span className="sidebar-section-label">Navigation</span>
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`sidebar-link ${location.pathname === link.to ? 'sidebar-link-active' : ''}`}
            onClick={onClose}
          >
            <span className="sidebar-link-icon">{link.icon}</span>
            <span className="sidebar-link-label">{link.label}</span>
            {location.pathname === link.to && <span className="sidebar-link-indicator"></span>}
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-divider"></div>
        <button className="sidebar-logout" onClick={logout}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
        <p className="sidebar-version">CampusPulse v1.0.0</p>
      </div>
    </aside>
  )
}