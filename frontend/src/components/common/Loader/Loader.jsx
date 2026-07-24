import React from 'react'
import './Loader.css'

export default function Loader({ fullScreen = false, size = 'md', text = '' }) {
  if (fullScreen) {
    return (
      <div className="loader-fullscreen">
        <div className="loader-content">
          <div className="loader-logo">⚡</div>
          <div className="loader-spinner-wrap">
            <div className="loader-spinner-ring"></div>
          </div>
          <p className="loader-fullscreen-text">Loading CampusPulse...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`loader loader-${size}`}>
      <div className="loader-spinner"></div>
      {text && <span className="loader-text">{text}</span>}
    </div>
  )
}