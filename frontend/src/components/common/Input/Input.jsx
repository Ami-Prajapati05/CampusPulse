import React, { forwardRef } from 'react'
import './Input.css'

const Input = forwardRef(function Input({
  label, error, type = 'text', placeholder, className = '',
  required = false, hint, icon, ...props
}, ref) {
  return (
    <div className={`input-wrapper ${className}`}>
      {label && (
        <label className="form-label">
          {label} {required && <span className="input-required">*</span>}
        </label>
      )}
      <div className={`input-field-wrap ${icon ? 'input-has-icon' : ''}`}>
        {icon && <span className="input-icon">{icon}</span>}
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          className={`form-input ${error ? 'input-error' : ''}`}
          {...props}
        />
      </div>
      {hint && !error && <span className="input-hint">{hint}</span>}
      {error && <span className="form-error">{error}</span>}
    </div>
  )
})

export default Input