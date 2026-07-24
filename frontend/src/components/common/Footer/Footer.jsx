import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">⚡</div>
              <span>CampusPulse</span>
            </Link>
            <p className="footer-tagline">Discover, Book, Attend and Manage Campus Events Seamlessly.</p>
            <div className="footer-socials">
              {['🐦', '📘', '📷', '💼', '🎥'].map((icon, i) => (
                <a key={i} href="#" className="footer-social">{icon}</a>
              ))}
            </div>
          </div>
          <div className="footer-links-group">
            <h4>Platform</h4>
            <Link to="/events">Browse Events</Link>
            <Link to="/register">Create Account</Link>
            <Link to="/login">Sign In</Link>
            <a href="#about">About Us</a>
          </div>
          <div className="footer-links-group">
            <h4>For Students</h4>
            <Link to="/student/dashboard">Dashboard</Link>
            <Link to="/student/bookings">My Bookings</Link>
            <Link to="/student/certificates">Certificates</Link>
            <Link to="/student/wishlist">Wishlist</Link>
          </div>
          <div className="footer-links-group">
            <h4>For Organizers</h4>
            <Link to="/organizer/dashboard">Organizer Hub</Link>
            <Link to="/organizer/events/create">Create Event</Link>
            <Link to="/organizer/analytics">Analytics</Link>
            <Link to="/organizer/scanner">QR Scanner</Link>
          </div>
          <div className="footer-links-group">
            <h4>Support</h4>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact Us</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CampusPulse. All rights reserved. Made with ❤️ for students everywhere.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}