import React, { createContext, useContext, useState, useCallback, useMemo } from 'react'
import api from '../api/axios'
import toast from 'react-hot-toast'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('returnly_token'))
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('returnly_user')
    return raw ? JSON.parse(raw) : null
  })
  const [loading, setLoading] = useState(false)

  const persist = useCallback((newToken, newUser) => {
    localStorage.setItem('returnly_token', newToken)
    localStorage.setItem('returnly_user', JSON.stringify(newUser))
    setToken(newToken)
    setUser(newUser)
  }, [])

  const login = useCallback(async (email, password) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', { email, password })
      persist(data.token, data.user)
      toast.success(`Welcome back, ${data.user.name.split(' ')[0]}!`)
      return true
    } catch (err) {
      const message = err.response?.data?.message || 'Invalid email or password'
      toast.error(message)
      return false
    } finally {
      setLoading(false)
    }
  }, [persist])

  const register = useCallback(async (payload) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', payload)
      persist(data.token, data.user)
      toast.success(`Welcome to Returnly, ${data.user.name.split(' ')[0]}!`)
      return true
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed'
      toast.error(message)
      return false
    } finally {
      setLoading(false)
    }
  }, [persist])

  const logout = useCallback(() => {
    localStorage.removeItem('returnly_token')
    localStorage.removeItem('returnly_user')
    setToken(null)
    setUser(null)
    toast.success('Signed out successfully')
  }, [])

  const value = useMemo(() => ({
    token,
    user,
    loading,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'ADMIN',
    login,
    register,
    logout,
    setUser,
  }), [token, user, loading, login, register, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
