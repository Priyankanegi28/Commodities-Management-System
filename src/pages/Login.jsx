import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import './Login.css'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const from = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await login(email, password)
    
    if (result.success) {
      navigate(from, { replace: true })
    } else {
      setError(result.error)
    }
    setLoading(false)
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">
              <svg className="login-logo-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 16V20C13 20.5523 12.5523 21 12 21C11.4477 21 11 20.5523 11 20V16H13Z" />
                <path d="M18 15C18.5523 15 19 15.4477 19 16C19 19.866 15.866 23 12 23C8.13401 23 5 19.866 5 16C5 15.4477 5.44772 15 6 15H18Z" />
                <path d="M17 3C17 2.44772 16.5523 2 16 2H8C7.44772 2 7 2.44772 7 3V11C7 11.5523 7.44772 12 8 12H16C16.5523 12 17 11.5523 17 11V3Z" />
              </svg>
            </div>
            <h1 className="login-title">Slooze Commodities</h1>
            <p className="login-subtitle">Sign in to your account</p>
          </div>

          {error && (
            <div className="alert alert-error">
              <svg className="alert-icon" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="Enter your password"
              />
            </div>

            <div className="demo-accounts">
              <p className="demo-title">Demo accounts:</p>
              <div className="demo-account-item">
                <span className="demo-role">Manager:</span>
                <span className="demo-credentials">manager@slooze.com / password</span>
              </div>
              <div className="demo-account-item">
                <span className="demo-role">Store Keeper:</span>
                <span className="demo-credentials">keeper@slooze.com / password</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? (
                <>
                  <span className="loading-spinner-small"></span>
                  Signing in...
                </>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="login-footer">
            <p>Commodities Management System © Slooze</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login