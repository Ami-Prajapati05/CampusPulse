import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import { useTheme } from '../../../hooks/useTheme'
import DarkModeToggle from '../DarkModeToggle/DarkModeToggle'
import Avatar from '../Avatar/Avatar'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()
  const { theme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  const getDashboardLink = () => {
    if (user?.role === 'admin') return '/admin/dashboard'
    if (user?.role === 'organizer') return '/organizer/dashboard'
    return '/student/dashboard'
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''} ${theme === 'dark' ? 'navbar-dark' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <div className="navbar-logo-icon">⚡</div>
          <span className="navbar-logo-text">CampusPulse</span>
        </Link>

        <div className={`navbar-menu ${menuOpen ? 'navbar-menu-open' : ''}`}>
          <Link to="/" className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/events" className={`navbar-link ${location.pathname.startsWith('/events') ? 'active' : ''}`}>Events</Link>
          <Link to="/about" className={`navbar-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
          <Link to="/contact" className={`navbar-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
        </div>

        <div className="navbar-actions">
          <DarkModeToggle />
          {isAuthenticated ? (
            <div className="navbar-user-menu">
              <Link to={getDashboardLink()} className="navbar-dashboard-btn">
                <Avatar name={user?.name} src={user?.avatar} size={28} />
                <span>Dashboard</span>
              </Link>
              <button className="btn btn-ghost btn-sm" onClick={logout}>Logout</button>
            </div>
          ) : (
            <div className="navbar-auth">
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          )}
        </div>

        <button className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={`hamburger-bar ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-bar ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-bar ${menuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {menuOpen && (
        <div className="navbar-mobile-menu">
          <Link to="/" className="mobile-nav-link">Home</Link>
          <Link to="/events" className="mobile-nav-link">Events</Link>
          <Link to="/about" className="mobile-nav-link">About</Link>
          <Link to="/contact" className="mobile-nav-link">Contact</Link>
          <div className="mobile-nav-divider"></div>
          {isAuthenticated ? (
            <>
              <Link to={getDashboardLink()} className="mobile-nav-link">Dashboard</Link>
              <button className="mobile-nav-link mobile-logout" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="mobile-nav-link">Login</Link>
              <Link to="/register" className="mobile-nav-link mobile-register">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}