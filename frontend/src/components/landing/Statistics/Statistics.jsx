import React, { useEffect, useRef, useState } from 'react'
import './Statistics.css'

const stats = [
  { icon: '👥', value: 10000, suffix: '+', label: 'Active Students', color: '#2563EB' },
  { icon: '🎯', value: 500, suffix: '+', label: 'Events Hosted', color: '#4F46E5' },
  { icon: '🏫', value: 50, suffix: '+', label: 'Colleges', color: '#06B6D4' },
  { icon: '🎫', value: 25000, suffix: '+', label: 'Tickets Booked', color: '#22C55E' },
  { icon: '🏆', value: 98, suffix: '%', label: 'Satisfaction Rate', color: '#F59E0B' },
  { icon: '⚡', value: 99, suffix: '%', label: 'Uptime', color: '#EF4444' },
]

function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) setStarted(true) }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const step = end / (duration / 16)
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + step, end)
      setCount(Math.floor(current))
      if (current >= end) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [started, end, duration])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

export default function Statistics() {
  return (
    <section className="section stats-section">
      <div className="stats-bg"></div>
      <div className="container">
        <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
          <div>
            <span className="section-label">📊 Our Numbers</span>
            <h2 className="section-title">Trusted by Thousands</h2>
            <p className="section-subtitle">Real numbers. Real impact. Real campus experiences.</p>
          </div>
        </div>
        <div className="stats-grid-landing">
          {stats.map((s, i) => (
            <div key={i} className="stat-item animate-fadeInUp" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="stat-item-icon" style={{ background: `${s.color}20`, color: s.color }}>
                {s.icon}
              </div>
              <div className="stat-item-num" style={{ color: s.color }}>
                <CountUp end={s.value} suffix={s.suffix} />
              </div>
              <div className="stat-item-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}