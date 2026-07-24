import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios'; 
import { useAuth } from '../../hooks/useAuth';
import { formatDate, formatTime } from '../../utils/dateUtils';
import { formatCurrency } from '../../utils/helpers';
import { toast } from 'react-toastify';
import './EventDetail.css'; 

export default function EventDetail() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const res = await axios.get(`/api/events/${eventId}`);
        setEvent(res.data.event || res.data);
        
        
        if (res.data.ticketTiers && res.data.ticketTiers.length > 0) {
          setSelectedTier(res.data.ticketTiers[0]);
        }
      } catch (err) {
        toast.error('Failed to load event details');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchEventDetails();
  }, [eventId, navigate]);

  if (loading) return <div className="loading-spinner">Loading Event Details...</div>;
  if (!event) return <div className="error-message">Event not found!</div>;

  const handleProceedToCheckout = () => {
    if (!user) {
      toast.info('Please login to book tickets');
      navigate('/login');
      return;
    }
    if (!selectedTier) {
      toast.warning('Please select a ticket tier');
      return;
    }

    navigate(`/checkout/${event._id}`, {
      state: {
        event,
        selectedTier,
        quantity
      }
    });
  };

  return (
    <div className="event-detail-page">
      <div className="event-detail-container">
        
        {/* Left Side: Event Banner & Info */}
        <div className="event-main-content">
          <img 
            src={event.image || `https://picsum.photos/seed/${event._id}/800/400`} 
            alt={event.title} 
            className="event-detail-img" 
          />
          <h1 className="event-detail-title">{event.title}</h1>
          <div className="event-meta-info">
            <span>📅 {formatDate(event.date)}</span>
            <span>🕐 {formatTime(event.time)}</span>
            <span>📍 {event.venue}, {event.city}</span>
          </div>
          <div className="event-description-section">
            <h3>About Event</h3>
            <p>{event.description || event.fullDescription}</p>
          </div>
        </div>

        {/* Right Side: Ticket Booking Widget */}
        <div className="event-sidebar">
          <div className="ticket-booking-card">
            <h3>Select Tickets</h3>
            
            <div className="ticket-tiers-list">
              {event.ticketTiers?.map((tier) => (
                <div 
                  key={tier._id || tier.name} 
                  className={`ticket-tier-item ${selectedTier?.name === tier.name ? 'active' : ''}`}
                  onClick={() => setSelectedTier(tier)}
                >
                  <div className="tier-info">
                    <span className="tier-name">{tier.name}</span>
                    <span className="tier-price">{formatCurrency(tier.price)}</span>
                  </div>
                  <p className="tier-desc">{tier.description || 'Access to the event'}</p>
                </div>
              ))}
            </div>

            {selectedTier && (
              <div className="quantity-selector">
                <span>Quantity:</span>
                <div className="qty-controls">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity <= 1}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)}>+</button>
                </div>
              </div>
            )}

            <button 
              className="btn btn-primary btn-block proceed-btn" 
              onClick={handleProceedToCheckout}
            >
              Book Now - {formatCurrency((selectedTier?.price || 0) * quantity)}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}