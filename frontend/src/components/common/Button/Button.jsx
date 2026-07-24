import React from 'react'
import Loader from '../Loader/Loader'
import './Button.css'

export default function Button({
  children, variant = 'primary', size = 'md',
  loading = false, disabled = false, onClick,
  type = 'button', className = '', fullWidth = false, ...props
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading ? <Loader size="sm" /> : children}
    </button>
  )
}