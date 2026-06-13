import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const ALLOWED_DOMAIN = '@iqra.edu.pk'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('ias_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('ias_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    if (!email.toLowerCase().endsWith(ALLOWED_DOMAIN)) {
      throw new Error(`Only ${ALLOWED_DOMAIN} email addresses are permitted to sign in.`)
    }
    if (!password || password.length < 4) {
      throw new Error('Please enter your password.')
    }

    // In production this would call: await api.post('/auth/login', { email, password })
    const fakeUser = {
      email,
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      token: 'demo-token-' + btoa(email),
    }

    localStorage.setItem('ias_user', JSON.stringify(fakeUser))
    setUser(fakeUser)
    return fakeUser
  }

  const logout = () => {
    localStorage.removeItem('ias_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, ALLOWED_DOMAIN }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
