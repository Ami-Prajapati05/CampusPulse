import React from 'react'
import './Badge.css'

export default function Badge({ children, variant = 'primary', size = 'md' }) {
  return (
    <span className={`badge badge-${variant} badge-size-${size}`}>
      {children}
    </span>
  )
}