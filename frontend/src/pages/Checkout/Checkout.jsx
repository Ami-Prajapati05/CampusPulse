import React, { useState } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { bookingService } from '../../services/bookingService'
import { paymentService } from '../../services/paymentService'
import { useAuth } from '../../hooks/useAuth'
import { formatDate, formatTime } from '../../utils/dateUtils'
import { formatCurrency } from '../../utils/helpers'
import { toast } from 'react-toastify'
import api from '../../services/api'; 
import './Checkout.css'

export default function Checkout() {
  const { eventId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const { event, selectedTier, quantity = 1 } = location.state || {}

  if (!event || !selectedTier) {
    navigate(`/events/${eventId}`)
    return null
  }

  const totalAmount = selectedTier.price * quantity

  const handleFreeBooking = async () => {
    setLoading(true)
    try {
      const res = await bookingService.createBooking({
        eventId: event._id,
        ticketTier: selectedTier.name,
        quantity,
      })
      toast.success('Booking confirmed!')
      navigate('/payment/success', { state: { booking: res.booking, event } })
    } catch (err) {
      toast.error(err.message || 'Booking failed')
    } finally {
      setLoading(false)
    }
  }

  // UPDATED HANDLER FOR REAL RAZORPAY INTEGRATION
  const handlePaidBooking = async () => {
    setLoading(true)
    try {
      // 1. Backend se Order ID mangwayein
      const { data: orderData } = await api.post('/bookings/create-order', { 
        amount: totalAmount,
        eventId: event._id,
        ticketTier: selectedTier.name,
        quantity 
      });
      
      // 2. Razorpay Options Setup
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: "INR",
        order_id: orderData.id, 
        handler: async (response) => {
          try {
            // 3. Payment verify karein
            const verifyRes = await api.post('/bookings/verify-payment', {
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              bookingId: orderData.bookingId
            });
            
            toast.success('💳 Payment Successful!');
            navigate('/payment/success', { state: { booking: verifyRes.data.booking, event } });
          } catch (err) {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email
        }
      };
      
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment failed", err);
      toast.error(err.response?.data?.message || 'Payment initiation failed');
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-header">
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)}>← Back</button>
          <h1 className="checkout-title">Complete Booking</h1>
        </div>

        <div className="checkout-body">
          <div className="checkout-main">
            <div className="checkout-section card">
              <h3 className="checkout-section-title">Order Summary</h3>
              <div className="checkout-event-info">
                <img src={event.image || `https://picsum.photos/seed/${event._id}/200/120`} alt={event.title} className="checkout-event-img" />
                <div className="checkout-event-details">
                  <h4>{event.title}</h4>
                  <p>📅 {formatDate(event.date)}</p>
                  <p>🕐 {formatTime(event.time)}</p>
                  <p>📍 {event.venue}</p>
                </div>
              </div>
              <div className="checkout-divider"></div>
              <div className="checkout-line-items">
                <div className="checkout-line">
                  <span>{selectedTier.name} × {quantity}</span>
                  <span>{formatCurrency(selectedTier.price * quantity)}</span>
                </div>
                <div className="checkout-line">
                  <span>Platform Fee</span>
                  <span>Free</span>
                </div>
                <div className="checkout-divider"></div>
                <div className="checkout-line checkout-total">
                  <span>Total Amount</span>
                  <span>{formatCurrency(totalAmount)}</span>
                </div>
              </div>
            </div>

            <div className="checkout-section card">
              <h3 className="checkout-section-title">Attendee Details</h3>
              <div className="checkout-attendee-info">
                <div className="checkout-attendee-row"><span>Name</span><strong>{user?.name}</strong></div>
                <div className="checkout-attendee-row"><span>Email</span><strong>{user?.email}</strong></div>
                <div className="checkout-attendee-row"><span>College</span><strong>{user?.college || 'Not set'}</strong></div>
              </div>
            </div>
          </div>

          <div className="checkout-sidebar">
            <div className="checkout-payment-card card">
              <h3 className="checkout-section-title">Payment</h3>
              <div className="checkout-amount-display">
                <span className="checkout-amount-label">Amount to Pay</span>
                <span className="checkout-amount-value">{formatCurrency(totalAmount)}</span>
              </div>
              {totalAmount === 0 ? (
                <div className="checkout-free-notice">
                  <span>🎉</span>
                  <p>This is a free event! No payment required.</p>
                </div>
              ) : (
                <div className="checkout-payment-methods">
                  <p className="checkout-payment-label">Secure payment via</p>
                  <div className="checkout-payment-icons">
                    <span>💳 UPI</span>
                    <span>🏦 Net Banking</span>
                    <span>💰 Cards</span>
                    <span>👛 Wallets</span>
                  </div>
                </div>
              )}
              <button
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
                onClick={totalAmount === 0 ? handleFreeBooking : handlePaidBooking}
                disabled={loading}
              >
                {loading ? 'Processing...' : totalAmount === 0 ? '🎫 Confirm Booking' : `💳 Pay ${formatCurrency(totalAmount)}`}
              </button>
              <p className="checkout-secure-note">🔒 100% Secure & Encrypted</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}