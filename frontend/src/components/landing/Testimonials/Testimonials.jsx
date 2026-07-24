import React, { useState } from 'react'
import Avatar from '../../common/Avatar/Avatar'
import './Testimonials.css'

const testimonials = [
  { name: 'Priya Sharma', college: 'IIT Bombay', role: 'CS Student', text: 'CampusPulse completely transformed how I discover and attend events. The QR check-in is seamless and I love that I get certificates automatically!', rating: 5 },
  { name: 'Rahul Verma', college: 'NIT Delhi', role: 'Event Organizer', text: 'As an organizer, the analytics dashboard is a game-changer. I can track attendance, revenue and ticket sales all in one place. Highly recommended!', rating: 5 },
  { name: 'Ananya Patel', college: 'BITS Pilani', role: 'Cultural Head', text: 'We organized our annual fest on CampusPulse with 2000+ attendees. The payment integration worked flawlessly and the support team was amazing.', rating: 5 },
  { name: 'Arjun Singh', college: 'VIT Vellore', role: 'Tech Enthusiast', text: 'Booking tickets is super easy. The wishlist feature helps me save events I want to attend later. The UI is clean and modern.', rating: 5 },
  { name: 'Kavya Nair', college: 'Manipal University', role: 'Student Council', text: 'We switched from manual registration to CampusPulse and the difference is night and day. Zero confusion at entry gates thanks to QR scanning.', rating: 5 },
  { name: 'Dev Mehta', college: 'SRM University', role: 'Workshop Organizer', text: 'The event creation flow is intuitive and the ability to set multiple ticket tiers helped us cater to both early birds and regular attendees perfectly.', rating: 5 },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
          <div>
            <span className="section-label">💬 Real Stories</span>
            <h2 className="section-title">What Students Say</h2>
            <p className="section-subtitle">Thousands of students and organizers love CampusPulse</p>
          </div>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className={`testimonial-card animate-fadeInUp`} style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="testimonial-stars">
                {'⭐'.repeat(t.rating)}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <Avatar name={t.name} size={40} />
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role} · {t.college}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}