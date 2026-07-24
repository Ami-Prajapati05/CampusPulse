import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../../../hooks/useAuth'
import { toast } from 'react-toastify'
import api from '../../../services/api'
import Avatar from '../../../components/common/Avatar/Avatar'
import './StudentProfile.css'

export default function StudentProfile() {
  const { user, updateUser } = useAuth()
  const [loading, setLoading] = useState(false)
  const [pwLoading, setPwLoading] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '')
  const [activeTab, setActiveTab] = useState('profile')

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || '',
      college: user?.college || '',
      department: user?.department || '',
      year: user?.year || '',
      bio: user?.bio || '',
    }
  })

  const { register: regPw, handleSubmit: handlePwSubmit, reset: resetPw, formState: { errors: pwErrors } } = useForm()

  const onProfileSubmit = async (data) => {
    setLoading(true)
    try {
      const formData = new FormData()
      Object.entries(data).forEach(([k, v]) => formData.append(k, v))
      const avatarInput = document.getElementById('avatar-upload')
      if (avatarInput?.files[0]) formData.append('image', avatarInput.files[0])
      const res = await api.put('/auth/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      updateUser(res.data.data.user)
      toast.success('Profile updated successfully!')
    } catch (err) {
      toast.error(err.message || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  const onPasswordSubmit = async (data) => {
    if (data.newPassword !== data.confirmPassword) { toast.error('Passwords do not match'); return }
    setPwLoading(true)
    try {
      await api.put('/auth/change-password', { currentPassword: data.currentPassword, newPassword: data.newPassword })
      toast.success('Password changed successfully!')
      resetPw()
    } catch (err) {
      toast.error(err.message || 'Failed to change password')
    } finally {
      setPwLoading(false) }
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = ev => setAvatarPreview(ev.target.result)
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="student-profile">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Manage your account information and settings</p>
        </div>
      </div>

      <div className="profile-layout">
        <div className="profile-sidebar-card card">
          <div className="profile-avatar-section">
            <div className="profile-avatar-wrap">
              {avatarPreview ? (
                <img src={avatarPreview} alt={user?.name} className="profile-avatar-img" />
              ) : (
                <Avatar name={user?.name} size={96} />
              )}
              <label htmlFor="avatar-upload" className="profile-avatar-edit">📷</label>
              <input id="avatar-upload" type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: 'none' }} />
            </div>
            <div className="profile-name">{user?.name}</div>
            <div className="profile-email">{user?.email}</div>
            <div className="profile-role-badge">{user?.role}</div>
          </div>
          <div className="profile-quick-info">
            {user?.college && <div className="profile-quick-item"><span>🏫</span><span>{user.college}</span></div>}
            {user?.department && <div className="profile-quick-item"><span>📚</span><span>{user.department}</span></div>}
            {user?.year && <div className="profile-quick-item"><span>📅</span><span>{user.year}</span></div>}
            {user?.phone && <div className="profile-quick-item"><span>📱</span><span>{user.phone}</span></div>}
          </div>
        </div>

        <div className="profile-main">
          <div className="profile-tabs">
            {['profile', 'security'].map(tab => (
              <button key={tab} className={`profile-tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab === 'profile' ? '👤 Profile Info' : '🔒 Security'}
              </button>
            ))}
          </div>

          {activeTab === 'profile' && (
            <div className="card profile-form-card animate-fadeIn">
              <h3 className="profile-form-title">Personal Information</h3>
              <form onSubmit={handleSubmit(onProfileSubmit)} className="profile-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input className={`form-input ${errors.name ? 'input-error' : ''}`}
                      {...register('name', { required: 'Name is required' })} />
                    {errors.name && <span className="form-error">{errors.name.message}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input className="form-input" placeholder="+91 98765 43210" {...register('phone')} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">College</label>
                    <input className="form-input" placeholder="Your college name" {...register('college')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Department</label>
                    <input className="form-input" placeholder="e.g. Computer Science" {...register('department')} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Year of Study</label>
                  <select className="form-input" {...register('year')}>
                    <option value="">Select Year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="PG">Post Graduate</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Bio</label>
                  <textarea className="form-input" rows="3" placeholder="Tell us something about yourself..."
                    {...register('bio')} />
                </div>
                <div className="profile-form-actions">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : '💾 Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card profile-form-card animate-fadeIn">
              <h3 className="profile-form-title">Change Password</h3>
              <form onSubmit={handlePwSubmit(onPasswordSubmit)} className="profile-form">
                <div className="form-group">
                  <label className="form-label">Current Password</label>
                  <input type="password" className={`form-input ${pwErrors.currentPassword ? 'input-error' : ''}`}
                    placeholder="Enter current password"
                    {...regPw('currentPassword', { required: 'Current password is required' })} />
                  {pwErrors.currentPassword && <span className="form-error">{pwErrors.currentPassword.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">New Password</label>
                  <input type="password" className={`form-input ${pwErrors.newPassword ? 'input-error' : ''}`}
                    placeholder="Enter new password"
                    {...regPw('newPassword', { required: 'New password is required', minLength: { value: 6, message: 'Min 6 characters' } })} />
                  {pwErrors.newPassword && <span className="form-error">{pwErrors.newPassword.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm New Password</label>
                  <input type="password" className="form-input" placeholder="Confirm new password"
                    {...regPw('confirmPassword', { required: 'Please confirm password' })} />
                </div>
                <div className="profile-form-actions">
                  <button type="submit" className="btn btn-primary" disabled={pwLoading}>
                    {pwLoading ? 'Changing...' : '🔒 Change Password'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}