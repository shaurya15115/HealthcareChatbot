import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

// Create context for authentication
const AuthContext = createContext()

// Hook to use auth context in components
export const useAuth = () => useContext(AuthContext)

// Auth Provider - wraps the app and provides auth functions
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null) // Current logged-in user
  const [loading, setLoading] = useState(true) // Loading state

  // On app start, check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      // User was logged in before, restore session
      setUser(JSON.parse(userData))
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    
    setLoading(false)
  }, [])

  // LOGIN function
  const login = async (email, password) => {
    const response = await axios.post('/api/auth/login', { email, password })
    const { token, user } = response.data
    
    // Save to localStorage
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    
    // Set authorization header for future requests
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    
    // Update state
    setUser(user)
    
    return user
  }

  // REGISTER function
  const register = async (userData) => {
    const response = await axios.post('/api/auth/register', userData)
    const { token, user } = response.data
    
    // Save to localStorage
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    
    // Set authorization header for future requests
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    
    // Update state
    setUser(user)
    
    return user
  }

  // LOGOUT function
  const logout = () => {
    // Clear localStorage
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    
    // Remove authorization header
    delete axios.defaults.headers.common['Authorization']
    
    // Clear state
    setUser(null)
  }

  // Provide auth functions to all components
  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}