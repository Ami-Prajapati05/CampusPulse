import React, { useEffect, useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import api from '../../../services/api'
import './EventForm.css'

export default function EventForm({ defaultValues, onSubmit, loading }) {
  const [categories, setCategories] = useState([])
  const [imagePreview, setImagePreview] = useState(defaultValues?.image || '')
  const [selectedFile, setSelectedFile] = useState(null) 

  const { register, control, watch, formState: { errors } } = useForm({
    defaultValues: defaultValues || {
      title: '', description: '', shortDescription: '', category: '',
      date: '', time: '', endTime: '', venue: '', address: '', city: '',
      isOnline: false, totalCapacity: 100, requirements: '', agenda: '',
      isFeatured: false, certificateEnabled: false,
      ticketTiers: [{ name: 'General', price: 0, totalSeats: 100, description: '' }],
      tags: ''
    }
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'ticketTiers' })

 useEffect(() => {
  api.get('/categories')
    .then(r => {
      console.log("Categories Data:", r.data); // 🟢 Check karein yahan kya print ho raha hai
      setCategories(r.data.data.categories || []); // Agar data.data.categories nahi mila to empty array
    })
    .catch(err => {
      console.error("Error fetching categories:", err);
    })
}, [])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = (ev) => setImagePreview(ev.target.result)
      reader.readAsDataURL(file)
    }
  }

  const handleFormSubmitDirect = (e) => {
    e.preventDefault();
    const data = watch(); 
    const formData = new FormData()
    const fieldsList = ['title','description','shortDescription','category','date','time','endTime','venue','address','city','isOnline','onlineLink','totalCapacity','requirements','agenda','isFeatured','certificateEnabled']
    
    fieldsList.forEach(f => { 
      if (data[f] !== undefined) formData.append(f, data[f]) 
    })
    
    if (data.ticketTiers) formData.append('ticketTiers', JSON.stringify(data.ticketTiers))
    if (data.tags) formData.append('tags', JSON.stringify(data.tags.split(',').map(t => t.trim()).filter(Boolean)))
    
    if (selectedFile) {
      formData.append('image', selectedFile);
    }
    
    onSubmit(formData)
  }

  return (
    <form className="event-form" onSubmit={handleFormSubmitDirect}>
      <div className="event-form-section">
        <h3 className="event-form-section-title">Basic Information</h3>
        <div className="form-group">
          <label className="form-label">Event Title <span className="input-required">*</span></label>
          <input className={`form-input ${errors.title ? 'input-error' : ''}`} placeholder="Enter a compelling event title" required {...register('title', { required: true })} />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Category <span className="input-required">*</span></label>
           <select className="form-input" required {...register('category', { required: true })}>
  <option value="">Select category</option>
  <option value="Technology">💻 Technology & Coding</option>
  <option value="Workshop">🧠 Workshops & Seminars</option>
  <option value="Cultural">🎉 Cultural & Festivals</option>
  <option value="Sports">⚽ Sports & Gaming</option>
  <option value="Management">💼 Management & Business</option>
  <option value="Other">✨ Other Events</option>
</select>
          </div>
          <div className="form-group">
            <label className="form-label">Total Capacity <span className="input-required">*</span></label>
            <input type="number" className="form-input" min="1" placeholder="100" required {...register('totalCapacity', { required: true, min: 1 })} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Short Description</label>
          <input className="form-input" placeholder="Brief one-line description" {...register('shortDescription')} />
        </div>
        <div className="form-group">
          <label className="form-label">Full Description <span className="input-required">*</span></label>
          <textarea className="form-input event-textarea" rows="5" placeholder="Describe your event in detail..." required {...register('description', { required: true })} />
        </div>
      </div>

      <div className="event-form-section">
        <h3 className="event-form-section-title">Date & Time</h3>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Start Date <span className="input-required">*</span></label>
            <input type="date" className="form-input" required {...register('date', { required: true })} />
          </div>
          <div className="form-group">
            <label className="form-label">End Date</label>
            <input type="date" className="form-input" {...register('endDate')} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Start Time <span className="input-required">*</span></label>
            <input type="time" className="form-input" required {...register('time', { required: true })} />
          </div>
          <div className="form-group">
            <label className="form-label">End Time</label>
            <input type="time" className="form-input" {...register('endTime')} />
          </div>
        </div>
      </div>

      <div className="event-form-section">
        <h3 className="event-form-section-title">Location</h3>
        <div className="event-form-online">
          <label className="event-toggle-label">
            <input type="checkbox" className="event-toggle-check" {...register('isOnline')} />
            <span className="event-toggle-custom"></span> Online Event
          </label>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Venue <span className="input-required">*</span></label>
            <input className="form-input" placeholder="Venue name or 'Online'" required {...register('venue', { required: true })} />
          </div>
          <div className="form-group">
            <label className="form-label">City</label>
            <input className="form-input" placeholder="City" {...register('city')} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Full Address</label>
          <input className="form-input" placeholder="Full address" {...register('address')} />
        </div>
        {watch('isOnline') && (
          <div className="form-group">
            <label className="form-label">Online Link</label>
            <input className="form-input" type="url" placeholder="https://meet.google.com/..." {...register('onlineLink')} />
          </div>
        )}
      </div>

      <div className="event-form-section">
        <h3 className="event-form-section-title">Event Image</h3>
        <div className="event-image-upload">
          {imagePreview && (
            <div className="event-image-preview">
              <img src={imagePreview} alt="Preview" />
            </div>
          )}
          <label className="event-image-label" htmlFor="event-image-input">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            <span>Click to upload image</span>
            <span className="event-image-hint">PNG, JPG, WEBP up to 5MB</span>
            <input id="event-image-input" type="file" accept="image/*" onChange={handleImageChange} className="event-image-input" />
          </label>
        </div>
      </div>

      <div className="event-form-section">
        <div className="event-form-section-header">
          <h3 className="event-form-section-title">Ticket Tiers</h3>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => append({ name: '', price: 0, totalSeats: 50, description: '' })}>+ Add Tier</button>
        </div>
        {fields.map((field, index) => (
          <div key={field.id} className="ticket-tier-row">
            <div className="form-row">
              <div className="form-group"><label className="form-label">Tier Name</label><input className="form-input" {...register(`ticketTiers.${index}.name`)} /></div>
              <div className="form-group"><label className="form-label">Price (₹)</label><input type="number" min="0" className="form-input" {...register(`ticketTiers.${index}.price`)} /></div>
              <div className="form-group"><label className="form-label">Total Seats</label><input type="number" min="1" className="form-input" {...register(`ticketTiers.${index}.totalSeats`)} /></div>
              {fields.length > 1 && <button type="button" className="tier-remove-btn" onClick={() => remove(index)}>🗑️</button>}
            </div>
          </div>
        ))}
      </div>

      <div className="event-form-actions">
        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
          {loading ? 'Saving...' : defaultValues ? 'Update Event' : 'Create Event'}
        </button>
      </div>
    </form>
  )
}