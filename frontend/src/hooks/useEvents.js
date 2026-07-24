import { useState, useEffect } from 'react'
import { eventService } from '../services/eventService'

export function useEvents(params = {}) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const res = await eventService.getEvents(params)
        setEvents(res.events)
        setTotal(res.total)
        setPages(res.pages)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [JSON.stringify(params)])

  return { events, loading, error, total, pages }
}