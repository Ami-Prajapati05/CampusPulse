import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { eventService } from '../../../services/eventService'
import EventForm from '../../../components/events/EventForm/EventForm'
import { toast } from 'react-toastify'
import './CreateEvent.css'

export default function CreateEvent() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (formData) => {
    setLoading(true)
    try {
      await eventService.createEvent(formData)
      toast.success('Event created successfully!')
      navigate('/organizer/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to create event')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-event">
      <div className="page-header">
        <div>
          <h1 className="page-title">Create New Event</h1>
          <p className="page-subtitle">Fill in the details to publish your event</p>
        </div>
      </div>
      {/* Make sure the EventForm component returns a FormData object before submission */}     
      <EventForm onSubmit={handleSubmit} loading={loading} />
    </div>
  )
}