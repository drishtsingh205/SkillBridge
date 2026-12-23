import { useState, useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('token')

      if (!token) {
        setStatus('unauthenticated')
        return
      }

      try {
        const response = await fetch(
          'http://localhost:5000/api/auth/me',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (response.ok) {
          setStatus('authenticated')
        } else {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          setStatus('unauthenticated')
        }

      } catch (error) {
        setStatus('error')
      }
    }

    verifyToken()
  }, [])

  if (status === 'checking') {
    return <p>Verifying your session...</p>
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/login" replace />
  }

  if (status === 'error') {
    return <p>Unable to connect to the server. Please try again.</p>
  }

  return <Outlet />
}

export default ProtectedRoute