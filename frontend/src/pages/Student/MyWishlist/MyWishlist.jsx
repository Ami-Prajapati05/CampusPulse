import React, { useState, useEffect } from 'react'
import { wishlistService } from '../../../services/wishlistService'
import EventGrid from '../../../components/events/EventGrid/EventGrid'
import { toast } from 'react-toastify'
import './MyWishlist.css'

export default function MyWishlist() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    wishlistService.getWishlist()
      .then(r => setEvents(r.wishlist?.events || []))
      .catch(() => toast.error('Failed to load wishlist'))
      .finally(() => setLoading(false))
  }, [])

  const handleWishlistToggle = (eventId, added) => {
    if (!added) setEvents(prev => prev.filter(e => e._id !== eventId))
  }

  return (
    <div className="my-wishlist">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Wishlist ❤️</h1>
          <p className="page-subtitle">Events you've saved to attend later</p>
        </div>
        <div className="wishlist-count-badge">
          {events.length} saved event{events.length !== 1 ? 's' : ''}
        </div>
      </div>

      {!loading && events.length === 0 ? (
        <div className="empty-state" style={{ minHeight: 400 }}>
          <div className="empty-state-icon">❤️</div>
          <h3 className="empty-state-title">Your wishlist is empty</h3>
          <p className="empty-state-text">Browse events and click the heart icon to save them here</p>
          <a href="/events" className="btn btn-primary">Explore Events</a>
        </div>
      ) : (
        <EventGrid
          events={events}
          loading={loading}
          wishlistedIds={events.map(e => e._id)}
          onWishlistToggle={handleWishlistToggle}
        />
      )}
    </div>
  )
}