import React from 'react'
import { useTheme } from '../../../hooks/useTheme'
import './DarkModeToggle.css'

export default function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button className="dark-toggle" onClick={toggleTheme} aria-label="Toggle dark mode" title={isDark ? 'Light mode' : 'Dark mode'}>
      <div className={`dark-toggle-track ${isDark ? 'dark-toggle-dark' : ''}`}>
        <div className="dark-toggle-thumb">
          {isDark ? '🌙' : '☀️'}
        </div>
      </div>
    </button>
  )
}