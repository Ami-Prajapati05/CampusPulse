import React, { useState, useEffect } from 'react'
import api from '../../../services/api'
import { formatDate } from '../../../utils/dateUtils'
import { formatCurrency, getStatusColor } from '../../../utils/helpers'
import Badge from '../../../components/common/Badge/Badge'
import { toast } from 'react-toastify'
import './ManagePayments.css'

export default function ManagePayments() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ total: 0, paid: 0, failed: 0, revenue: 0 })

  useEffect(() => {
    api.get('/payments/my').then(r => {
      const p = r.data.data.payments || []
      setPayments(p)
      setStats({
        total: p.length,
        paid: p.filter(x => x.status === 'paid').length,
        failed: p.filter(x => x.status === 'failed').length,
        revenue: p.filter(x => x.status === 'paid').reduce((s, x) => s + x.amount, 0),
      })
    }).catch(() => toast.error('Failed to load payments'))
    .finally(() => setLoading(false))
  }, [])

  return (
    <div className="manage-payments">
      <div className="page-header">
        <div>
          <h1 className="page-title">Payments</h1>
          <p className="page-subtitle">All payment transactions on the platform</p>
        </div>
      </div>

      <div className="payments-stats">
        {[
          { label: 'Total Transactions', value: stats.total, color: 'primary', icon: '💳' },
          { label: 'Successful', value: stats.paid, color: 'success', icon: '✅' },
          { label: 'Failed', value: stats.failed, color: 'danger', icon: '❌' },
          { label: 'Total Revenue', value: formatCurrency(stats.revenue), color: 'warning', icon: '💰' },
        ].map((s, i) => (
          <div key={i} className="payment-stat-card card">
            <div className={`payment-stat-icon stat-icon-${s.color}`}>{s.icon}</div>
            <div className="payment-stat-val">{s.value}</div>
            <div className="payment-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr><th>Transaction ID</th><th>Event</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{textAlign:'center',padding:48}}>Loading...</td></tr>
            ) : payments.length === 0 ? (
              <tr><td colSpan={6} style={{textAlign:'center',padding:48,color:'var(--text-secondary)'}}>No payments found</td></tr>
            ) : payments.map(p => (
              <tr key={p._id}>
                <td><code className="booking-id-code">{p.razorpayPaymentId || p._id?.slice(-8) || '—'}</code></td>
                <td style={{fontWeight:500,fontSize:13}}>{p.event?.title || '—'}</td>
                <td style={{fontWeight:700,color:'var(--primary)'}}>{formatCurrency(p.amount)}</td>
                <td>{p.method || 'Razorpay'}</td>
                <td><Badge variant={getStatusColor(p.status)}>{p.status}</Badge></td>
                <td>{formatDate(p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}