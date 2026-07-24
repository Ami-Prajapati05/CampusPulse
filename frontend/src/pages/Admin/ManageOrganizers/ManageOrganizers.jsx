import React, { useState, useEffect } from 'react'
import { userService } from '../../../services/userService'
import { formatDate } from '../../../utils/dateUtils'
import Badge from '../../../components/common/Badge/Badge'
import SearchBar from '../../../components/common/SearchBar/SearchBar'
import Avatar from '../../../components/common/Avatar/Avatar'
import { useDebounce } from '../../../hooks/useDebounce'
import { toast } from 'react-toastify'
import './ManageOrganizers.css'

export default function ManageOrganizers() {
  const [organizers, setOrganizers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    setLoading(true)
    userService.getAllUsers({ role: 'organizer', search: debouncedSearch })
      .then(r => setOrganizers(r.users || []))
      .catch(() => toast.error('Failed to load organizers'))
      .finally(() => setLoading(false))
  }, [debouncedSearch])

  const handleToggleStatus = async (id, isActive) => {
    try {
      await userService.updateUserStatus(id, !isActive)
      setOrganizers(prev => prev.map(u => u._id === id ? { ...u, isActive: !isActive } : u))
      toast.success(`Organizer ${!isActive ? 'activated' : 'deactivated'}`)
    } catch { toast.error('Failed to update status') }
  }

  return (
    <div className="manage-organizers">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manage Organizers</h1>
          <p className="page-subtitle">{organizers.length} registered organizers</p>
        </div>
        <SearchBar value={search} onChange={setSearch} onClear={() => setSearch('')} placeholder="Search organizers..." />
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr><th>Organizer</th><th>Phone</th><th>Joined</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} style={{textAlign:'center',padding:48}}>Loading...</td></tr>
            ) : organizers.length === 0 ? (
              <tr><td colSpan={5} style={{textAlign:'center',padding:48,color:'var(--text-secondary)'}}>No organizers found</td></tr>
            ) : organizers.map(org => (
              <tr key={org._id}>
                <td>
                  <div className="user-cell">
                    <Avatar name={org.name} src={org.avatar} size={36} />
                    <div>
                      <div className="user-cell-name">{org.name}</div>
                      <div className="user-cell-email">{org.email}</div>
                    </div>
                  </div>
                </td>
                <td>{org.phone || '—'}</td>
                <td>{formatDate(org.createdAt)}</td>
                <td><Badge variant={org.isActive ? 'success' : 'danger'}>{org.isActive ? 'Active' : 'Inactive'}</Badge></td>
                <td>
                  <div className="table-actions">
                    <button className={`btn btn-sm ${org.isActive ? 'btn-warning' : 'btn-success'}`}
                      onClick={() => handleToggleStatus(org._id, org.isActive)}>
                      {org.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}