import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/common/Sidebar/Sidebar'
import NotificationBell from '../../components/common/NotificationBell/NotificationBell'
import DarkModeToggle from '../../components/common/DarkModeToggle/DarkModeToggle'
import Avatar from '../../components/common/Avatar/Avatar'
import { useAuth } from '../../hooks/useAuth'
import './DashboardLayout.css'

export default function DashboardLayout({ role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()

  return (
    <div className="dashboard-layout">
      <Sidebar role={role} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="dashboard-body">
        <header className="dashboard-header">
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>

          <div className="dashboard-header-brand">
            <span className="header-brand-icon">⚡</span>
            <span className="header-brand-name">CampusPulse</span>
          </div>

          <div className="dashboard-header-right">
            <DarkModeToggle />
            <NotificationBell />
            <div className="header-user">
              <Avatar name={user?.name} src={user?.avatar} size={34} />
              <div className="header-user-info">
                <span className="header-user-name">{user?.name}</span>
                <span className="header-user-role">{user?.role}</span>
              </div>
              <button className="header-logout-btn" onClick={logout} title="Logout">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
              </button>
            </div>
          </div>
        </header>

        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
    </div>
  )
}