import React from 'react'
import './About.css'

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="section-label">🏫 About Us</span>
            <h2 className="section-title">Built for Students,<br />by Students</h2>
            <p className="about-text">
              CampusPulse was born out of a simple frustration: campus event discovery and management was a mess. Registration spreadsheets, manual check-ins, and lost tickets — we've all been there.
            </p>
            <p className="about-text">
              We built CampusPulse to solve exactly this problem. Our platform makes it effortless for students to discover events they love, and for organizers to create and manage world-class experiences.
            </p>
            <div className="about-features">
              {[
                { icon: '⚡', title: 'Instant Booking', desc: 'Book tickets in under 60 seconds' },
                { icon: '🔒', title: 'Secure Payments', desc: 'Powered by Razorpay\'s secure gateway' },
                { icon: '📱', title: 'Mobile First', desc: 'Works perfectly on any device' },
                { icon: '🏆', title: 'Certificates', desc: 'Auto-issued attendance certificates' },
              ].map((f, i) => (
                <div key={i} className="about-feature">
                  <div className="about-feature-icon">{f.icon}</div>
                  <div>
                    <div className="about-feature-title">{f.title}</div>
                    <div className="about-feature-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-visual">
            <div className="about-card-main">
              <div className="about-card-header">
                <div className="about-card-dots">
                  <span></span><span></span><span></span>
                </div>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>CampusPulse Dashboard</span>
              </div>
              <div className="about-card-body">
                <div className="about-mock-stat">
                  <span className="about-mock-num">2,847</span>
                  <span className="about-mock-label">Tickets Sold This Month</span>
                </div>
                <div className="about-mock-bars">
                  {[70, 85, 60, 90, 75, 95, 80].map((h, i) => (
                    <div key={i} className="about-mock-bar" style={{ height: `${h}%` }}></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}