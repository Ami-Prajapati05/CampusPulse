import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { eventService } from '../../../services/eventService'
import EventCard from '../../events/EventCard/EventCard'
import SkeletonCard from '../../common/SkeletonCard/SkeletonCard'
import Pagination from '../../common/Pagination/Pagination'
import './UpcomingEvents.css'

export default function UpcomingEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    eventService.getEvents({ status: 'upcoming', limit: 6 }).then(d => {
      setEvents(d.events || [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <section className="section upcoming-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-label">🗓️ Coming Soon</span>
            <h2 className="section-title">Upcoming Events</h2>
            <p className="section-subtitle">Reserve your spot before they fill up</p>
          </div>
          <Link to="/events?status=upcoming" className="btn btn-outline">Browse All →</Link>
        </div>
        <div className="upcoming-grid">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : events.map((ev, i) => (
              <div key={ev._id} className="animate-fadeInUp" style={{ animationDelay: `${i * 0.07}s` }}>
                <EventCard event={ev} />
              </div>
            ))
          }
        </div>
        {!loading && events.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">🗓️</div>
            <h3 className="empty-state-title">No Upcoming Events</h3>
            <p className="empty-state-text">Check back soon for new events!</p>
          </div>
        )}
      </div>
    </section>
  )
}