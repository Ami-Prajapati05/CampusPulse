import React from 'react'
import './Pagination.css'

export default function Pagination({ page, pages, onPageChange }) {
  if (pages <= 1) return null

  const getPages = () => {
    const arr = []
    const delta = 2
    const range = []
    for (let i = Math.max(2, page - delta); i <= Math.min(pages - 1, page + delta); i++) {
      range.push(i)
    }
    arr.push(1)
    if (range[0] > 2) arr.push('...')
    arr.push(...range)
    if (range[range.length - 1] < pages - 1) arr.push('...')
    if (pages > 1) arr.push(pages)
    return arr
  }

  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onPageChange(page - 1)} disabled={page === 1}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      {getPages().map((p, i) => (
        <button
          key={i}
          className={`page-btn ${p === page ? 'page-active' : ''} ${p === '...' ? 'page-dots' : ''}`}
          onClick={() => p !== '...' && onPageChange(p)}
          disabled={p === '...'}
        >
          {p}
        </button>
      ))}
      <button className="page-btn" onClick={() => onPageChange(page + 1)} disabled={page === pages}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>
    </div>
  )
}