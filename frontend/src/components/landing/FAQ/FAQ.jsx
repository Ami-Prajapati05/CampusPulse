import React, { useState } from 'react'
import './FAQ.css'

const faqs = [
  { q: 'Is CampusPulse free to use?', a: 'CampusPulse is free for students to browse and book events. Event organizers can create events for free. Paid events may have ticket prices set by the organizer.' },
  { q: 'How does QR check-in work?', a: 'After booking a ticket, you receive a unique QR code. At the event entrance, the organizer scans your QR code using our scanner app to verify your attendance instantly.' },
  { q: 'Can I get a refund for a cancelled event?', a: 'Yes, if an event is cancelled by the organizer, refunds are processed automatically to your original payment method within 5-7 business days.' },
  { q: 'How do I become an organizer?', a: 'Simply register with the "Organizer" role. Once registered, you can create events, manage bookings, track attendance, and view analytics from your organizer dashboard.' },
  { q: 'Are digital certificates available for all events?', a: 'Certificates are issued for events where the organizer enables this feature. You receive your certificate automatically after attending the event.' },
  { q: 'What payment methods are supported?', a: 'We support UPI, credit/debit cards, net banking, and wallets through Razorpay — one of India\'s most trusted payment gateways.' },
  { q: 'Can I attend online events?', a: 'Yes! Organizers can create both in-person and online events. For online events, the link is shared with confirmed attendees after booking.' },
  { q: 'How do I contact support?', a: 'You can reach us through the Contact section on this page, or email support@campuspulse.in. We respond within 24 hours.' },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section className="section faq-section" id="faq">
      <div className="container-sm">
        <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center', marginBottom: 48 }}>
          <div>
            <span className="section-label">❓ Got Questions?</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Everything you need to know about CampusPulse</p>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div key={i} className={`faq-item ${openIdx === i ? 'faq-open' : ''}`}>
              <button className="faq-question" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                <span>{faq.q}</span>
                <div className={`faq-icon ${openIdx === i ? 'faq-icon-open' : ''}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </div>
              </button>
              {openIdx === i && (
                <div className="faq-answer animate-fadeInUp">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}