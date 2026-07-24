import React, { useState } from 'react'
import { toast } from 'react-toastify'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    toast.success('Message sent! We\'ll get back to you within 24 hours.')
    setForm({ name: '', email: '', subject: '', message: '' })
    setLoading(false)
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-label">📬 Get in Touch</span>
            <h2 className="section-title">We'd Love to Hear<br />From You</h2>
            <p className="contact-desc">Have a question, suggestion, or want to partner with us? Drop us a message and our team will get back to you within 24 hours.</p>
            <div className="contact-details">
              {[
                { icon: '📧', label: 'Email', val: 'support@campuspulse.in' },
                { icon: '📱', label: 'Phone', val: '+91 98765 43210' },
                { icon: '📍', label: 'Location', val: 'Bangalore, Karnataka, India' },
                { icon: '⏰', label: 'Support Hours', val: 'Mon–Fri, 9 AM – 6 PM IST' },
              ].map((d, i) => (
                <div key={i} className="contact-detail">
                  <div className="contact-detail-icon">{d.icon}</div>
                  <div>
                    <div className="contact-detail-label">{d.label}</div>
                    <div className="contact-detail-val">{d.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="contact-form card" onSubmit={handleSubmit}>
            <h3 className="contact-form-title">Send a Message</h3>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input className="form-input" placeholder="John Doe" required
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-input" placeholder="john@example.com" required
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input className="form-input" placeholder="How can we help?" required
                value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-input" rows="5" placeholder="Tell us more..." required
                value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%' }}>
              {loading ? 'Sending...' : '📨 Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}