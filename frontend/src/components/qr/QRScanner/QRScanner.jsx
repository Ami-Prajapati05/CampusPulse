import React, { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { organizerService } from '../../../services/organizerService'
import './QRScanner.css'

export default function QRScanner({ onCheckedIn }) {
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [manualId, setManualId] = useState('')
  const scannerRef = useRef(null)
  const html5QrRef = useRef(null)

  const startScanner = async () => {
    try {
      const { Html5Qrcode } = await import('html5-qrcode')
      html5QrRef.current = new Html5Qrcode('qr-reader')
      await html5QrRef.current.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decodedText) => handleScan(decodedText),
        () => {}
      )
      setScanning(true)
    } catch (err) {
      toast.error('Camera access denied or not available')
    }
  }

  const stopScanner = async () => {
    if (html5QrRef.current) {
      await html5QrRef.current.stop().catch(() => {})
      html5QrRef.current = null
    }
    setScanning(false)
  }

  useEffect(() => { return () => { stopScanner() } }, [])

  const handleScan = async (text) => {
    try {
      const data = JSON.parse(text)
      await processCheckIn(data.bookingId)
    } catch {
      toast.error('Invalid QR code')
    }
  }

  const processCheckIn = async (bookingId) => {
    if (loading) return
    setLoading(true)
    try {
      const res = await organizerService.checkIn(bookingId)
      setResult({ success: true, booking: res.booking })
      toast.success(`✅ ${res.booking?.user?.name || 'Attendee'} checked in!`)
      if (onCheckedIn) onCheckedIn(res)
      stopScanner()
    } catch (err) {
      setResult({ success: false, message: err.message || 'Check-in failed' })
      toast.error(err.message || 'Check-in failed')
    } finally {
      setLoading(false)
    }
  }

  const handleManualCheckin = (e) => {
    e.preventDefault()
    if (!manualId.trim()) return
    processCheckIn(manualId.trim())
  }

  const handleReset = () => { setResult(null); setManualId('') }

  return (
    <div className="qr-scanner">
      {!result ? (
        <>
          <div className="scanner-tabs">
            <div className="scanner-tab-content">
              <div id="qr-reader" ref={scannerRef} className={`scanner-viewport ${scanning ? 'scanning-active' : ''}`}>
                {!scanning && (
                  <div className="scanner-placeholder">
                    <div className="scanner-icon">📷</div>
                    <p>Camera not active</p>
                  </div>
                )}
              </div>

              <div className="scanner-controls">
                {!scanning ? (
                  <button className="btn btn-primary btn-lg" onClick={startScanner}>
                    📷 Start Camera Scanner
                  </button>
                ) : (
                  <button className="btn btn-danger" onClick={stopScanner}>
                    ⏹ Stop Scanner
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="scanner-divider">
            <span>or enter manually</span>
          </div>

          <form className="scanner-manual" onSubmit={handleManualCheckin}>
            <input
              type="text"
              className="form-input"
              placeholder="Enter Booking ID (e.g. BK-1234567-ABCDE)"
              value={manualId}
              onChange={e => setManualId(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" disabled={loading || !manualId.trim()}>
              {loading ? 'Processing...' : 'Check In'}
            </button>
          </form>
        </>
      ) : (
        <div className={`scanner-result ${result.success ? 'result-success' : 'result-error'}`}>
          <div className="result-icon">{result.success ? '✅' : '❌'}</div>
          <h3 className="result-title">{result.success ? 'Check-In Successful!' : 'Check-In Failed'}</h3>
          {result.success && result.booking && (
            <div className="result-info">
              <p><strong>Attendee:</strong> {result.booking.user?.name}</p>
              <p><strong>Booking ID:</strong> {result.booking.bookingId}</p>
              <p><strong>Ticket:</strong> {result.booking.ticketTier}</p>
            </div>
          )}
          {!result.success && <p className="result-error-msg">{result.message}</p>}
          <button className="btn btn-primary" onClick={handleReset}>Scan Next</button>
        </div>
      )}
    </div>
  )
}