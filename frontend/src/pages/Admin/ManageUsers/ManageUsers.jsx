import React, { useState, useEffect } from 'react'
import { userService } from '../../../services/userService'
import { formatDate } from '../../../utils/dateUtils'
import { toast } from 'react-toastify'
import Badge from '../../../components/common/Badge/Badge'
import SearchBar from '../../../components/common/SearchBar/SearchBar'
import Modal from '../../../components/common/Modal/Modal'
import Avatar from '../../../components/common/Avatar/Avatar'
import Pagination from '../../../components/common/Pagination/Pagination'
import { useDebounce } from '../../../hooks/useDebounce'
import './ManageUsers.css'

export default function ManageUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [selectedUser, setSelectedUser] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    fetchUsers()
  }, [debouncedSearch, page])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const res = await userService.getAllUsers({ role: 'student', page, limit: 15, search: debouncedSearch })
      setUsers(res.users || [])
      setTotal(res.total || 0)
    } catch { toast.error('Failed to load users') }
    finally { setLoading(false) }
  }

  const handleToggleStatus = async (id, isActive) => {
    try {
      await userService.updateUserStatus(id, !isActive)
      setUsers(prev => prev.map(u => u._id === id ? { ...u, isActive: !isActive } : u))
      toast.success(`User ${!isActive ? 'activated' : 'deactivated'}`)
    } catch { toast.error('Failed to update status') }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Permanently delete this user?')) return
    try {
      await userService.deleteUser(id)
      setUsers(prev => prev.filter(u => u._id !== id))
      toast.success('User deleted')
    } catch { toast.error('Failed to delete user') }
  }

  return (
    <div className="manage-users">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manage Students</h1>
          <p className="page-subtitle">{total} registered students on the platform</p>
        </div>
        <SearchBar value={search} onChange={setSearch} onClear={() => setSearch('')} placeholder="Search by name or email..." />
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr><th>Student</th><th>College</th><th>Department</th><th>Joined</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{textAlign:'center',padding:48}}>Loading...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={6} style={{textAlign:'center',padding:48,color:'var(--text-secondary)'}}>No students found</td></tr>
            ) : users.map(user => (
              <tr key={user._id}>
                <td>
                  <div className="user-cell">
                    <Avatar name={user.name} src={user.avatar} size={36} />
                    <div>
                      <div className="user-cell-name">{user.name}</div>
                      <div className="user-cell-email">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td>{user.college || <span className="text-muted">—</span>}</td>
                <td>{user.department || <span className="text-muted">—</span>}</td>
                <td>{formatDate(user.createdAt)}</td>
                <td>
                  <Badge variant={user.isActive ? 'success' : 'danger'}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </td>
                <td>
                  <div className="table-actions">
                    <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedUser(user); setShowModal(true) }}>
                      View
                    </button>
                    <button className={`btn btn-sm ${user.isActive ? 'btn-warning' : 'btn-success'}`}
                      onClick={() => handleToggleStatus(user._id, user.isActive)}>
                      {user.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user._id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination page={page} pages={Math.ceil(total/15)} onPageChange={setPage} />

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Student Details" size="sm">
        {selectedUser && (
          <div className="user-detail-modal">
            <div className="user-detail-header">
              <Avatar name={selectedUser.name} src={selectedUser.avatar} size={64} />
              <div>
                <h3>{selectedUser.name}</h3>
                <p>{selectedUser.email}</p>
              </div>
            </div>
            <div className="user-detail-fields">
              {[
                ['Phone', selectedUser.phone],
                ['College', selectedUser.college],
                ['Department', selectedUser.department],
                ['Year', selectedUser.year],
                ['Joined', formatDate(selectedUser.createdAt)],
                ['Status', selectedUser.isActive ? 'Active' : 'Inactive'],
              ].map(([label, val]) => val && (
                <div key={label} className="user-detail-field">
                  <span className="user-detail-label">{label}</span>
                  <span className="user-detail-val">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}