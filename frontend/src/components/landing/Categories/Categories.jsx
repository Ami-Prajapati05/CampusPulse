import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../../services/api'
import './Categories.css'

const defaultCategories = [
  { _id: '1', name: 'Technical', icon: '💻', color: '#2563EB', count: 45 },
  { _id: '2', name: 'Cultural', icon: '🎭', color: '#4F46E5', count: 38 },
  { _id: '3', name: 'Sports', icon: '⚽', color: '#22C55E', count: 29 },
  { _id: '4', name: 'Workshop', icon: '🔧', color: '#F59E0B', count: 52 },
  { _id: '5', name: 'Music', icon: '🎵', color: '#EC4899', count: 21 },
  { _id: '6', name: 'Arts', icon: '🎨', color: '#8B5CF6', count: 17 },
  { _id: '7', name: 'Science', icon: '🔬', color: '#06B6D4', count: 33 },
  { _id: '8', name: 'Business', icon: '💼', color: '#EF4444', count: 24 },
]

export default function Categories() {
  const [categories, setCategories] = useState(defaultCategories)

  useEffect(() => {
    api.get('/categories').then(r => {
      if (r.data.data.categories?.length) setCategories(r.data.data.categories)
    }).catch(() => {})
  }, [])

  return (
    <section className="section categories-section">
      <div className="container">
        <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
          <div>
            <span className="section-label">🗂️ Browse by Type</span>
            <h2 className="section-title">Event Categories</h2>
            <p className="section-subtitle">Find events that match your passion</p>
          </div>
        </div>
        <div className="categories-grid">
          {categories.map((cat, i) => (
            <Link
              key={cat._id}
              to={`/events?category=${cat._id}`}
              className="category-item animate-fadeInUp"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="category-icon" style={{ background: `${cat.color}18`, borderColor: `${cat.color}30` }}>
                <span className="category-emoji">{cat.icon}</span>
              </div>
              <span className="category-name">{cat.name}</span>
              {cat.count && <span className="category-count">{cat.count} events</span>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}