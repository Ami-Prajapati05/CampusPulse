import React from 'react'
import EventCard from '../EventCard/EventCard'
import SkeletonCard from '../../common/SkeletonCard/SkeletonCard'
import './EventGrid.css'

export default function EventGrid({ events, loading, wishlistedIds = [] }) {
  if (loading) {
    return (
      <div className="event-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} type="event" />
        ))}
      </div>
    )
  }

  if (!events?.length) {
    return (
      <div className="event-grid-empty">
        <div className="empty-state">
          <div className="empty-state-icon">🎯</div>
          <h3 className="empty-state-title">No Events Found</h3>
          <p className="empty-state-text">
            We couldn't find any events matching your criteria. Try adjusting your filters or search terms.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="event-grid">
      {events.map((event, i) => (
        <div key={event._id} className="animate-fadeInUp" style={{ animationDelay: `${i * 0.05}s` }}>
          <EventCard
            event={event}
            wishlisted={wishlistedIds.includes(event._id)}
          />
        </div>
      ))}
    </div>
  )
}