import React from 'react';

export default function About() {
  return (
    <div style={{ padding: '60px 20px', maxWidth: '800px', margin: '0 auto', textAlign: 'center', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', color: '#1e3a8a', marginBottom: '20px' }}>About CampusPulse</h1>
      <p style={{ fontSize: '1.2rem', color: '#4b5563', lineHeight: '1.8' }}>
        Welcome to <strong>CampusPulse</strong>, the ultimate College Event Management System. 
        Our platform is built to simplify how campus events are discovered, registered, and managed.
      </p>
      <p style={{ fontSize: '1.1rem', color: '#6b7280', marginTop: '20px', lineHeight: '1.6' }}>
        From technical hackathons and cultural fests to sports meetups and workshops, CampusPulse 
        bridges the gap between event organizers and students. With built-in features like real-time ticket booking, 
        secure simulated payment processing, dynamic analytics dashboard, and automated QR code check-ins, 
        we ensure a seamless campus event experience.
      </p>
      <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '30px' }}>
        <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', width: '200px' }}>
          <h3 style={{ color: '#1e3a8a' }}>🌟 Vision</h3>
          <p style={{ fontSize: '0.9rem', color: '#4b5563' }}>To digitize and elevate college event engagement.</p>
        </div>
        <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', width: '200px' }}>
          <h3 style={{ color: '#1e3a8a' }}>🚀 Mission</h3>
          <p style={{ fontSize: '0.9rem', color: '#4b5563' }}>Providing robust automation tools for student communities.</p>
        </div>
      </div>
    </div>
  );
}