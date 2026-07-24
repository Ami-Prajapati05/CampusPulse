import React from 'react'
import './FilterPanel.css'

export default function FilterPanel({ filters, onChange, categories = [] }) {
  return (
    <div className="filter-panel">
      <div className="filter-group">
        <label className="filter-label">Category</label>
        <select className="filter-select" value={filters.category} onChange={e => onChange({ ...filters, category: e.target.value })}>
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat._id} value={cat._id}>{cat.icon} {cat.name}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Status</label>
        <select className="filter-select" value={filters.status} onChange={e => onChange({ ...filters, status: e.target.value })}>
          <option value="">All Status</option>
          <option value="upcoming">Upcoming</option>
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">City</label>
        <input
          type="text"
          className="filter-input"
          placeholder="Filter by city"
          value={filters.city}
          onChange={e => onChange({ ...filters, city: e.target.value })}
        />
      </div>

      <button
        className="filter-clear-btn"
        onClick={() => onChange({ category: '', status: '', city: '' })}
      >
        Clear Filters
      </button>
    </div>
  )
}