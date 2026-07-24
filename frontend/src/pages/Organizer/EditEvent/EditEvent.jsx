import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { eventService } from '../../../services/eventService'
import EventForm from '../../../components/events/EventForm/EventForm'
import { toast } from 'react-toastify'
import Loader from '../../../components/common/Loader/Loader'
import './EditEvent.css'

export default function EditEvent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    eventService.getEventById(id)
      .then(d => setEvent(d.event))
      .catch(() => { toast.error('Event not found'); navigate('/organizer/dashboard') })
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async (formData) => {
    setSaving(true)
    try {
      await eventService.updateEvent(id, formData)
      toast.success('Event updated successfully!')
      navigate('/organizer/dashboard')
    } catch (err) {
      toast.error(err.message || 'Failed to update event')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div style={{padding:60}}><Loader size="lg" text="Loading event..." /></div>

  return (
    <div className="edit-event">
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Event</h1>
          <p className="page-subtitle">Update your event details</p>
        </div>
      </div>
      {event && <EventForm defaultValues={{
        ...event,
        category: event.category?._id || event.category,
        tags: event.tags?.join(', ') || '',
        ticketTiers: event.ticketTiers || [],
      }} onSubmit={handleSubmit} loading={saving} />}
    </div>
  )
}