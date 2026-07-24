import React, { useState, useEffect } from 'react'
import { eventService } from '../../../services/eventService'
import { formatDate } from '../../../utils/dateUtils'
import { getStatusColor } from '../../../utils/helpers'
import Badge from '../../../components/common/Badge/Badge'
import SearchBar from '../../../components/common/SearchBar/SearchBar'
import Pagination from '../../../components/common/Pagination/Pagination'
import { useDebounce } from '../../../hooks/useDebounce'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'
import './ManageEvents.css'

export default function ManageEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [total, setTotal] = useState(0)
  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    fetchEvents()
  }, [debouncedSearch, page])

  const fetchEvents = async () => {
    setLoading(true)
    try {
      const res = await eventService.getEvents({ search: debouncedSearch, page, limit: 15 })
      setEvents(res.events || [])
      setTotal(res.total || 0)
      setPages(res.pages || 1)
    } catch { toast.error('Failed to load events') }
    finally { setLoading(false) }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event? This action cannot be undone.')) return
    try {
      await eventService.deleteEvent(id)
      setEvents(prev => prev.filter(e => e._id !== id))
      toast.success('Event deleted')
    } catch { toast.error('Failed to delete event') }
  }

  return (
    <div className="manage-events">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manage Events</h1>
          <p className="page-subtitle">{total} total events on the platform</p>
        </div>
        <SearchBar value={search} onChange={setSearch} onClear={() => setSearch('')} placeholder="Search events..." />
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr><th>Event</th><th>Organizer</th><th>Date</th><th>Capacity</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{textAlign:'center',padding:48}}>Loading...</td></tr>
            ) : events.length === 0 ? (
              <tr><td colSpan={6} style={{textAlign:'center',padding:48,color:'var(--text-secondary)'}}>No events found</td></tr>
            ) : events.map(ev => (
              <tr key={ev._id}>
                <td>
                  <div className="booking-event-name">
                    <img src={ev.image||`https://picsum.photos/seed/${ev._id}/40/40`} alt="" className="booking-event-thumb"/>
                    <div>
                      <div style={{fontWeight:600,fontSize:13}}>{ev.title}</div>
                      <div style={{fontSize:12,color:'var(--text-secondary)'}}>{ev.category?.icon} {ev.category?.name}</div>
                    </div>
                  </div>
                </td>
                <td>{ev.organizer?.name || '—'}</td>
                <td>{formatDate(ev.date)}</td>
                <td>{ev.registeredCount||0}/{ev.totalCapacity}</td>
                <td><Badge variant={getStatusColor(ev.status)}>{ev.status}</Badge></td>
                <td>
                  <div className="table-actions">
                    <Link to={`/events/${ev._id}`} className="btn btn-ghost btn-sm">View</Link>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(ev._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination page={page} pages={pages} onPageChange={setPage} />
    </div>
  )
}