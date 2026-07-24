import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { eventService } from '../../../services/eventService'
import { wishlistService } from '../../../services/wishlistService'
import { useAuth } from '../../../hooks/useAuth'
import { formatDate, formatTime, fromNow } from '../../../utils/dateUtils'
import { formatCurrency } from '../../../utils/helpers'
import { toast } from 'react-toastify'
import TicketCard from '../../../components/events/TicketCard/TicketCard'
import Badge from '../../../components/common/Badge/Badge'
import Avatar from '../../../components/common/Avatar/Avatar'
import Loader from '../../../components/common/Loader/Loader'
import './EventDetailPage.css'

export default function EventDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedTier, setSelectedTier] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [wishlisted, setWishlisted] = useState(false)
  const [wishLoading, setWishLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('about')

  useEffect(() => {
    eventService.getEventById(id)
      .then(d => { setEvent(d.event); if (d.event.ticketTiers?.length) setSelectedTier(d.event.ticketTiers[0]) })
      .catch(() => toast.error('Event not found'))
      .finally(() => setLoading(false))
    if (isAuthenticated) {
      wishlistService.getWishlist().then(r => {
        const ids = (r.wishlist?.events || []).map(e => e._id || e)
        setWishlisted(ids.includes(id))
      }).catch(() => {})
    }
  }, [id, isAuthenticated])

  const handleWishlist = async () => {
    if (!isAuthenticated) { toast.info('Please login to save events'); return }
    setWishLoading(true)
    try {
      const res = await wishlistService.toggleWishlist(id)
      setWishlisted(res.data.added)
      toast.success(res.data.added ? 'Added to wishlist!' : 'Removed from wishlist')
    } catch { toast.error('Failed') } finally { setWishLoading(false) }
  }

  const handleBookNow = () => {
    if (!isAuthenticated) { toast.info('Please login to book tickets'); navigate('/login'); return }
    if (user?.role !== 'student') { toast.info('Only students can book tickets'); return }
    if (!selectedTier) { toast.warn('Please select a ticket type'); return }
    navigate(`/checkout/${event._id}`, { state: { event, selectedTier, quantity } })
  }

  if (loading) return <div className="event-detail-loading"><Loader size="lg" text="Loading event..." /></div>
  if (!event) return <div className="event-detail-loading"><h2>Event not found</h2><Link to="/events" className="btn btn-primary">Browse Events</Link></div>

  const spotsLeft = event.totalCapacity - (event.registeredCount || 0)
  const fillPercent = Math.min(100, ((event.registeredCount || 0) / event.totalCapacity) * 100)
  const statusColor = { upcoming: 'primary', ongoing: 'success', completed: 'secondary', cancelled: 'danger' }

  return (
    <div className="event-detail-page">
      <div className="event-detail-hero">
        <img src={event.image || `https://picsum.photos/seed/${event._id}/1200/500`} alt={event.title} className="event-detail-hero-img" />
        <div className="event-detail-hero-overlay">
          <div className="container event-detail-hero-content">
            <Link to="/events" className="event-detail-back">← Back to Events</Link>
            <div className="event-detail-badges">
              <Badge variant={statusColor[event.status] || 'primary'}>{event.status}</Badge>
              {event.isFeatured && <Badge variant="warning">⭐ Featured</Badge>}
              {event.isOnline && <Badge variant="accent">🌐 Online</Badge>}
            </div>
            <h1 className="event-detail-title">{event.title}</h1>
            <div className="event-detail-meta-row">
              <div className="event-detail-organizer">
                <Avatar name={event.organizer?.name} src={event.organizer?.avatar} size={32} />
                <span>by <strong>{event.organizer?.name}</strong></span>
              </div>
              <div className="event-detail-category">
                <span>{event.category?.icon}</span>
                <span>{event.category?.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container event-detail-body">
        <div className="event-detail-main">
          <div className="event-detail-tabs">
            {['about', 'agenda', 'requirements'].map(tab => (
              <button key={tab} className={`event-tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'about' && (
            <div className="event-tab-content animate-fadeIn">
              <div className="event-info-grid">
                <div className="event-info-card">
                  <span className="event-info-icon">📅</span>
                  <div>
                    <div className="event-info-label">Date</div>
                    <div className="event-info-val">{formatDate(event.date)}</div>
                    <div className="event-info-sub">{fromNow(event.date)}</div>
                  </div>
                </div>
                <div className="event-info-card">
                  <span className="event-info-icon">🕐</span>
                  <div>
                    <div className="event-info-label">Time</div>
                    <div className="event-info-val">{formatTime(event.time)}{event.endTime && ` – ${formatTime(event.endTime)}`}</div>
                  </div>
                </div>
                <div className="event-info-card">
                  <span className="event-info-icon">📍</span>
                  <div>
                    <div className="event-info-label">Venue</div>
                    <div className="event-info-val">{event.venue}</div>
                    {event.city && <div className="event-info-sub">{event.city}</div>}
                  </div>
                </div>
                <div className="event-info-card">
                  <span className="event-info-icon">👥</span>
                  <div>
                    <div className="event-info-label">Capacity</div>
                    <div className="event-info-val">{event.registeredCount || 0} / {event.totalCapacity}</div>
                    <div className="event-info-sub">{spotsLeft} spots left</div>
                  </div>
                </div>
              </div>

              <div className="event-capacity-bar">
                <div className="capacity-bar-fill" style={{ width: `${fillPercent}%`, background: fillPercent > 80 ? 'var(--danger)' : 'var(--primary)' }}></div>
              </div>

              <div className="event-description">
                <h3>About This Event</h3>
                <p>{event.description}</p>
              </div>

              {event.tags?.length > 0 && (
                <div className="event-tags">
                  {event.tags.map((tag, i) => (
                    <span key={i} className="event-tag">#{tag}</span>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'agenda' && (
            <div className="event-tab-content animate-fadeIn">
              <h3>Event Agenda</h3>
              {event.agenda ? (
                <p className="event-detail-text">{event.agenda}</p>
              ) : (
                <p className="event-no-content">No agenda provided yet.</p>
              )}
            </div>
          )}

          {activeTab === 'requirements' && (
            <div className="event-tab-content animate-fadeIn">
              <h3>Requirements</h3>
              {event.requirements ? (
                <p className="event-detail-text">{event.requirements}</p>
              ) : (
                <p className="event-no-content">No specific requirements.</p>
              )}
              {event.certificateEnabled && (
                <div className="event-cert-notice">
                  🏆 Attendance certificate will be issued for this event
                </div>
              )}
            </div>
          )}
        </div>

        <div className="event-detail-sidebar">
          <div className="event-booking-card card">
            <div className="booking-card-header">
              <h3>Book Tickets</h3>
              <button className={`wishlist-toggle ${wishlisted ? 'wishlisted' : ''}`} onClick={handleWishlist} disabled={wishLoading}>
                {wishlisted ? '❤️' : '🤍'} {wishlisted ? 'Saved' : 'Save'}
              </button>
            </div>

            <div className="ticket-tiers-list">
              {event.ticketTiers?.map((tier, i) => (
                <TicketCard key={i} tier={tier} selected={selectedTier?.name === tier.name} onSelect={setSelectedTier} />
              ))}
            </div>

            {selectedTier && (
              <div className="booking-summary">
                <div className="booking-summary-row">
                  <span>Ticket ({selectedTier.name})</span>
                  <span>{formatCurrency(selectedTier.price)}</span>
                </div>
                <div className="booking-summary-row">
                  <span>Quantity</span>
                  <div className="quantity-selector">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(Math.min(5, quantity + 1))}>+</button>
                  </div>
                </div>
                <div className="divider"></div>
                <div className="booking-summary-row booking-total">
                  <span>Total</span>
                  <span>{formatCurrency(selectedTier.price * quantity)}</span>
                </div>
              </div>
            )}

            <button
              className="btn btn-primary btn-lg"
              style={{ width: '100%' }}
              onClick={handleBookNow}
              disabled={!selectedTier || spotsLeft <= 0}
            >
              {spotsLeft <= 0 ? 'Sold Out' : selectedTier?.price === 0 ? '🎫 Register Free' : '🎫 Book Now'}
            </button>

            {event.isOnline && event.onlineLink && (
              <a href={event.onlineLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ width: '100%', marginTop: 8 }}>
                🌐 Join Online
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}