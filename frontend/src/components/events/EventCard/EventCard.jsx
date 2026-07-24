import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatDate, formatTime } from '../../../utils/dateUtils'
import { formatCurrency, truncate } from '../../../utils/helpers'
import { wishlistService } from '../../../services/wishlistService'
import { useAuth } from '../../../hooks/useAuth'
import { toast } from 'react-toastify'
import Badge from '../../common/Badge/Badge'
import Avatar from '../../common/Avatar/Avatar'
import './EventCard.css'

export default function EventCard({ event, wishlisted = false, onWishlistToggle }) {
  const [liked, setLiked] = useState(wishlisted)
  const [likeLoading, setLikeLoading] = useState(false)
  const { isAuthenticated } = useAuth()

  const handleWishlist = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) { toast.info('Please login to save events'); return }
    setLikeLoading(true)
    try {
      const res = await wishlistService.toggleWishlist(event._id)
      setLiked(res.data.added)
      if (onWishlistToggle) onWishlistToggle(event._id, res.data.added)
    } catch {
      toast.error('Failed to update wishlist')
    } finally {
      setLikeLoading(false)
    }
  }

  const spotsLeft = event.totalCapacity - (event.registeredCount || 0)
  const isFull = spotsLeft <= 0
  const isAlmostFull = spotsLeft > 0 && spotsLeft <= 10
  const lowestPrice = event.ticketTiers?.length
    ? Math.min(...event.ticketTiers.map(t => t.price))
    : 0

  const statusColor = {
    upcoming: 'primary', ongoing: 'success', completed: 'secondary', cancelled: 'danger'
  }

  return (
    <Link to={`/events/${event._id}`} className="event-card hover-lift">
      <div className="event-card-image-wrap">
        <img
        src={event.image} 
        alt={event.title}
        className="event-card-image"
        loading="lazy"
        onError={(e) => {
        e.target.src = '/path-to-your-local-default-image.jpg'; 
        }}
        />
        <div className="event-card-overlay">
          <button
            className={`event-wishlist-btn ${liked ? 'event-wishlist-active' : ''}`}
            onClick={handleWishlist}
            disabled={likeLoading}
            aria-label="Add to wishlist"
          >
            {liked ? '❤️' : '🤍'}
          </button>
        </div>
        {event.isFeatured && (
          <div className="event-featured-badge">⭐ Featured</div>
        )}
        <div className="event-status-badge">
          <Badge variant={statusColor[event.status] || 'primary'}>
            {event.status}
          </Badge>
        </div>
      </div>

      <div className="event-card-body">
        <div className="event-card-category">
          <span className="event-cat-icon">{event.category?.icon}</span>
          <span className="event-cat-name">{event.category?.name}</span>
        </div>

        <h3 className="event-card-title">{truncate(event.title, 60)}</h3>

        <div className="event-card-meta">
          <div className="event-meta-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="event-meta-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <span>{formatTime(event.time)}</span>
          </div>
          <div className="event-meta-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>{truncate(event.venue, 24)}</span>
          </div>
        </div>

        <div className="event-card-footer">
          <div className="event-card-organizer">
            <Avatar name={event.organizer?.name} src={event.organizer?.avatar} size={24} />
            <span>{event.organizer?.name}</span>
          </div>
          <div className="event-card-right">
            {isFull ? (
              <span className="event-full-tag">Sold Out</span>
            ) : isAlmostFull ? (
              <span className="event-almost-tag">Almost Full</span>
            ) : null}
            <div className="event-price">
              {formatCurrency(lowestPrice)}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}