import React, { useState, useEffect } from 'react'
import api from '../../../services/api'
import Modal from '../../../components/common/Modal/Modal'
import { toast } from 'react-toastify'
import './ManageCategories.css'

export default function ManageCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', description: '', icon: '🎯', color: '#2563EB' })
  const [saving, setSaving] = useState(false)

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories')
      setCategories(res.data.data.categories || [])
    } catch { toast.error('Failed to load categories') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchCategories() }, [])

  const openCreate = () => { setEditing(null); setForm({ name: '', description: '', icon: '🎯', color: '#2563EB' }); setShowModal(true) }
  const openEdit = (cat) => { setEditing(cat); setForm({ name: cat.name, description: cat.description, icon: cat.icon, color: cat.color }); setShowModal(true) }

  const handleSave = async () => {
    if (!form.name.trim()) { toast.warn('Category name is required'); return }
    setSaving(true)
    try {
      if (editing) {
        await api.put(`/categories/${editing._id}`, form)
        toast.success('Category updated')
      } else {
        await api.post('/categories', form)
        toast.success('Category created')
      }
      fetchCategories()
      setShowModal(false)
    } catch (err) { toast.error(err.message || 'Failed to save') }
    finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return
    try {
      await api.delete(`/categories/${id}`)
      setCategories(prev => prev.filter(c => c._id !== id))
      toast.success('Category deleted')
    } catch { toast.error('Failed to delete') }
  }

  return (
    <div className="manage-categories">
      <div className="page-header">
        <div>
          <h1 className="page-title">Event Categories</h1>
          <p className="page-subtitle">Manage event categories shown to users</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>+ Add Category</button>
      </div>

      <div className="categories-management-grid">
        {loading ? (
          Array.from({length:8}).map((_,i) => <div key={i} className="skeleton" style={{height:100,borderRadius:12}}/>)
        ) : categories.map(cat => (
          <div key={cat._id} className="category-manage-card card">
            <div className="cat-manage-header" style={{ background: `${cat.color}15` }}>
              <span className="cat-manage-icon">{cat.icon}</span>
              <span className="cat-manage-name">{cat.name}</span>
            </div>
            <div className="cat-manage-body">
              <p className="cat-manage-desc">{cat.description || 'No description'}</p>
              <div className="cat-color-preview" style={{ background: cat.color }}></div>
            </div>
            <div className="cat-manage-actions">
              <button className="btn btn-outline btn-sm" onClick={() => openEdit(cat)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cat._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Category' : 'Add Category'} size="sm"
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Category'}</button>
          </>
        }>
        <div className="cat-form">
          <div className="form-group">
            <label className="form-label">Name *</label>
            <input className="form-input" placeholder="e.g. Technical" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <input className="form-input" placeholder="Brief description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Icon (emoji)</label>
              <input className="form-input" placeholder="🎯" value={form.icon} onChange={e => setForm({...form, icon: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Color</label>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                <input type="color" value={form.color} onChange={e => setForm({...form, color: e.target.value})} style={{width:44,height:38,border:'none',cursor:'pointer',borderRadius:6}} />
                <input className="form-input" value={form.color} onChange={e => setForm({...form, color: e.target.value})} />
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}