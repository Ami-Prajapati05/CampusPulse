import React, { useState } from 'react';
import { toast } from 'react-toastify';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('📨 Thank you! Your message has been sent successfully.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div style={{ padding: '60px 25px', maxWidth: '600px', margin: '0 auto', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', color: '#1e3a8a', marginBottom: '10px', textAlign: 'center' }}>Contact Us</h1>
      <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '40px' }}>
        Have questions or need support regarding campus events? Drop us a line!
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>Full Name</label>
          <input 
            type="text" 
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #d1d5db' }} 
            placeholder="John Doe" 
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>Email Address</label>
          <input 
            type="email" 
            required
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #d1d5db' }} 
            placeholder="john@example.com" 
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>Your Message</label>
          <textarea 
            rows="4" 
            required
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #d1d5db', resize: 'none' }} 
            placeholder="How can we help you?"
          ></textarea>
        </div>

        <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '12px', borderRadius: '6px', border: 'none', fontWeight: '600', cursor: 'pointer', transition: 'background 0.2s' }}>
          Send Message
        </button>
      </form>
    </div>
  );
}