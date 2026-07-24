import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { eventService } from '../../../services/eventService'
import { wishlistService } from '../../../services/wishlistService'
import { useAuth } from '../../../hooks/useAuth'
import { useDebounce } from '../../../hooks/useDebounce'
import SearchBar from '../../../components/common/SearchBar/SearchBar'
import FilterPanel from '../../../components/common/FilterPanel/FilterPanel'
import EventGrid from '../../../components/events/EventGrid/EventGrid'
import Pagination from '../../../components/common/Pagination/Pagination'
import api from '../../../services/api'
import './EventsPage.css'

export default function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    status: searchParams.get('status') || '',
    city: '',
  })
  const [categories, setCategories] = useState([])
  const [wishlistedIds, setWishlistedIds] = useState([])
  const { isAuthenticated } = useAuth()
  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    api.get('/categories').then(r => setCategories(r.data.data.categories || [])).catch(() => {})
    if (isAuthenticated) {
      wishlistService.getWishlist().then(r => {
        setWishlistedIds((r.wishlist?.events || []).map(e => e._id || e))
      }).catch(() => {})
    }
  }, [isAuthenticated])

  useEffect(() => {
    fetchEvents()
  }, [debouncedSearch, filters, page])

  const fetchEvents = async () => {
    setLoading(true)
    try {
      const params = { page, limit: 12, search: debouncedSearch, ...filters }
      Object.keys(params).forEach(k => { if (!params[k]) delete params[k] })
      const data = await eventService.getEvents(params)
      setEvents(data.events || [])
      setTotal(data.total || 0)
      setPages(data.pages || 1)
    } catch {
      setEvents([])
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    setPage(1)
  }

  const handleSearch = (val) => {
    setSearch(val)
    setPage(1)
  }

  return (
    <div className="events-page">
      <div className="events-page-hero">
        <div className="container">
          <h1 className="events-page-title">Discover Events</h1>
          <p className="events-page-subtitle">Find and book the best campus events near you</p>
          <SearchBar value={search} onChange={handleSearch} onClear={() => handleSearch('')} placeholder="Search events, categories, venues..." />
        </div>
      </div>

      <div className="container">
        <div className="events-page-body">
          <div className="events-toolbar">
            <FilterPanel filters={filters} onChange={handleFilterChange} categories={categories} />
            <div className="events-count">
              {!loading && (
                <span>{total} event{total !== 1 ? 's' : ''} found</span>
              )}
            </div>
          </div>

          <EventGrid events={events} loading={loading} wishlistedIds={wishlistedIds} />

          <Pagination page={page} pages={pages} onPageChange={setPage} />
        </div>
      </div>
    </div>
  )
}