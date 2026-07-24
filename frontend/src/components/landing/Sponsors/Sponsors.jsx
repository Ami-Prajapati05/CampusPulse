import React from 'react'
import './Sponsors.css'

const sponsors = [
  { name: 'Google', logo: '🔍' },
  { name: 'Microsoft', logo: '🪟' },
  { name: 'Amazon', logo: '📦' },
  { name: 'Meta', logo: '👾' },
  { name: 'Flipkart', logo: '🛒' },
  { name: 'Razorpay', logo: '💳' },
  { name: 'NASSCOM', logo: '🏢' },
  { name: 'AICTE', logo: '🎓' },
]

export default function Sponsors() {
  return (
    <section className="sponsors-section">
      <div className="container">
        <p className="sponsors-label">Trusted & Supported By</p>
        <div className="sponsors-track-wrap">
          <div className="sponsors-track">
            {[...sponsors, ...sponsors].map((s, i) => (
              <div key={i} className="sponsor-item">
                <span className="sponsor-logo">{s.logo}</span>
                <span className="sponsor-name">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}