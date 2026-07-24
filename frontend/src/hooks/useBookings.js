import { useState, useEffect } from 'react'
import { bookingService } from '../services/bookingService'

export function useBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchBookings = async () => {
    setLoading(true)
    try {
      const res = await bookingService.getMyBookings()
      setBookings(res.bookings)
    } catch {} finally { setLoading(false) }
  }

  useEffect(() => { fetchBookings() }, [])

  return { bookings, loading, refetch: fetchBookings }
}