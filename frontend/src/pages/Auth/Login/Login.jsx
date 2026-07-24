import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../../../hooks/useAuth'
import { toast } from 'react-toastify'
import './Login.css'

export default function Login() {
  const { login } = useAuth()
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await login(data.email, data.password)
    } catch (err) {
      toast.error(err.message || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = (role) => {
    const demos = {
      student: { email: 'student@demo.com', password: 'demo1234' },
      organizer: { email: 'organizer@demo.com', password: 'demo1234' },
      admin: { email: 'admin@demo.com', password: 'demo1234' },
    }
    const d = demos[role]
    document.getElementById('login-email').value = d.email
    document.getElementById('login-password').value = d.password
  }

  return (
    <div className="auth-page animate-fadeIn">
      <div className="auth-page-header">
        <h1 className="auth-page-title">Welcome back</h1>
        <p className="auth-page-subtitle">Sign in to your CampusPulse account</p>
      </div>

      <div className="demo-accounts">
        <p className="demo-label">Try a demo account:</p>
        <div className="demo-btns">
          <button type="button" className="demo-btn" onClick={() => fillDemo('student')}>👨‍🎓 Student</button>
          <button type="button" className="demo-btn" onClick={() => fillDemo('organizer')}>🎪 Organizer</button>
          <button type="button" className="demo-btn" onClick={() => fillDemo('admin')}>⚙️ Admin</button>
        </div>
      </div>

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div className="input-icon-wrap">
            <span className="input-prefix-icon">📧</span>
            <input
              id="login-email"
              type="email"
              className={`form-input input-with-icon ${errors.email ? 'input-error' : ''}`}
              placeholder="you@college.edu"
              {...register('email', { required: 'Email is required' })}
            />
          </div>
          {errors.email && <span className="form-error">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <div className="form-label-row">
            <label className="form-label">Password</label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>
          <div className="input-icon-wrap">
            <span className="input-prefix-icon">🔒</span>
            <input
              id="login-password"
              type={showPass ? 'text' : 'password'}
              className={`form-input input-with-icon input-with-suffix ${errors.password ? 'input-error' : ''}`}
              placeholder="Enter your password"
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
            />
            <button type="button" className="input-suffix-btn" onClick={() => setShowPass(!showPass)}>
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>
          {errors.password && <span className="form-error">{errors.password.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-lg auth-submit-btn" disabled={loading}>
          {loading ? (
            <span className="auth-loading">
              <span className="auth-spinner"></span>
              Signing in...
            </span>
          ) : '🚀 Sign In'}
        </button>
      </form>

      <div className="auth-divider">
        <span>New to CampusPulse?</span>
      </div>

      <Link to="/register" className="btn btn-ghost btn-lg auth-switch-btn">
        Create a free account →
      </Link>
    </div>
  )
}