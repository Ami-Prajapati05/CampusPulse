import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { eventService } from '../../../services/eventService'
import EventCard from '../../events/EventCard/EventCard'
import SkeletonCard from '../../common/SkeletonCard/SkeletonCard'
import './FeaturedEvents.css'

export default function FeaturedEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    eventService.getFeaturedEvents().then(d => { setEvents(d.events || []); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  return (
    <section className="section featured-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-label">⭐ Handpicked</span>
            <h2 className="section-title">Featured Events</h2>
            <p className="section-subtitle">Carefully curated events you don't want to miss</p>
          </div>
          <Link to="/events?featured=true" className="btn btn-outline">View All →</Link>
        </div>
        <div className="featured-grid">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : events.slice(0, 3).map((ev, i) => (
              <div key={ev._id} className="animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
                <EventCard event={ev} />
              </div>
            ))
          }
        </div>
      </div>
    </section>
  )
}
