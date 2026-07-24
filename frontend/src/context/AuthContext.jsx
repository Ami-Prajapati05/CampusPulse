import React, { createContext, useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../services/api'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('cp_token'))
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const fetchUser = useCallback(async () => {
    if (!token) { setLoading(false); return }
    try {
      const res = await api.get('/auth/me')
      setUser(res.data.data.user)
    } catch {
      localStorage.removeItem('cp_token')
      setToken(null)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => { fetchUser() }, [fetchUser])

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    const { token: t, user: u } = res.data.data
    localStorage.setItem('cp_token', t)
    setToken(t)
    setUser(u)
    toast.success(`Welcome back, ${u.name}!`)
    if (u.role === 'admin') navigate('/admin/dashboard')
    else if (u.role === 'organizer') navigate('/organizer/dashboard')
    else navigate('/student/dashboard')
  }

  const register = async (data) => {
    const res = await api.post('/auth/register', data)
    const { token: t, user: u } = res.data.data
    localStorage.setItem('cp_token', t)
    setToken(t)
    setUser(u)
    toast.success('Account created successfully!')
    if (u.role === 'organizer') navigate('/organizer/dashboard')
    else navigate('/student/dashboard')
  }

  const logout = () => {
    localStorage.removeItem('cp_token')
    setToken(null)
    setUser(null)
    toast.info('Logged out successfully')
    navigate('/')
  }

  const updateUser = (updatedUser) => setUser(updatedUser)

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUser, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}