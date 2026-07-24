import React from 'react'
import { getInitials, generateAvatarColor } from '../../../utils/helpers'
import './Avatar.css'

export default function Avatar({ name = '', src = '', size = 36, className = '' }) {
  const initials = getInitials(name)
  const bgColor = generateAvatarColor(name)

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`avatar ${className}`}
        style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
        onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
      />
    )
  }

  return (
    <div
      className={`avatar-initials ${className}`}
      style={{ width: size, height: size, background: bgColor, fontSize: size * 0.38, flexShrink: 0 }}
    >
      {initials}
    </div>
  )
}