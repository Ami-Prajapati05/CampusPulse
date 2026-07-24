import React from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-orb hero-orb-3"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-badge animate-fadeInDown">
            <span className="hero-badge-dot"></span>
            🎓 Trusted by 50+ colleges across India
          </div>

          <h1 className="hero-title animate-fadeInUp">
            Discover & Attend<br />
            <span className="text-gradient">Campus Events</span><br />
            Like Never Before
          </h1>

          <p className="hero-subtitle animate-fadeInUp delay-100">
            CampusPulse is the all-in-one platform to discover, book, and manage campus events.
            From tech fests to cultural nights — your campus life, reimagined.
          </p>

          <div className="hero-actions animate-fadeInUp delay-200">
            <Link to="/events" className="btn btn-primary btn-xl">
              🎯 Explore Events
            </Link>
            <Link to="/register" className="btn btn-ghost btn-xl">
              Get Started Free →
            </Link>
          </div>

          <div className="hero-stats animate-fadeInUp delay-300">
            <div className="hero-stat">
              <span className="hero-stat-num">10,000+</span>
              <span className="hero-stat-label">Students</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-num">500+</span>
              <span className="hero-stat-label">Events</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-num">50+</span>
              <span className="hero-stat-label">Colleges</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-num">4.9★</span>
              <span className="hero-stat-label">Rating</span>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fadeInUp delay-200">
          <div className="hero-card-stack">
            <div className="hero-event-card hero-card-1">
              <div className="hec-image" style={{ background: 'linear-gradient(135deg,#2563eb,#06b6d4)' }}>🚀</div>
              <div className="hec-body">
                <span className="hec-cat">Technical</span>
                <h4>National Hackathon 2025</h4>
                <div className="hec-meta">
                  <span>📅 Dec 15, 2025</span>
                  <span className="hec-price">Free</span>
                </div>
              </div>
            </div>
            <div className="hero-event-card hero-card-2">
              <div className="hec-image" style={{ background: 'linear-gradient(135deg,#4f46e5,#ec4899)' }}>🎭</div>
              <div className="hec-body">
                <span className="hec-cat">Cultural</span>
                <h4>Mood Indigo 2025</h4>
                <div className="hec-meta">
                  <span>📅 Dec 20, 2025</span>
                  <span className="hec-price">₹199</span>
                </div>
              </div>
            </div>
            <div className="hero-event-card hero-card-3">
              <div className="hec-image" style={{ background: 'linear-gradient(135deg,#f59e0b,#ef4444)' }}>🏆</div>
              <div className="hec-body">
                <span className="hec-cat">Sports</span>
                <h4>Inter-College Sports Meet</h4>
                <div className="hec-meta">
                  <span>📅 Jan 5, 2026</span>
                  <span className="hec-price">₹99</span>
                </div>
              </div>
            </div>
            <div className="hero-floating-badge badge-1">
              <span>🎫</span> 2,400 tickets sold today
            </div>
            <div className="hero-floating-badge badge-2">
              <span>⭐</span> 4.9 avg rating
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
