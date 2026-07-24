import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../../../hooks/useAuth'
import { toast } from 'react-toastify'
import './Register.css'

export default function Register() {
  const { register: registerUser } = useAuth()
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [role, setRole] = useState('student')

  const { register, handleSubmit, watch, formState: { errors } } = useForm({ defaultValues: { role: 'student' } })

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    setLoading(true)
    try {
      await registerUser({ ...data, role })
    } catch (err) {
      toast.error(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page animate-fadeIn">
      <div className="auth-page-header">
        <h1 className="auth-page-title">Create Account</h1>
        <p className="auth-page-subtitle">Join thousands of students on CampusPulse</p>
      </div>

      <div className="role-selector">
        <p className="demo-label">I am a:</p>
        <div className="role-btns">
          {[
            { value: 'student', icon: '👨‍🎓', label: 'Student' },
            { value: 'organizer', icon: '🎪', label: 'Organizer' },
          ].map(r => (
            <button
              key={r.value}
              type="button"
              className={`role-btn ${role === r.value ? 'role-btn-active' : ''}`}
              onClick={() => setRole(r.value)}
            >
              <span className="role-btn-icon">{r.icon}</span>
              <span>{r.label}</span>
            </button>
          ))}
        </div>
      </div>

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label className="form-label">Full Name <span className="input-required">*</span></label>
          <div className="input-icon-wrap">
            <span className="input-prefix-icon">👤</span>
            <input
              type="text"
              className={`form-input input-with-icon ${errors.name ? 'input-error' : ''}`}
              placeholder="Your full name"
              {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Min 2 characters' } })}
            />
          </div>
          {errors.name && <span className="form-error">{errors.name.message}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Email Address <span className="input-required">*</span></label>
          <div className="input-icon-wrap">
            <span className="input-prefix-icon">📧</span>
            <input
              type="email"
              className={`form-input input-with-icon ${errors.email ? 'input-error' : ''}`}
              placeholder="you@college.edu"
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' }
              })}
            />
          </div>
          {errors.email && <span className="form-error">{errors.email.message}</span>}
        </div>

        {role === 'student' && (
          <div className="register-row">
            <div className="form-group">
              <label className="form-label">College</label>
              <input className="form-input" placeholder="College name" {...register('college')} />
            </div>
            <div className="form-group">
              <label className="form-label">Year</label>
              <select className="form-input" {...register('year')}>
                <option value="">Select Year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="PG">PG</option>
              </select>
            </div>
          </div>
        )}

        {role === 'student' && (
          <div className="form-group">
            <label className="form-label">Department</label>
            <input className="form-input" placeholder="e.g. Computer Science" {...register('department')} />
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Password <span className="input-required">*</span></label>
          <div className="input-icon-wrap">
            <span className="input-prefix-icon">🔒</span>
            <input
              type={showPass ? 'text' : 'password'}
              className={`form-input input-with-icon input-with-suffix ${errors.password ? 'input-error' : ''}`}
              placeholder="Min. 6 characters"
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
            />
            <button type="button" className="input-suffix-btn" onClick={() => setShowPass(!showPass)}>
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>
          {errors.password && <span className="form-error">{errors.password.message}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Confirm Password <span className="input-required">*</span></label>
          <div className="input-icon-wrap">
            <span className="input-prefix-icon">🔒</span>
            <input
              type={showPass ? 'text' : 'password'}
              className={`form-input input-with-icon ${errors.confirmPassword ? 'input-error' : ''}`}
              placeholder="Repeat your password"
              {...register('confirmPassword', { required: 'Please confirm password' })}
            />
          </div>
          {errors.confirmPassword && <span className="form-error">{errors.confirmPassword.message}</span>}
        </div>

        <p className="register-terms">
          By creating an account, you agree to our{' '}
          <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </p>

        <button type="submit" className="btn btn-primary btn-lg auth-submit-btn" disabled={loading}>
          {loading ? (
            <span className="auth-loading">
              <span className="auth-spinner"></span>
              Creating account...
            </span>
          ) : '🎉 Create Account'}
        </button>
      </form>

      <div className="auth-divider">
        <span>Already have an account?</span>
      </div>

      <Link to="/login" className="btn btn-ghost btn-lg auth-switch-btn">
        Sign in instead →
      </Link>
    </div>
  )
}