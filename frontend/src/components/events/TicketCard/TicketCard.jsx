import React from 'react'
import { formatCurrency } from '../../../utils/helpers'
import './TicketCard.css'

export default function TicketCard({ tier, selected, onSelect }) {
  const spotsLeft = tier.totalSeats - (tier.bookedSeats || 0)
  const isSoldOut = spotsLeft <= 0
  const isAlmostFull = spotsLeft > 0 && spotsLeft <= 5

  return (
    <div
      className={`ticket-card ${selected ? 'ticket-selected' : ''} ${isSoldOut ? 'ticket-soldout' : ''}`}
      onClick={() => !isSoldOut && onSelect(tier)}
    >
      <div className="ticket-card-left">
        <div className="ticket-selector">
          <div className={`ticket-radio ${selected ? 'ticket-radio-active' : ''}`}></div>
        </div>
        <div className="ticket-info">
          <h4 className="ticket-name">{tier.name}</h4>
          {tier.description && <p className="ticket-desc">{tier.description}</p>}
          <div className="ticket-seats">
            {isSoldOut ? (
              <span className="ticket-sold">Sold Out</span>
            ) : isAlmostFull ? (
              <span className="ticket-almost">Only {spotsLeft} left!</span>
            ) : (
              <span className="ticket-avail">{spotsLeft} seats available</span>
            )}
          </div>
        </div>
      </div>
      <div className="ticket-price">
        <span className="ticket-price-val">{formatCurrency(tier.price)}</span>
        <span className="ticket-price-label">per ticket</span>
      </div>
    </div>
  )
}